import { Eye, Pencil, Trash, } from "lucide-react"
import { formatDate } from "../../../utils/dateUtils"
import { useProducts } from "../../../context/ProductContext";

function ProductTable({ search, openEdit, removeProduct, openView }) {

    const { products } = useProducts();

    const sortedItems = products.sort((a, b) => Number(b.id) - Number(a.id));
    const filteredProducts = sortedItems.filter((product) =>
        Object.values(product).some((value) =>
            String(value).toLowerCase().includes(search.toLowerCase())
        )
    );

    return (
        <div className="s-table-data">
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Item</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th style={{ textAlign: "center" }}>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredProducts.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>
                                <img src={item.image || "https://t4.ftcdn.net/jpg/05/97/47/95/360_F_597479556_7bbQ7t4Z8k3xbAloHFHVdZIizWK1PdOo.jpg"} alt={item.name}
                                    onError={(event) => {
                                        event.currentTarget.onerror = null;
                                        event.currentTarget.src = "https://t4.ftcdn.net/jpg/05/97/47/95/360_F_597479556_7bbQ7t4Z8k3xbAloHFHVdZIizWK1PdOo.jpg";
                                    }} />
                            </td>

                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td>${item.price}</td>

                            <td>
                                {item.status === "Out of Stock" ? (
                                    <span className="s-table-badge s-badge-danger">
                                        ● Out of Stock
                                    </span>
                                ) : item.status === "Low Stock" ? (
                                    <span className="s-table-badge s-badge-warning">
                                        ● Low Stock
                                    </span>
                                ) : (
                                    <span className="s-table-badge s-badge-success">
                                        ● Active
                                    </span>
                                )}
                            </td>

                            <td>{formatDate(item.date)}</td>

                            <td>
                                <div className="s-actions-btn">
                                    <button onClick={() => openView(item)}>
                                        <Eye size={16} strokeWidth={1.5} />
                                    </button>

                                    <button onClick={() => openEdit(item)}>
                                        <Pencil size={16} strokeWidth={1.5} />
                                    </button>

                                    <button onClick={() => removeProduct(item.id)}>
                                        <Trash size={16} strokeWidth={1.5} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProductTable
