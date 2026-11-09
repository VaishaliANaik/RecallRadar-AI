import pool from "../config/db.js";

export const getPublicBatchDetails = async (req, res) => {
  try {
    const batchId = Number(req.params.id);

    if (!Number.isInteger(batchId) || batchId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid batch ID",
      });
    }

    const [batches] = await pool.query(
      `SELECT
          b.batch_id,
          b.batch_number,
          b.quantity,
          b.manufacturing_date,
          b.expiry_date,
          b.status,
          b.created_at,
          b.qr_code,
          p.name AS product_name,
          p.sku,
          p.category,
          u.name AS supplier_name
       FROM batches b
       JOIN products p ON b.product_id = p.product_id
       JOIN users u ON b.supplier_id = u.id
       WHERE b.batch_id = ?`,
      [batchId]
    );

    if (batches.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: batches[0],
    });

  } catch (error) {
    console.error("PUBLIC BATCH TRACKING ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch batch details",
    });
  }
};