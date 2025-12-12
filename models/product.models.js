// backend/models/product.model.js

import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    image: { type: String },
    qrCode: { type: String }, // store QR URL or base64
    category: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
