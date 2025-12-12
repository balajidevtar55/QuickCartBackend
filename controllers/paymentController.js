import Razorpay from "razorpay";

export const createOrder = async (req, res) => {
  const { amount } = req.body;

  try {
    const instance = new Razorpay({
      key_id: "rzp_test_RqDi9Rnc0on7O9",
      key_secret: "H6f4q9YURj6vTUWYxyLy1RFT",
    });

    const order = await instance.orders.create({
      amount: amount * 100,
      currency: "INR",
    });

    res.json({ 
      keyId: "H6f4q9YURj6vTUWYxyLy1RFT",
      amount: order.amount,
      orderId: order.id,
    });
  } catch (err) {
    console.log("err",err)
    res.status(500).json({ message: err.message });
  }
};
