import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  const {
    customerName,
    phone,
    address,
    paymentMethod,
    items,
    totalAmount,
  } = req.body;

  const order = new Order({
    customerName,
    phone,
    address,
    paymentMethod,
    items,
    totalAmount,
  });

  await order.save();
  res.status(201).json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
};
