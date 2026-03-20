const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Expense name is required"],
      trim: true,
      maxlength: [200, "Expense name cannot exceed 200 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      default: "Other",
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0, "Amount cannot be negative"],
    },
    paidBy: {
      type: String,
      required: [true, "Paid by is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    receiptLink: {
      type: String,
      trim: true,
      default: "",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
      default: "",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Index for faster queries
expenseSchema.index({ date: -1 });
expenseSchema.index({ category: 1 });
expenseSchema.index({ paidBy: 1 });

// Virtual for formatted amount
expenseSchema.virtual("formattedAmount").get(function () {
  return `$${this.amount.toFixed(2)}`;
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;
