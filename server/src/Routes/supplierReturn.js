
import express from "express";

import {
  getSupplierBatches,
  createReturnRequest,
  getSupplierReturns,
  getReturnRequestById
} from "../controllers/returnRequestController.js";

import { changePassword,verifyCurrentPassword } from "../Controllers/changePassqord.js";
import upload from "../middleware/uploadMiddleware.js";
import {authMiddleware} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in supplier's batches and products
router.get(
  "/batches",
  authMiddleware,
  getSupplierBatches
);

// Create return request
router.post(
  "/",
  authMiddleware,
  upload.single("defect_image"),
  createReturnRequest
);

// Get logged-in supplier's return requests
router.get(
  "/",
  authMiddleware,
  getSupplierReturns
);

// Get a particular return request
router.get(
  "/:id",
  authMiddleware,
  getReturnRequestById
);

router.post(
    "/verify-password",
    authMiddleware,
    verifyCurrentPassword
);

router.put(
    "/change-password",
    authMiddleware,
    changePassword
);


export default router;
