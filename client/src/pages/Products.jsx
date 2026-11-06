import "../components/products/Products.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/productService";

import ProductForm from "../components/products/ProductForm";
import ProductTable from "../components/products/ProductTable";

function Products() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    // LOAD PRODUCTS
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await getProducts();

            setProducts(response.data.data || []);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to load products"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // OPEN ADD FORM
    const handleAdd = () => {
        setSelectedProduct(null);
        setShowForm(true);
    };

    // OPEN EDIT FORM
    const handleEdit = (product) => {
        setSelectedProduct(product);
        setShowForm(true);
    };

    // SAVE PRODUCT
    const handleSave = async (formData) => {
        try {
            setSaving(true);

            if (selectedProduct) {
                await updateProduct(
                    selectedProduct.product_id,
                    formData
                );

                toast.success("Product updated successfully");

            } else {
                await addProduct(formData);

                toast.success("Product added successfully");
            }

            setShowForm(false);
            setSelectedProduct(null);

            await fetchProducts();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to save product"
            );
        } finally {
            setSaving(false);
        }
    };

    // DELETE PRODUCT
    const handleDelete = async (product) => {

        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingId(product.product_id);

            await deleteProduct(product.product_id);

            toast.success("Product deleted successfully");

            await fetchProducts();

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to delete product"
            );
        } finally {
            setDeletingId(null);
        }
    };

    // SEARCH PRODUCTS
    const filteredProducts = products.filter((product) => {

        const searchText = search.toLowerCase();

        return (
            (product.name || "").toLowerCase().includes(searchText) ||
            (product.sku || "").toLowerCase().includes(searchText) ||
            (product.category || "").toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="products-page">

            <div className="products-header">
                <h1>Products</h1>

                <button
                    className="add-product-btn"
                    onClick={handleAdd}
                >
                    + Add Product
                </button>
            </div>

            <div className="products-content">

                <input
                    type="text"
                    className="product-search"
                    placeholder="Search by name, SKU or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {loading ? (
                    <p className="loading-text">
                        Loading products...
                    </p>
                ) : (
                    <ProductTable
                        products={filteredProducts}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        deletingId={deletingId}
                    />
                )}

                <p className="product-count">
                    Showing {filteredProducts.length} of {products.length} products
                </p>

            </div>

            {showForm && (
                <ProductForm
                    selectedProduct={selectedProduct}
                    onSave={handleSave}
                    onCancel={() => {
                        setShowForm(false);
                        setSelectedProduct(null);
                    }}
                    saving={saving}
                />
            )}

        </div>
    );
}

export default Products;