import { useNavigate } from "react-router-dom"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"

function OrdersPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Orders" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar">
                        <h1>Orders Management</h1>
                        <p>All orders, pending, processing, completed, cancelled</p>
                    </div>
                </div>

                <section className="s-page-section">
                    <div className="s-page-container">
                    </div>
                </section>
            </section>
        </div>
    )
}

export default OrdersPage
