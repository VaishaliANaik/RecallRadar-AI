import express from "express";

import {
    getProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct
} from "../Controllers/productController.js";

import { authAdmin } from "../middleware/authUser.js";

import {
    authMiddleware,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// All product APIs require admin authentication
router.use(authMiddleware);
router.use(authAdmin);

// GET all products
router.get("/", getProducts);

// CREATE product
router.post("/", createProduct);

// GET product by ID
router.get("/:id", getProductById);

// UPDATE product
router.put("/:id", updateProduct);

// DELETE product
router.delete("/:id", deleteProduct);

export default router;