
import { useEffect, useState } from "react";

function ProductForm({
    selectedProduct,
    onSave,
    onCancel,
    saving
}) {

    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        category: "",
        description: ""
    });

    useEffect(() => {
        if (selectedProduct) {
            setFormData({
                name: selectedProduct.name || "",
                sku: selectedProduct.sku || "",
                category: selectedProduct.category || "",
                description: selectedProduct.description || ""
            });
        } else {
            setFormData({
                name: "",
                sku: "",
                category: "",
                description: ""
            });
        }
    }, [selectedProduct]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="product-modal" onClick={onCancel}>

            <div
                className="product-form"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="form-header">
                    <h2>
                        {selectedProduct ? "Edit Product" : "Add Product"}
                    </h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onCancel}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <label>Product Name *</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        maxLength={150}
                        required
                    />

                    <label>SKU *</label>
                    <input
                        name="sku"
                        value={formData.sku}
                        onChange={handleChange}
                        placeholder="Enter SKU"
                        maxLength={50}
                        required
                    />

                    <label>Category</label>
                    <input
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="Enter category"
                        maxLength={100}
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter product description"
                        rows="4"
                    />

                    <div className="form-buttons">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Product"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default ProductForm;
