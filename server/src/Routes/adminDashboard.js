
import express from "express";

import {
    getAdminDashboardStats
} from "../controllers/adminDashboardController.js";

import {
  generateAdminInsights
} from "../controllers/adminAIController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { authAdmin } from "../middleware/authUser.js";

const router = express.Router();

// Admin dashboard statistics
router.get(
    "/stats",
    authMiddleware,
    authAdmin,
    getAdminDashboardStats
);

router.get(
  "/ai-insights",
  authMiddleware,
  authAdmin,
  generateAdminInsights
);



export default router;
