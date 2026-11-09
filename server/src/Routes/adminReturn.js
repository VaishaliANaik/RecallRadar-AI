
import express from "express";
import { getAllReturnRequests,updateReturnStatus } from "../controllers/returnRequestController.js";

import {authMiddleware} from "../middleware/authMiddleware.js";
import { authAdmin } from "../middleware/authUser.js";

const router = express.Router();

// Admin: View all return requests
router.get(
  "/",
  authMiddleware,
  authAdmin,
  getAllReturnRequests
);

// Admin: Update return status
router.put(
  "/:id/status",
  authMiddleware,
  authAdmin,
  updateReturnStatus
);

export default router;
