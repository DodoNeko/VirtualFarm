import express from "express";
import * as shop from "../controllers/shop.controller.js";
import authMiddleware from "../middleware/auth.Middleware.js"; 
const router = express.Router();

router.get("/data", authMiddleware, shop.getShopInitData);
router.post("/buy", authMiddleware, shop.postBuyItem);
export default router;