import express from "express";
import authUser from "../middleware/auth.js";
import { updateCart, getCart } from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.post("/update", authUser, updateCart);
cartRouter.get("/get", authUser, getCart);

export default cartRouter;
