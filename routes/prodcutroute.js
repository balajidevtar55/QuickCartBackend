// backend/routes/product.routes.js

import express from "express";
import { adminMiddleware } from "../middlewere/adminMiddleware.js";
import {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  generateQUERCodeForProduct,
} from "../controllers/product.controller.js";


const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);


// Admin protected routes
router.post("/",  createProduct);
router.put("/:id", updateProduct);
router.delete("/:id",  deleteProduct);
router.post("/generate-qr", generateQUERCodeForProduct);


export default router;
