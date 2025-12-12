import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },
  items: [
    {
      productId: { type: String, required: true },
      name: String,
      price: Number,
      qty: { type: Number, default: 1 },
      status: { type: String, default: "pending" }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Cart", cartSchema);
