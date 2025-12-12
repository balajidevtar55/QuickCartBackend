import express from "express";
import { authMiddleware } from "../middlewere/authMiddleware.js";
import { getCart, addToCart, updateQty, removeItem } from "../controllers/cartController.js";

const router = express.Router();

router.get("/", authMiddleware, getCart);
router.post("/add", authMiddleware, addToCart);
router.put("/update", authMiddleware, updateQty);
router.delete("/remove", authMiddleware, removeItem);

export default router;
