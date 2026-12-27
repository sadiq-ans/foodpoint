import { useProducts } from "../../../context/ProductContext";

function RecentProducts() {
    const { products } = useProducts();

    const sortedItems = products.sort((a, b) => Number(b.id) - Number(a.id));

    return (
        <div>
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
                        </tr>
                    </thead>

                    <tbody>
                        {sortedItems.slice(0, 6).map((item, index) => (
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default RecentProducts
