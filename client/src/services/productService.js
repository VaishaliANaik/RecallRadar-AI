import API from "./authService";

// GET products
export const getProducts = () => {
    return API.get("/products");
};

// CREATE product
export const addProduct = (data) => {
    return API.post("/products", data);
};

// GET one product
export const getProduct = (id) => {
    return API.get(`/products/${id}`);
};

// UPDATE product
export const updateProduct = (id, data) => {
    return API.put(`/products/${id}`, data);
};

// DELETE product
export const deleteProduct = (id) => {
    return API.delete(`/products/${id}`);
};