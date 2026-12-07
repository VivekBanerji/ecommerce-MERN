import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, index: true },
    brand: { type: String, default: "Generic" },
    stock: { type: Number, required: true, default: 10 },
    image: {
      type: String,
      default: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    },
    rating: { type: Number, default: 4.5 },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);