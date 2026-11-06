import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authAdmin } from "../middleware/authUser.js";
import { fetchingbatch } from "../Controllers/fetchingBatch.js";
import { getAllSuppliers } from "../Controllers/supplierController.js";

const router = express.Router();

router.get("/home/suppliers",authMiddleware,authAdmin,getAllSuppliers);

export default router;