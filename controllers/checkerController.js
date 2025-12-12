import Order from "../models/Order.js";

export const verifyOrder = async (req, res) => {
  const { orderId } = req.body;

  try {
    const order = await Order.findOne({ orderId });

    if (!order)
      return res.status(404).json({ message: "Invalid order" });

    if (order.status !== "paid")
      return res.json({ verified: false, message: "Not paid" });

    res.json({ verified: true, order });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
