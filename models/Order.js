import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,
  paymentMethod: String,
  items: [
    {
      bookId: String,
      title: String,
      price: Number,
      quantity: Number,
    },
  ],
  totalAmount: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", orderSchema);
