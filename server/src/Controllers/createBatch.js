
import pool from "../config/db.js";
import QRCode from "qrcode";
import fs from "fs/promises";
import path from "path";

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
    // 1. Check whether batch number already exists
    const [existingBatch] = await pool.execute(
      "SELECT batch_id FROM batches WHERE batch_number = ?",
      [batch_number]
    );

    if (existingBatch.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Batch already exists",
      });
    }

    // 2. Check whether product exists
    const [product] = await pool.execute(
      "SELECT product_id FROM products WHERE product_id = ?",
      [product_id]
    );

    if (product.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product does not exist",
      });
    }

    // 3. Check whether supplier exists in shared users table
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

    // 4. Insert batch into database
    const [result] = await pool.execute(
      `INSERT INTO batches
       (product_id, supplier_id, batch_number,
        manufacturing_date, expiry_date, quantity)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        product_id,
        supplier_id,
        batch_number,
        manufacturing_date,
        expiry_date,
        quantity,
      ]
    );

    const batchId = result.insertId;

    // 5. Generate QR code
    let qrCodePath = null;

    try {
      const frontendUrl = process.env.FRONTEND_URL;

      if (!frontendUrl) {
        throw new Error("FRONTEND_URL is missing from .env");
      }

      const trackingUrl =
        `${frontendUrl.replace(/\/$/, "")}/track/batch/${batchId}`;

      const qrDirectory = path.resolve(
        process.cwd(),
        "uploads",
        "qrcodes"
      );

      await fs.mkdir(qrDirectory, { recursive: true });

      const fileName = `batch-${batchId}.png`;
      const filePath = path.join(qrDirectory, fileName);

      await QRCode.toFile(filePath, trackingUrl, {
        type: "png",
        width: 500,
        margin: 2,
        errorCorrectionLevel: "H",
      });

      qrCodePath = `/uploads/qrcodes/${fileName}`;

      // 6. Save QR image path in batches table
      await pool.execute(
        "UPDATE batches SET qr_code = ? WHERE batch_id = ?",
        [qrCodePath, batchId]
      );

    } catch (qrError) {
      console.error("QR GENERATION ERROR:", qrError);
    }

    // 7. Return response
    return res.status(201).json({
      success: true,
      message: qrCodePath
        ? "Batch created and QR code generated successfully"
        : "Batch created, but QR generation failed",
      batchId,
      qrCode: qrCodePath,
      status: "pending_inspection",
    });

  } catch (error) {
    console.error("CREATE BATCH ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
