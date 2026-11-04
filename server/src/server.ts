import "dotenv/config";
import express from "express";
import pool from "./config/db.js";
import { registerController } from "./Controllers/registerController.js";
import  Register  from "./Routes/Register.js";
import profile from "./Routes/profile.js";
import SignIn from "./Routes/SignIn.js";
import cookieParser from "cookie-parser";

export const app = express();


app.use(cookieParser())
app.use(express.json());


app.use("/api/auth",Register);

app.use("/user",SignIn);

app.use("/user",profile);

app.get("/", (req, res) => {
    res.json({
        message: "RecallRadar API running"
    });
});








const PORT = Number(process.env.PORT) || 6500;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});