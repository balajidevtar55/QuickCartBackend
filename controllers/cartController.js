import Cart from "../models/Cart.js";

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });

    if (!cart)
      return res.json({ items: [], total: 0 });

    const total = cart.items.reduce((sum, item) =>
      sum + item.price * item.qty,
    0);

    res.json({ items: cart.items, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const addToCart = async (req, res) => {
  const { productId, name, price, qty } = req.body;
  console.log("req.userId",req.userId)
  if (!productId)
    return res.status(400).json({ message: "Product ID required" });

  try {
    let cart = await Cart.findOne({ userId: req.userId });

    if (!cart) {
      cart = await Cart.create({
        userId: req.userId,
        items: [{ productId, name, price, qty: qty || 1 }]
      });
      return res.json(cart);
    }

    const existing = cart.items.find((i) => i.productId === productId);

    if (existing) {
      existing.qty += qty || 1;
    } else {
      cart.items.push({ productId, name, price, qty: qty || 1 });
    }

    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateQty = async (req, res) => {
  const { productId, qty } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.productId === productId);
    if (!item)
      return res.status(404).json({ message: "Item not found" });

    item.qty = qty;
    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const removeItem = async (req, res) => {
  const { productId } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart)
      return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.productId !== productId);
    cart.updatedAt = Date.now();
    await cart.save();

    res.json(cart);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
