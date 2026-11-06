function ProductTable({
    products,
    onEdit,
    onDelete,
    deletingId
}) {

    if (products.length === 0) {
        return (
            <div className="empty-products">
                <p>No products found.</p>
            </div>
        );
    }

    return (
        <div className="table-wrapper">

            <table className="product-table">

                <thead>
                    <tr>
                        <th>#</th>
                        <th>Product Name</th>
                        <th>SKU</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product, index) => (
                        <tr key={product.product_id}>

                            <td>{index + 1}</td>

                            <td>{product.name}</td>

                            <td>{product.sku}</td>

                            <td>{product.category || "-"}</td>

                            <td>{product.description || "-"}</td>

                            <td className="product-actions">

                                <button
                                    className="edit-btn"
                                    onClick={() => onEdit(product)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => onDelete(product)}
                                    disabled={deletingId === product.product_id}
                                >
                                    {deletingId === product.product_id
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>

                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default ProductTable;