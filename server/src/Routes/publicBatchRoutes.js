import express from "express";
import { getPublicBatchDetails } from "../Controllers/publicBatchController.js";

const router = express.Router();

router.get("/batches/:id", getPublicBatchDetails);

export default router;