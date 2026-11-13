import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { getToken } from "../utils/tokenUtil.js";


export const authMiddleware = (req,res,next) =>{
    const token = getToken(req);
    if(!token){
        return res.status(401).json({
            message:"Access denied. token missing"
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        
         req.user = decoded;
        

        next();
    }catch(error){
        
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}