import express from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { cookie_parameter } from "../Controllers/authController.js";
const router = express.Router();

router.get("/me",authMiddleware,(req,res)=>{
    return res.json({
        success:true,
        message:"Profile accessed successfully",
        user: req.user
    })
})

router.post("/logout",(req,res)=>{
    res.clearCookie("token",{
        ...cookie_parameter,
        maxAge:undefined
    });

    return res.status(200).json({
        success:true,
        message:"Logout Successfully"
    })
})


export default router;
