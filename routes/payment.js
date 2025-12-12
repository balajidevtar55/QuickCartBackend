import express from "express";
import { authMiddleware } from "../middlewere/authMiddleware.js";
import { createOrder } from "../controllers/paymentController.js"

const router = express.Router();

router.post("/create-order", authMiddleware, createOrder);

export default router;
