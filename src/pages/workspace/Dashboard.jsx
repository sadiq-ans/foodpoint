import { ShoppingBag, MoveUpRight, Clock, TrendingUp, DollarSign, Users, Groceries, ChartLine, ChartPie } from "lucide-react"
import RevenueChart from "../../components/ui/Charts/RevenueChart";
import CategoryChart from "../../components/ui/Charts/CategoryChart";
import RecentProducts from "../../components/ui/Tables/RecentProducts";
import { useNavigate } from "react-router-dom";
import { useCategories } from "../../context/CategoryContext";
import Footer from "../../components/ui/Footer/Footer";

const overviewData = [
    {
        id: 1,
        value: "32.4k",
        title: "Revenue",
        percentage: "0.2%",
        description: "vs. yesterday",
        icon: <DollarSign size={25} strokeWidth={1.5} />,
    },
    {
        id: 2,
        value: "168",
        title: "Orders",
        percentage: "8.2%",
        description: "vs. last month",
        icon: <ShoppingBag size={25} strokeWidth={1.5} />,
    },
    {
        id: 3,
        value: "8.5k",
        title: "Customers",
        percentage: "6.4%",
        description: "vs. last month",
        icon: <Users size={25} strokeWidth={1.5} />,
    },
    {
        id: 4,
        value: "48",
        title: "Food Items",
        percentage: "2%",
        description: "vs. last month",
        icon: <Groceries size={25} strokeWidth={1.5} />,
    },
];

function Dashboard() {
    const navigate = useNavigate();
    const { categories } = useCategories();
    return (
        <div className="dashboard-page">
            <div className="page-header">
                <div className="page-header-titlebar s-overview-titlebar">
                    <h1>Overview</h1>
                    <p>Welcome back! Here's what's happening with your inventories.</p>
                </div>
            </div>

            <section className="s-page-section">
                <div className="s-page-container">
                    <div className="s-stats-grid">
                        {overviewData.map((item) => (
                            <div className="s-stat-card" key={item.id}>
                                <div className="s-stat-icon s-shopping-bag">
                                    {item.icon}
                                </div>

                                <h1>{item.value}</h1>
                                <span>{item.title}</span>

                                <p>
                                    <strong>
                                        <TrendingUp size={16} /> {item.percentage}
                                    </strong>{" "}
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section>
                <div className="s-container mt-5">
                    <div className="row dashboard-row">
                        <div className="col-md-8 col-12">
                            <div className="s-chart-card">
                                <div className="s-chart-card-header">
                                    <span><ChartLine size={16} /></span>
                                    <h3>Revenue Overview</h3>
                                </div>
                                <RevenueChart />
                            </div>
                        </div>
                        <div className="col-md-4 col-12">
                            <div className="s-chart-card s-pie-chart">
                                <div className="s-chart-card-header">
                                    <span><ChartPie size={16} /></span>
                                    <h3>Category by products</h3>
                                </div>
                                <CategoryChart />
                            </div>
                        </div>

                        <div className="col-md-8 col-12">
                            <div className="s-recent-products">
                                <div className="table-card-custom">
                                    <div className="s-table-card-header">
                                        <div className="left">
                                            <span><Clock size={16} /></span>
                                            <h3>Recent Products</h3>
                                        </div>
                                        <button onClick={() => navigate("/products")}>View All <MoveUpRight size={16} /></button>
                                    </div>
                                    <RecentProducts />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 col-12">
                            <div className="s-recent-products">
                                <div className="table-card-custom">
                                    <div className="s-table-card-header">
                                        <div className="left">
                                            <span><Clock size={16} /></span>
                                            <h3>Top Categories</h3>
                                        </div>
                                        <button onClick={() => navigate("/products")}>View All <MoveUpRight size={16} /></button>
                                    </div>
                                    <div className="s-table-categories-list">
                                        <div className="s-categories-wrapper">
                                            {categories.slice(0, 7).map((category) => (
                                                <div
                                                    key={category.id}
                                                    className="s-table-category-card"
                                                >
                                                    <div className="left">
                                                        <div className="s-category-image">
                                                            <img src={category.image} alt={category.name} />
                                                        </div>

                                                        <div className="right">
                                                            <h3>{category.name}</h3>
                                                            <p>{category.status == true ? "Active" : "Inactive"}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Dashboard
