
import pool from "../config/db.js";

export const getAllSuppliers = async (req, res) => {
    try {
        const sql = `
            SELECT
                id AS supplier_id,
                name,
                email,
                phone,
                address
            FROM users
            WHERE role = 'supplier'
            ORDER BY id DESC
        `;

        const [result] = await pool.execute(sql);

        return res.status(200).json({
            success: true,
            message: "Suppliers fetched successfully",
            suppliers: result
        });

    } catch (error) {
        console.error("FETCH SUPPLIERS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch suppliers"
        });
    }
};
