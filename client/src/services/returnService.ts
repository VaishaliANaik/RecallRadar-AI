
import API from "./api";

// Fetch supplier's batches
export const getSupplierBatches = async () => {
  const response = await API.get(
    "/supplier/returns/batches"
  );

  return response.data;
};

// Submit a return request
export const createReturnRequest = async (
  formData: FormData
) => {
  const response = await API.post(
    "/supplier/returns",
    formData
  );

  return response.data;
};

// Fetch supplier's return history
export const getSupplierReturns = async () => {
  const response = await API.get(
    "/supplier/returns"
  );

  return response.data;
};

// Fetch a single return request
export const getReturnRequestById = async (
  id: number
) => {
  const response = await API.get(
    `/supplier/returns/${id}`
  );

  return response.data;
};

// ADMIN: Get all return requests
export const getAllAdminReturns = async () => {
    const response = await API.get("/admin/returns");
    return response.data;
};

// ADMIN: Approve or reject return request
export const updateAdminReturnStatus = async (
    id: number,
    status: "approved" | "rejected",
    admin_remarks: string
) => {
    const response = await API.put(
        `/admin/returns/${id}/status`,
        {
            status,
            admin_remarks
        }
    );

    return response.data;
};