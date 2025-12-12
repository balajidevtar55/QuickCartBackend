import express from "express";
import { authMiddleware } from "../middlewere/authMiddleware.js";
import { completeOrder, generateOrderQR } from "../controllers/orderController.js";

const router = express.Router();

router.post("/complete", authMiddleware, completeOrder);
router.post("/generate-qr", authMiddleware, generateOrderQR);

export default router;
