import { formatDate } from "../../../utils/dateUtils"
import { useCategories } from "../../../context/CategoryContext"


function CategoryTable({ search }) {

    const { categories } = useCategories();

    const sortedItems = categories.sort((a, b) => Number(b.id) - Number(a.id));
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
                        <th>Description</th>
                        <th>Status</th>
                        <th>Date</th>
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
                            <td>
                                {item.description.split(" ").length > 4
                                    ? item.description.split(" ").slice(0, 8).join(" ") + "..."
                                    : item.description}
                            </td>
                            <td>
                                {item.status ? (
                                    <span className="s-table-badge s-badge-success">
                                        ● Active
                                    </span>
                                ) : (
                                    <span className="s-table-badge s-badge-danger">
                                        ● Inactive
                                    </span>
                                )}
                            </td>

                            <td>{formatDate(item.date)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default CategoryTable
