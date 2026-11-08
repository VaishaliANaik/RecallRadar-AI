
import pool from "../config/db.js";

export const fetchSupplierBatches = async (req, res) => {
    try {
        // Get the ID of the logged-in Supplier
        const supplierId = req.user.id;

        const [batches] = await pool.execute(
            `SELECT
                b.batch_id,
                b.product_id,
                b.supplier_id,
                b.batch_number,
                b.quantity,
                b.manufacturing_date,
                b.expiry_date,
                b.status,
                b.created_at,
                b.updated_at,
                p.*
             FROM batches b
             JOIN products p
                ON b.product_id = p.product_id
             WHERE b.supplier_id = ?
             ORDER BY b.created_at DESC`,
            [supplierId]
        );

        return res.status(200).json({
            success: true,
            message: "Supplier batches fetched successfully",
            totalBatch: batches.length,
            batches
        });

    } catch (error) {
        console.error("FETCH SUPPLIER BATCHES ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch supplier batches"
        });
    }
};
