import express from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { registerController } from "../Controllers/registerController.js";


const router = express.Router();

router.post("/signup",registerController);

export default router;