import express from "express";
import { authController,authAdmin } from "../Controllers/authController.js";


const router = express.Router();

router.post("/Create",authMiddleware,authAdmin,);