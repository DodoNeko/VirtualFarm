import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";

import {
    get
} from "../controllers/profile.controller.js";


const router = Router();

router.get(
    "/", authMiddleware,
    get
);

export default router;