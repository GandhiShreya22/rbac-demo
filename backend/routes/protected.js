import express from "express";
import { adminAccess, managerAccess, profileAccess } from "../controllers/protectedController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/admin", authMiddleware, roleMiddleware(["admin"]), adminAccess);
router.get("/manager", authMiddleware, roleMiddleware(["admin", "manager"]), managerAccess);
router.get("/profile", authMiddleware, profileAccess);

export default router;
