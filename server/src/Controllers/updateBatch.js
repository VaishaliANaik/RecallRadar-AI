import pool from "../config/db.js";

const allowedStatuses = [
  "pending_inspection",
  "approved",
  "rejected",
  "recalled"
];

export const updateBatch = async (req, res) => {
  try {
    const batchId = Number(req.params.id);
    const { batch_number, product_id, quantity, status } = req.body;

    if (!Number.isInteger(batchId) || batchId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid batch ID"
      });
    }

    if (
      !batch_number?.trim() ||
      !Number.isInteger(Number(product_id)) ||
      Number(product_id) <= 0 ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) <= 0 ||
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid batch details and status"
      });
    }

    const [existing] = await pool.execute(
      "SELECT batch_id, status FROM batches WHERE batch_id = ?",
      [batchId]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Batch not found"
      });
    }

    // Prevent ordinary editing from undoing a recall.
    if (existing[0].status === "recalled" && status !== "recalled") {
      return res.status(400).json({
        success: false,
        message: "Recalled batches cannot be reactivated through batch editing"
      });
    }

    const [duplicate] = await pool.execute(
      "SELECT batch_id FROM batches WHERE batch_number = ? AND batch_id != ?",
      [batch_number.trim(), batchId]
    );

    if (duplicate.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Batch number already exists"
      });
    }

    await pool.execute(
      `UPDATE batches
       SET batch_number = ?, product_id = ?, quantity = ?, status = ?
       WHERE batch_id = ?`,
      [batch_number.trim(), Number(product_id), Number(quantity), status, batchId]
    );

    return res.status(200).json({
      success: true,
      message: "Batch updated successfully"
    });

  } catch (error) {
    console.error("UPDATE BATCH ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update batch"
    });
  }
};