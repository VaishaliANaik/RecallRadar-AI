
import pool from "../config/db.js";

// ==========================================
// GET ALL PRODUCTS
// ==========================================
export const getProducts = async (req, res) => {
    try {
        const [products] = await pool.execute(
            `SELECT * FROM products
             ORDER BY product_id DESC`
        );

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {
        console.error("GET PRODUCTS:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};


// ==========================================
// CREATE PRODUCT
// ==========================================
export const createProduct = async (req, res) => {
    try {
        const { name, sku, category, description } = req.body;

        if (!name?.trim() || !sku?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Product name and SKU are required"
            });
        }

        const [result] = await pool.execute(
            `INSERT INTO products
             (name, sku, category, description)
             VALUES (?, ?, ?, ?)`,
            [
                name.trim(),
                sku.trim(),
                category?.trim() || null,
                description?.trim() || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: {
                productId: result.insertId
            }
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "SKU already exists"
            });
        }

        console.error("CREATE PRODUCT:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create product"
        });
    }
};


// ==========================================
// GET PRODUCT BY ID
// ==========================================
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        const [products] = await pool.execute(
            `SELECT * FROM products
             WHERE product_id = ?`,
            [id]
        );

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: products[0]
        });

    } catch (error) {
        console.error("GET PRODUCT:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch product"
        });
    }
};


// ==========================================
// UPDATE PRODUCT
// ==========================================
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, sku, category, description } = req.body;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        if (!name?.trim() || !sku?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Product name and SKU are required"
            });
        }

        const [result] = await pool.execute(
            `UPDATE products
             SET name = ?, sku = ?, category = ?, description = ?
             WHERE product_id = ?`,
            [
                name.trim(),
                sku.trim(),
                category?.trim() || null,
                description?.trim() || null,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "SKU already exists"
            });
        }

        console.error("UPDATE PRODUCT:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};


// ==========================================
// DELETE PRODUCT
// ==========================================
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate product ID
        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        // Delete product from database
        const [result] = await pool.execute(
            `DELETE FROM products
             WHERE product_id = ?`,
            [id]
        );

        // Check whether a product was deleted
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {

        // Handle foreign key constraint
        if (
            error.code === "ER_ROW_IS_REFERENCED_2" ||
            error.code === "ER_ROW_IS_REFERENCED"
        ) {
            return res.status(409).json({
                success: false,
                message: "This product is linked to other records and cannot be deleted."
            });
        }

        console.error("DELETE PRODUCT:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};
