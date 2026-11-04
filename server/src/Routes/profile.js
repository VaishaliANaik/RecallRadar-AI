import express from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me",authMiddleware,(req,res)=>{
    return res.json({
        success:true,
        message:"Profile accessed successfully",
        user: req.user
    })
})

export default router;
