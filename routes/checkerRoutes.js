import express from "express";
import { verifyOrder } from "../controllers/checkerController.js";

const router = express.Router();

router.post("/verify-order", verifyOrder);

export default router;
