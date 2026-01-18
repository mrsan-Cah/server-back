import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: String,
  items: [
    {
      bookId: String,
      title: String,
      price: Number,
      quantity: Number,
    },
  ],
});

export default mongoose.model("Cart", cartSchema);
