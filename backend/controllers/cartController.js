import userModel from "../models/userModel.js";

// UPDATE CART
export const updateCart = async (req, res) => {
  try {
    const { cartData } = req.body;

    await userModel.findByIdAndUpdate(req.user._id, {
      cartData: cartData,
    });

    res.json({ success: true, message: "Cart updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// GET CART
export const getCart = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);
    res.json({ success: true, cartData: user.cartData });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
