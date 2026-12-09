// Where every Razorpay handler sends the donor once a payment settles.

// `data` is the /donate/verify response. pdfBase64 is left out: history state should stay small.
export const goToDonationSuccess = (navigate, data) => {
  const d = data?.donation || {};
  navigate("/donation-success", {
    state: {
      receiptToken: data?.receiptToken,
      donorName: d.donorName,
      amount: d.amount ? d.amount / 100 : null, // stored in paise
      purpose: d.purpose,
      paymentId: d.razorpay?.paymentId,
    },
  });
};

// paymentId set = money may have been debited (verification failed), so the page asks the donor to quote it.
export const goToDonationFailed = (navigate, { reason, paymentId } = {}) =>
  navigate("/donation-failed", {
    state: { reason, paymentId, from: window.location.pathname },
  });
