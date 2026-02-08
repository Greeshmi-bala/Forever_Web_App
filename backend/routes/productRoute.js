import express from "express";
import upload from "../middleware/multer.js";
import authUser from "../middleware/auth.js";

import {
  addProduct,
  listProducts,
  removeProduct,
  singleProduct,
  addReview,
  deleteReview,
} from "../controllers/productController.js";

const productRouter = express.Router();

// ================= PRODUCTS =================

// ADD PRODUCT
productRouter.post(
  "/add",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProduct
);

// LIST PRODUCTS
productRouter.get("/list", listProducts);

// REMOVE PRODUCT
productRouter.post("/remove", removeProduct);

// SINGLE PRODUCT
productRouter.post("/single", singleProduct);

// ================= REVIEWS =================

// ⭐ ADD / UPDATE REVIEW (USER)
productRouter.post("/review", authUser, addReview);

// ❌ DELETE REVIEW (ADMIN)
productRouter.delete(
  "/review/:productId/:reviewId",
  deleteReview
);

export default productRouter;
