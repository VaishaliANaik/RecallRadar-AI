import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config();
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import  {generateToken} from "../utils/tokenUtil.js"





export async function authController(req, res) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required",
    });
  }

  try {
    const query = "SELECT * FROM users WHERE email=?";
    const [rows] = await pool.execute(query, [email]);

    if (rows.length === 0) {
  
      return res.status(404).json({
        message: "user not found",
      });
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        name:user.name,
        email: user.email,
        role:user.role,
        phone:user.phone,
        address:user.address,
        gst_number:user.gst_number,
        status:user.status
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

     generateToken(res,token);

    return res.status(200).json({
      success:true,
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role  
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server is not responding",
    });
  }
}
