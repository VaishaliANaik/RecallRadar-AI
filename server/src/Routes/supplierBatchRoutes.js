
import express from "express";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { authSupplier } from "../middleware/authSupplier.js";

import { fetchSupplierBatches } from "../Controllers/fetchSupplierBatches.js";

const router = express.Router();

// Get batches belonging to the logged-in Supplier
router.get(
    "/batches",
    authMiddleware,
    authSupplier,
    fetchSupplierBatches
);

export default router;
