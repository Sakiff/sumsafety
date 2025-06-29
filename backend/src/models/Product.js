import mongoose from "mongoose";

// models/product.js
const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    imageUrls: { type: [String], required: true }, // DƏYİŞDİ
    category: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
