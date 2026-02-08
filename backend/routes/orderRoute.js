import express from "express";
import authUser from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

const orderRouter = express.Router();

// USER
orderRouter.post("/place", authUser, placeOrder);
orderRouter.get("/user", authUser, getUserOrders);

// ADMIN
orderRouter.get("/admin/all", adminAuth, getAllOrders);
orderRouter.post("/admin/status", adminAuth, updateOrderStatus);

export default orderRouter;
