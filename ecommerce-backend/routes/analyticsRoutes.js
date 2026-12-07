import express from "express";
import { getProductRecommendations } from "../controllers/analyticsController.js";

const router = express.Router();
router.get("/recommendations/:productId", getProductRecommendations);

export default router;
