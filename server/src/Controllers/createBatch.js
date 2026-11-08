
import pool from "../config/db.js";

export const createBatch = async (req, res) => {
  const {
    product_id,
    supplier_id,
    batch_number,
    manufacturing_date,
    expiry_date,
    quantity,
  } = req.body || {};

  // Validate required fields
  if (
    !product_id ||
    !supplier_id ||
    !batch_number ||
    !manufacturing_date ||
    !expiry_date ||
    quantity == null
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  // Validate quantity
  if (Number(quantity) <= 0 || !Number.isFinite(Number(quantity))) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be greater than zero",
    });
  }

  // Validate dates
  if (new Date(manufacturing_date) >= new Date(expiry_date)) {
    return res.status(400).json({
      success: false,
      message: "Expiry date must be after manufacturing date",
    });
  }

  try {
    // Check whether batch number already exists
    const [batch] = await pool.execute(
      `SELECT batch_id FROM batches WHERE batch_number = ?`,
      [batch_number]
    );

    if (batch.length !== 0) {
      return res.status(409).json({
        success: false,
        message: "Batch already exists",
      });
    }

    // Check whether product exists
    const [product] = await pool.execute(
      `SELECT product_id FROM products WHERE product_id = ?`,
      [product_id]
    );

    if (product.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product does not exist",
      });
    }

    // Check whether supplier exists in the shared users table
    // Only active users with supplier role are accepted
    const [supplier] = await pool.execute(
      `SELECT id FROM users
       WHERE id = ? AND role = 'supplier' AND status = 'active'`,
      [supplier_id]
    );

    if (supplier.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Active supplier does not exist",
      });
    }

    // Create batch
    const query = `
      INSERT INTO batches
      (
        product_id,
        supplier_id,
        batch_number,
        manufacturing_date,
        expiry_date,
        quantity
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(query, [
      product_id,
      supplier_id,
      batch_number,
      manufacturing_date,
      expiry_date,
      quantity,
    ]);

    return res.status(201).json({
      success: true,
      message: "Batch successfully created",
      batchId: result.insertId,
    });

  } catch (error) {
    console.error("Create Batch Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
