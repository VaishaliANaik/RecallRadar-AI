import pool from "../config/db.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { sendSupplierCredentials } from "../module/services/emailService.js";

// GET ALL SUPPLIERS
export const getAllSuppliers = async (req, res) => {
  try {
    const sql = `
            SELECT
                id,
                name,
                email,
                phone,
                address,
                gst_number,
                status
            FROM users
            WHERE role = 'supplier'
            ORDER BY id DESC
        `;

    const [result] = await pool.execute(sql);

    return res.status(200).json({
      success: true,
      message: "Suppliers fetched successfully",
      suppliers: result,
    });
  } catch (error) {
    console.error("FETCH SUPPLIERS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch suppliers",
    });
  }
};

// GET SUPPLIER BY ID
export const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      `SELECT
                id, name, email, phone,
                address, gst_number, status
             FROM users
             WHERE id = ? AND role = 'supplier'`,
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    return res.status(200).json({
      success: true,
      supplier: rows[0],
    });
  } catch (error) {
    console.error("FETCH SUPPLIER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch supplier",
    });
  }
};

// ADD SUPPLIER


export const addSupplier = async (req, res) => {
  let connection;

  try {
    const {
      name,
      email,
      phone,
      address,
      gst_number
    } = req.body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and phone"
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = String(phone).trim();

    // Validate Indian phone number
    if (!/^[9876]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits and start with 9, 8, 7 or 6"
      });
    }

    // Generate temporary password
    const temporaryPassword = crypto.randomBytes(8).toString("hex");

    // Hash temporary password
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    // Start database transaction
    connection = await pool.getConnection();
    await connection.beginTransaction();

    // Check duplicate email or phone
    const [existingUsers] = await connection.execute(
      `SELECT id, email, phone
       FROM users
       WHERE email = ? OR phone = ?`,
      [cleanEmail, cleanPhone]
    );

    if (existingUsers.some(
      user => user.email?.toLowerCase() === cleanEmail
    )) {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    if (existingUsers.some(
      user => user.phone === cleanPhone
    )) {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message: "Phone number already exists"
      });
    }

    // Insert supplier into users table
    const [result] = await connection.execute(
      `INSERT INTO users
       (
         name,
         email,
         password,
         role,
         phone,
         address,
         gst_number,
         status,
         must_change_password
       )
       VALUES (?, ?, ?, 'supplier', ?, ?, ?, 'active', 1)`,
      [
        cleanName,
        cleanEmail,
        hashedPassword,
        cleanPhone,
        address || null,
        gst_number || null
      ]
    );

    // Send temporary password to supplier email
    await sendSupplierCredentials(
      cleanEmail,
      cleanName,
      temporaryPassword
    );

    // Commit only after email has been accepted by Gmail
    await connection.commit();

    return res.status(201).json({
      success: true,
      message: "Supplier created and login credentials sent successfully",
      supplier_id: result.insertId
    });

  } catch (error) {

    if (connection) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("ROLLBACK ERROR:", rollbackError);
      }
    }

    console.error("ADD SUPPLIER ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email or phone number already exists"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create supplier or send login credentials. Please try again."
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// UPDATE SUPPLIER
export const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, email, phone, address, gst_number, status } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Required supplier details are missing",
      });
    }

    if (status && !["active", "inactive"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid supplier status",
      });
    }

    const [result] = await pool.execute(
      `UPDATE users SET
                name = ?,
                email = ?,
                phone = ?,
                address = ?,
                gst_number = ?,
                status = COALESCE(?, status)
             WHERE id = ? AND role = 'supplier'`,
      [
        name,
        email,
        phone,
        address || null,
        gst_number || null,
        status || null,
        id,
      ],
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.execute(
        "SELECT id FROM users WHERE id = ? AND role = 'supplier'",
        [id],
      );

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Supplier not found",
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Supplier updated successfully",
    });
  } catch (error) {
    console.error("UPDATE SUPPLIER ERROR:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update supplier",
    });
  }
};

// DELETE SUPPLIER
export const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      `DELETE FROM users
             WHERE id = ? AND role = 'supplier'`,
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Supplier deleted successfully",
    });
  } catch (error) {
    console.error("DELETE SUPPLIER ERROR:", error);

    if (
      error.code === "ER_ROW_IS_REFERENCED_2" ||
      error.code === "ER_ROW_IS_REFERENCED"
    ) {
      return res.status(409).json({
        success: false,
        message: "Cannot delete supplier because related records exist",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to delete supplier",
    });
  }
};
