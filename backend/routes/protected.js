import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { adminOnly, managerOnly, profile } from "../controllers/protectedController.js";

const router = Router();

router.get("/admin", authMiddleware, roleMiddleware(["admin"]), adminOnly);
router.get("/manager", authMiddleware, roleMiddleware(["admin", "manager"]), managerOnly);
router.get("/profile", authMiddleware, profile);

export default router;
