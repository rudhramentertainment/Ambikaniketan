import crypto from "crypto";
import qs from "qs";
import Donation from "../models/Donation.js";
import fs from "fs/promises";
import path from "path";
import generateReceiptPdfAndSave from "../utils/generateReceiptPdfAndSave.js";
import { sendReceiptEmail } from "../utils/mailer.js";

/**
 * 🔐 Helper: Encrypt data using CCAvenue Working Key
 */
// Encrypt
export function encrypt(plainText, workingKey) {
  const key = crypto.createHash("md5").update(workingKey).digest();
  const iv = Buffer.from([
    0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07,
    0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f,
  ]);
  const cipher = crypto.createCipheriv("aes-128-cbc", key, iv);
  let encrypted = cipher.update(plainText, "utf8", "base64");
  encrypted += cipher.final("base64");
  return encrypted;
}

// Decrypt
export function decrypt(encText, workingKey) {
  const key = crypto.createHash("md5").update(workingKey).digest();
  const iv = Buffer.from([
    0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07,
    0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f,
  ]);
  const decipher = crypto.createDecipheriv("aes-128-cbc", key, iv);
  let decrypted = decipher.update(encText, "base64", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}
/**
 * 🧾 Step 1: Generate encrypted order data for frontend
 */
export const createCCAvenueOrder = async (req, res) => {
  try {
    const { amount, donorName, donorEmail, donorPhone, purpose } = req.body;

    const amountPaise = Math.round(Number(amount) * 100);

    const donation = await Donation.create({
      amount: amountPaise,
      donorName,
      donorEmail,
      donorPhone,
      purpose,
      localStatus: "created",
    });

    const merchantId = process.env.CCAVENUE_MERCHANT_ID;
    const redirectUrl = process.env.CCAVENUE_REDIRECT_URL;
    const cancelUrl = process.env.CCAVENUE_CANCEL_URL;
    const workingKey = process.env.CCAVENUE_WORKING_KEY;
    const accessCode = process.env.CCAVENUE_ACCESS_CODE;

  const formData = {
  merchant_id: process.env.CCAVENUE_MERCHANT_ID,
  order_id: donation._id.toString(),
  currency: "INR",
  amount,
  redirect_url: process.env.CCAVENUE_REDIRECT_URL,
  cancel_url: process.env.CCAVENUE_CANCEL_URL,
  billing_name: donorName,
  billing_email: donorEmail,
  billing_tel: donorPhone,
};

const encryptedData = encrypt(qs.stringify(formData), process.env.CCAVENUE_WORKING_KEY);

res.status(200).json({
  success: true,
  encRequest: encryptedData,
  accessCode: process.env.CCAVENUE_ACCESS_CODE,
 ccavenueUrl: "https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction",
});

  } catch (err) {
    console.error("createCCAvenueOrder", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

/**
 * 🔄 Step 2: Handle payment response (redirect URL)
 */
export const handleCCAvenueResponse = async (req, res) => {
  try {
    const encResp = req.body.encResp;
    const workingKey = process.env.CCAVENUE_WORKING_KEY;
    const decrypted = decrypt(encResp, workingKey);

    const parsed = qs.parse(decrypted);
    const { order_id, order_status, tracking_id, bank_ref_no } = parsed;

    const donation = await Donation.findById(order_id);
    if (!donation) return res.status(404).send("Donation not found");

    if (order_status === "Success") {
      donation.localStatus = "captured";
      donation.razorpay = {
        paymentId: tracking_id,
        orderId: bank_ref_no,
      };

      const { filePath, token, expiresAt, generatedAt } =
        await generateReceiptPdfAndSave(donation);
      donation.receipt = { filePath, token, expiresAt, generatedAt };
      await donation.save();

      try {
        if (donation.donorEmail)
          await sendReceiptEmail(donation, filePath);
      } catch (e) {
        console.error("Email sending failed:", e.message);
      }

      res.redirect(`${process.env.BASE_URL}/donation-success`);
    } else {
      donation.localStatus = "failed";
      await donation.save();
      res.redirect(`${process.env.BASE_URL}/donation-failed`);
    }
  } catch (err) {
    console.error("CCAvenue response error:", err);
    res.status(500).send("Server error");
  }
};
