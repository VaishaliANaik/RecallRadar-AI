import  express from "express"
import { 
    getAllSuppliers,
    addSupplier,
    getSupplierById,
    updateSupplier,
    deleteSupplier

 } from "../Controllers/supplierController.js";

 import authAdmin from "../middleware/authUser.js";

const router = express.Router();



// GET all suppliers
router.get("/home/suppliers",getAllSuppliers);

// GET supplier by ID
router.get("/supplier/:id", getSupplierById);

// ADD supplier
router.post("/supplier/add", addSupplier);

// UPDATE supplier
router.put("/home/supplier/:id", updateSupplier);

// DELETE supplier
router.delete("/supplier/:id",deleteSupplier);

export default router;