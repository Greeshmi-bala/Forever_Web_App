import productModel from "../models/productModel.js";
import orderModel from "../models/orderModel.js";
import { v2 as cloudinary } from "cloudinary";

// ================= PRODUCTS =================

// ADD PRODUCT
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(Boolean);

    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const product = new productModel({
      name,
      description,
      category,
      subCategory,
      price: Number(price),
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true",
      image: imagesUrl,
      date: Date.now(),
    });

    await product.save();

    res.json({ success: true, message: "Product added" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// LIST PRODUCTS
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// REMOVE PRODUCT
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product removed" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// SINGLE PRODUCT
const singleProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.body.productId);
    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ================= REVIEWS =================

// ADD / UPDATE REVIEW
const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const user = req.user;

    const product = await productModel.findById(productId);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    const existingReview = product.reviews?.find(
      (r) => r.userId.toString() === user._id.toString()
    );

    const hasPurchased = await orderModel.findOne({
      userId: user._id,
    });

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
    } else {
      product.reviews.push({
        userId: user._id,
        name: user.name,
        rating,
        comment,
        verified: !!hasPurchased,
      });
    }

    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((a, r) => a + r.rating, 0) /
      product.reviews.length;

    await product.save();

    res.json({ success: true, message: "Review submitted" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// DELETE REVIEW (ADMIN)
const deleteReview = async (req, res) => {
  try {
    const { productId, reviewId } = req.params;

    const product = await productModel.findById(productId);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    product.reviews = product.reviews.filter(
      (r) => r._id.toString() !== reviewId
    );

    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.length === 0
        ? 0
        : product.reviews.reduce((a, r) => a + r.rating, 0) /
          product.reviews.length;

    await product.save();

    res.json({ success: true, message: "Review deleted" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export {
  addProduct,
  listProducts,
  removeProduct,
  singleProduct,
  addReview,
  deleteReview,
};
