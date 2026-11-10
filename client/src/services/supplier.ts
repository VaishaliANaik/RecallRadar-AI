
import API from "./api.js";
import {SupplierFormData} from "../components/Supplier/types/supplierSchema.js";

// GET ALL SUPPLIERS
export const getAllSuppliers = async () => {
    const response = await API.get("/auth/home/suppliers", {
        withCredentials: true,
    });

    return response.data;
};

// ADD SUPPLIER
export const addSupplier = async (data: {
    name: string;
    email: string;
    phone: string;
    address: string;
    gst_number: string;
}) => {
    const response = await API.post(
        "/auth/supplier/add",
        data,
        {
            withCredentials: true,
        }
    );

    return response.data;
};

// Update Supplier
export const updateSupplier = async (
    id: number,
    data: SupplierFormData
) => {
    const response = await API.put(
        `/auth/home/supplier/${id}`,
        data,
        { withCredentials: true }
    );

    return response.data;
};

// Verify current supplier password
export const verifySupplierPassword = async (
    currentPassword: string
) => {
    const response = await API.post(
        "/supplier/returns/verify-password",
        { currentPassword }
    );

    return response.data;
};

// Change supplier password
export const changeSupplierPassword = async (
    currentPassword: string,
    newPassword: string
) => {
    const response = await API.put(
        "/supplier/returns/change-password",
        {
            currentPassword,
            newPassword
        }
    );

    return response.data;
};
