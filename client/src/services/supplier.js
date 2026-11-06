import API from "./api.js";

export const getAllSuppliers = async () => {
  const response = await API.get("/auth/home/suppliers", {
    withCredentials: true,
  });

  return response.data;
};