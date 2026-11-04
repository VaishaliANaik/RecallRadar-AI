import  express  from "express";
import cookieParser from "cookie-parser";
import { authController } from "../Controllers/authController.js";


const router = express.Router();
router.post("/signin",authController);

export default router;