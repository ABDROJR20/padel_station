import mongoose from "mongoose";
const Expense = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Maintance",
        "Staff",
        "Marketing",
        "Utilities",
        "Supplies",
        "Equipment",
        "Cleaning",
        "Food & Beverage",
        "Transportation",
        "Other",
      ],
      required: true,
    },
  },
  { timestamps: true }
);
export default mongoose.model("Expense", Expense);
