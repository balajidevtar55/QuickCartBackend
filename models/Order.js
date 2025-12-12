import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  orderId: String,         // Razorpay order_id
  paymentId: String,       // Razorpay payment_id
  amount: Number,
  items: Array,            // full item list
  qrUrl: String,           // generated QR
  status: { type: String, default: "paid" }, 
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Order", orderSchema);
