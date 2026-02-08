import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// ================= USER =================

// PLACE ORDER
export const placeOrder = async (req, res) => {
  try {
    const { items, address, amount, paymentMethod } = req.body;

    const order = new orderModel({
      userId: req.user._id,
      items,
      address,
      amount,
      paymentMethod,
    });

    await order.save();

    // CLEAR USER CART
    await userModel.findByIdAndUpdate(req.user._id, {
      cartData: {},
    });

    res.json({ success: true, message: "Order placed successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// GET USER ORDERS
export const getUserOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.user._id });
    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ================= ADMIN =================

// GET ALL ORDERS
export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// UPDATE ORDER STATUS
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Order status updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
