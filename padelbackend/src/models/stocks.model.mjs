import mongoose from "mongoose";

export const Stock = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    itemName: { type: String, required: true },
    initialQty: { type: Number, required: true },
    purchasePrice: { type: Number, required: true },
    salePrice: { type: Number, required: false },
    category: {
      type: String,
      enum: [
        "Electronics",
        "Furniture",
        "Clothing",
        "Food",
        "Sports Equipment",
        "Tools",
        "Drinks",
        "Snacks",
        "Other",
      ],
      required: true,
    },
    unit: { type: String, required: false },
    status: {
      type: String,
      enum: ["In Stock", "Sold Out"],
      default: "In Stock",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Stock", Stock);
