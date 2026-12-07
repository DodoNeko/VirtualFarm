import express from "express";
import * as minigame from "../controllers/minigame.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/save-run", authMiddleware, minigame.finishMinigame);

export default router;