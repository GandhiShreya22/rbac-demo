import express from "express";
import { loginUser, getUserProfile } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginUser);
router.get("/get-profile", authMiddleware, getUserProfile);

export default router;
