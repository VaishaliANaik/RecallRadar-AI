import express from "express";
import { authMiddleware} from "../middleware/authMiddleware.js";
import { authAdmin } from "../middleware/authUser.js";
import { createBatch } from "../Controllers/createBatch.js";
import dotenv from "dotenv";
import { fetchingbatch } from "../Controllers/fetchingBatch.js";
import { updateBatch } from "../Controllers/updateBatch.js";
dotenv.config();
const router = express.Router();

router.post("/Create",authMiddleware,authAdmin,createBatch);

router.get("/home/products",authMiddleware,authAdmin,fetchingbatch);

router.put(
    "/update/:id",
    authMiddleware,
    authAdmin,
    updateBatch
);



export default router;