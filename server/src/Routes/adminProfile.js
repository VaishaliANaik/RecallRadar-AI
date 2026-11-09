import express, { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authAdmin } from "../middleware/authUser.js";
import { verifyCurrentPassword } from "../Controllers/changePassqord.js";
import { changePassword } from "../Controllers/changePassqord.js";

const route = express.Router();

route.post("/verify-password",authMiddleware,authAdmin,verifyCurrentPassword);

route.put("/change-password",authMiddleware,authAdmin,changePassword);

export default route;