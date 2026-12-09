/* Booking settings - edit here */
const CFG = {
  // The Submit button opens Gmail with the booking details addressed to this email.
  email: "customerservice@everyskinsp.com",
  // Card payments: keep false until a payment processor (Square, Stripe, etc.) is connected.
  // Card number / expiry / CVV are NEVER put in the email. They go only to payment.process().
  payment: {
    enabled: false,
    process: async function (card, booking) {
      throw new Error("Payment processor is not connected yet");
    }
  }
};
