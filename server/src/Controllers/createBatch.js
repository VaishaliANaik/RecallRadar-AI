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

  if (Number(quantity) <= 0 || !Number.isFinite(Number(quantity))) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be greater than zero",
    });
  }

  if (new Date(manufacturing_date) >= new Date(expiry_date)) {
    return res.status(400).json({
      success: false,
      message: "Expiry date must be after manufacturing date",
    });
  }

  try {
    //checking if batch already exists
    let checkQuery = `SELECT * FROM batches where batch_number=?`;
    const [batch] = await pool.execute(checkQuery, [batch_number]);

    if (batch.length !== 0) {
      return res.status(409).json({
        success: false,
        message: "batch already exists",
      });
    }

    //checking if product exists
    const [product] = await pool.execute(`SELECT * FROM products where product_id=?`, [product_id]);

    if (product.length === 0) {
      return res.status(409).json({
        success: false,
        message: "Product does not exists",
      });
    }

    //checking if supplier exists
    const [supplier] = await pool.execute(`SELECT * FROM suppliers where supplier_id=?`, [supplier_id]);

    if (supplier.length === 0) {
      return res.status(409).json({
        success: false,
        message: "supplier does not exists",
      });
    }


    const query = `
        INSERT INTO batches
        (product_id, supplier_id, batch_number,
        manufacturing_date, expiry_date, quantity)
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
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
