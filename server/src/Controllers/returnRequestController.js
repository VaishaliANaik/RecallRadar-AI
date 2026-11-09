
import pool from "../config/db.js";

import db from  "../config/db.js";

// GET SUPPLIER BATCHES
export const getSupplierBatches = async (req, res) => {
  try {
    const supplierId = req.user.id;

    const [batches] = await pool.query(
    `SELECT
        b.batch_id,
        b.product_id,
        p.name AS product_name,
        b.batch_number,
        b.expiry_date,
        b.quantity,
        b.status,
        u.id AS supplier_id,
        u.name AS supplier_name
     FROM batches b
     JOIN products p ON b.product_id = p.product_id
     JOIN users u ON b.supplier_id = u.id
     WHERE b.supplier_id = ?
     ORDER BY b.batch_id DESC`,
    [supplierId]
);


    console.log("Logged-in supplier ID:", req.user.id);
    console.log("Logged-in supplier role:", req.user.role);
    return res.status(200).json({
      success: true,
      message: "Supplier batches fetched successfully",
      data: batches
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch supplier batches"
    });
  }
};



// CREATE RETURN REQUEST
export const createReturnRequest = async (req, res) => {
  try {
    const supplierId = req.user.id;

    const {
      batch_id,
      return_reason,
      description
    } = req.body;

    // Validate required fields
    if (!batch_id || !return_reason) {
      return res.status(400).json({
        success: false,
        message: "Batch ID and return reason are required"
      });
    }

    // Validate return reason
    const allowedReasons = [
      "Damaged",
      "Quality Issue",
      "Incorrect Product",
      "Expired",
      "Packaging Defect",
      "Other"
    ];

    if (!allowedReasons.includes(return_reason)) {
      return res.status(400).json({
        success: false,
        message: "Invalid return reason"
      });
    }

    // Check batch ownership
    const [batches] = await pool.query(
      `SELECT batch_id, product_id
       FROM batches
       WHERE batch_id = ?
       AND supplier_id = ?`,
      [batch_id, supplierId]
    );

    if (batches.length === 0) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to return this batch"
      });
    }

    // CHECK EXISTING ACTIVE RETURN REQUEST
    const [existingRequest] = await pool.query(
      `SELECT return_id, status
       FROM return_requests
       WHERE batch_id = ?
       AND supplier_id = ?
       AND status IN ('pending', 'approved')
       LIMIT 1`,
      [batch_id, supplierId]
    );

    if (existingRequest.length > 0) {
      return res.status(409).json({
        success: false,
        message: "A return request already exists for this batch."
      });
    }

    // Uploaded image path
    const defectImage = req.file
      ? `/uploads/returns/${req.file.filename}`
      : null;

    // Insert return request
    const [result] = await pool.query(
      `INSERT INTO return_requests
       (
         supplier_id,
         batch_id,
         return_reason,
         description,
         defect_image,
         status
       )
       VALUES (?, ?, ?, ?, ?, 'pending')`,
      [
        supplierId,
        batch_id,
        return_reason,
        description || null,
        defectImage
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Return request created successfully",
      data: {
        return_id: result.insertId,
        batch_id,
        return_reason,
        description: description || null,
        defect_image: defectImage,
        status: "pending"
      }
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to create return request"
    });
  }
};



// GET ALL SUPPLIER RETURN REQUESTS
export const getSupplierReturns = async (req, res) => {
  try {
    const supplierId = req.user.id;

    const [requests] = await pool.query(
      `SELECT
          r.return_id,
          r.batch_id,
          p.name AS product_name,
          r.return_reason,
          r.description,
          r.defect_image,
          r.status,
          r.admin_remarks,
          r.requested_at,
          r.reviewed_at
       FROM return_requests r
       JOIN batches b ON r.batch_id = b.batch_id
       JOIN products p ON b.product_id = p.product_id
       WHERE r.supplier_id = ?
       ORDER BY r.requested_at DESC`,
      [supplierId]
    );

    return res.status(200).json({
      success: true,
      message: "Return requests fetched successfully",
      data: requests
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch return requests"
    });
  }
};


// GET SINGLE RETURN REQUEST
export const getReturnRequestById = async (req, res) => {
  try {
    const supplierId = req.user.id;
    const { id } = req.params;

    const [requests] = await db.query(
      `SELECT
          r.*,
          p.name AS product_name
       FROM return_requests r
       JOIN batches b ON r.batch_id = b.batch_id
       JOIN products p ON b.product_id = p.product_id
       WHERE r.return_id = ?
       AND r.supplier_id = ?`,
      [id, supplierId]
    );

    if (requests.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Return request not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Return request fetched successfully",
      data: requests[0]
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch return request"
    });
  }
};



// ADMIN: GET ALL RETURN REQUESTS
export const getAllReturnRequests = async (req, res) => {
  try {
    const [requests] = await pool.query(
      `SELECT
          r.return_id,
          r.supplier_id,
          u.name AS supplier_name,
          u.email AS supplier_email,
          u.phone AS supplier_phone,
          b.batch_id,
          b.batch_number,
          p.product_id,
          p.name AS product_name,
          p.sku,
          r.return_reason,
          r.description,
          r.defect_image,
          r.status,
          r.admin_remarks,
          r.requested_at,
          r.reviewed_at

       FROM return_requests r

       JOIN users u
          ON r.supplier_id = u.id

       JOIN batches b
          ON r.batch_id = b.batch_id

       JOIN products p
          ON b.product_id = p.product_id

       ORDER BY r.requested_at DESC`
    );

    return res.status(200).json({
      success: true,
      message: "All return requests fetched successfully",
      data: requests
    });

  } catch (error) {
    console.error("Admin get returns error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch return requests"
    });
  }
};


// ADMIN: UPDATE RETURN STATUS
export const updateReturnStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_remarks } = req.body;

    // Validate return ID
    const returnId = Number(id);

    if (!Number.isInteger(returnId) || returnId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid return request ID"
      });
    }

    // Allowed statuses
    const allowedStatuses = ["approved", "rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be approved or rejected"
      });
    }

    // Check whether return request exists
    const [existingRequest] = await pool.query(
      `SELECT return_id
       FROM return_requests
       WHERE return_id = ?`,
      [returnId]
    );

    if (existingRequest.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Return request not found"
      });
    }

    // Update return status and admin remarks
    await pool.query(
      `UPDATE return_requests
       SET
          status = ?,
          admin_remarks = ?,
          reviewed_at = CURRENT_TIMESTAMP
       WHERE return_id = ?`,
      [
        status,
        admin_remarks?.trim() || null,
        returnId
      ]
    );

    // Fetch updated request
    const [updatedRequest] = await pool.query(
      `SELECT
          return_id,
          supplier_id,
          batch_id,
          status,
          admin_remarks,
          requested_at,
          reviewed_at
       FROM return_requests
       WHERE return_id = ?`,
      [returnId]
    );

    return res.status(200).json({
      success: true,
      message: `Return request ${status} successfully`,
      data: updatedRequest[0]
    });

  } catch (error) {
    console.error("Admin update return error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update return request"
    });
  }
};
