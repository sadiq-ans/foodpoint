import { useNavigate } from "react-router-dom"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"

function CustomersPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Customers" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar">
                        <h1>Customers Management</h1>
                        <p>Customer list, profiles and order history</p>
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

export default CustomersPage
