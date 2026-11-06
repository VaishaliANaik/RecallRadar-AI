
import express from "express";

import {
    registerController
} from "../Controllers/registerController.js";

import {
    registerAdminController
} from "../Controllers/adminRegisterController.js";

const router = express.Router();

// Existing Supplier/User registration
router.post("/signup", registerController);

// Invitation-protected Admin registration
router.post("/admin/signup", registerAdminController);

export default router;
