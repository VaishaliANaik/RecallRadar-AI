import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export async function registerController(req,res){
    const {name,email,password,role} =req.body;

    if(!name || !email || !password){
        return res.status(401).json({
            Message:"Name, email and password are required"
        })
    }

     try {
    const query = "SELECT * FROM users WHERE email=?";
    const [rows] = await pool.execute(query, [email]);

    if (rows.length !== 0) {
      return res.status(409).json({
        message: "user already exist",
      });
    }

    

    const hashedPassword = await bcrypt.hash(password,10);

    const query2 = "insert INTO users(name,email,password,role) values(?,?,?,?)";
    try{
        const [data] = await pool.execute(query2,[name,email,hashedPassword,role]);
        console.log(data)
        return res.json({
            message:"register sucessfully!"
        })

    }catch(error){
        return res.status(500).json({
            message:"Server is not responding..."
        })
    }

    }
    catch(error){
        console.log(error);
    }


}