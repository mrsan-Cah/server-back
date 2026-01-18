import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  const { userId, item } = req.body;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({ userId, items: [item] });
  } else {
    const index = cart.items.findIndex(
      (i) => i.bookId === item.bookId
    );

    if (index > -1) {
      cart.items[index].quantity += item.quantity;
    } else {
      cart.items.push(item);
    }
  }

  await cart.save();
  res.json(cart);
};

export const getCart = async (req, res) => {
  const { userId } = req.params;
  const cart = await Cart.findOne({ userId });
  res.json(cart);
};

export const clearCart = async (req, res) => {
  const { userId } = req.params;
  await Cart.findOneAndDelete({ userId });
  res.json({ message: "Cart cleared" });
};
