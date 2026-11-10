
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
import authSupplier from "../middleware/authUser.js";

const router = express.Router();

// Get logged-in supplier's batches and products
router.get(
  "/batches",
  authMiddleware,
  authSupplier,
  getSupplierBatches
);

// Create return request
router.post(
  "/",
  authMiddleware,
  authSupplier,
  upload.single("defect_image"),
  createReturnRequest
);

// Get logged-in supplier's return requests
router.get(
  "/",
  authMiddleware,
  authSupplier,
  getSupplierReturns
);

// Get a particular return request
router.get(
  "/:id",
  authMiddleware,
  authSupplier,
  getReturnRequestById
);

router.post(
    "/verify-password",
    authMiddleware,
    authSupplier,
    verifyCurrentPassword
);

router.put(
    "/change-password",
    authMiddleware,
    authSupplier,
    changePassword
);


export default router;
