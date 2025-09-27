import express from "express";
import { addAdmin, deleteAdmin, generateReceipt, getAdmins, getMe, listDonations, login, logout, reconcilDonations, updateAdmin, updatePassword } from "../controller/adminController.js";
import adminAuth from "../middleware/auth.js";

const app = express.Router();

app.put("/update-password", adminAuth, updatePassword);

app.post("/addAdmin",addAdmin);
app.post("/login",login);
app.post("/logout", adminAuth,logout);
app.post("/addadmin", addAdmin);
app.get("/", getAdmins);
app.put("/:id", updateAdmin);
app.delete("/:id", deleteAdmin);

//verify admin
app.get("/me", adminAuth, getMe);



app.get("/donations", adminAuth, listDonations);
app.post("/donations/:id/reconcile", adminAuth, reconcilDonations);
app.post("/donations/:id/generate-receipt", adminAuth, generateReceipt);    

export default app;