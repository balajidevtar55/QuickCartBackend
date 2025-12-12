import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import QRCode from "qrcode";
export const completeOrder = async (req, res) => {
  const { paymentId, orderId, amount, qrUrl } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.userId });

    // mark all items as paid
    cart.items.forEach(item => (item.status = "paid"));

    const order = await Order.create({
      userId: req.userId,
      paymentId,
      orderId,
      amount,
      items: cart.items,
      qrUrl,
    });

    // clear cart
    cart.items = [];
    await cart.save();

    res.json({ message: "Order completed", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const generateOrderQR = async (req, res) => {
  const { orderId, amount } = req.body;

  try {
    const qrData = JSON.stringify({
      orderId,
      userId: req.userId,
      amount,
    });

    const qrUrl = await QRCode.toDataURL(qrData);
    res.json({ qrUrl });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};