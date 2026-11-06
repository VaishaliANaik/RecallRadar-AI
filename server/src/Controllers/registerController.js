// import bcrypt from "bcryptjs";
// import pool from "../config/db.js";

// export async function registerController(req,res){
//     const {name,email,password} =req.body;

//     if(!name || !email || !password){
//         return res.status(401).json({
//             Message:"Name, email and password are required"
//         })
//     }

//      try {
//     const query = "SELECT * FROM users WHERE email=?";
//     const [rows] = await pool.execute(query, [email]);

//     if (rows.length !== 0) {
//       return res.status(409).json({
//         message: "user already exist",
//       });
//     }

    

//     const hashedPassword = await bcrypt.hash(password,10);

//     const query2 = "insert INTO users(name,email,password) values(?,?,?)";
//     try{
//         const [data] = await pool.execute(query2,[name,email,hashedPassword]);
//         console.log(data)
//         return res.json({
//             message:"register sucessfully!"
//         })

//     }catch(error){
//         return res.status(500).json({
//             message:"Server is not responding..."
//         })
//     }

//     }
//     catch(error){
//         console.log(error);
//     }


// }

import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export async function registerController(req, res) {
    try {
        const { name, email, password } = req.body;

        // Validate fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check existing user
        const [rows] = await pool.execute(
            "SELECT id FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user (public signup always creates user role)
        const [result] = await pool.execute(
            `INSERT INTO users (name, email, password, role)
             VALUES (?, ?, ?, ?)`,
            [name.trim(), normalizedEmail, hashedPassword, "user"]
        );

        return res.status(201).json({
            success: true,
            message: "Registration successful!",
            userId: result.insertId
        });

    } catch (error) {
        console.error("SIGNUP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Registration failed. Please try again."
        });
    }
}
