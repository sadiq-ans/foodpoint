import { useNavigate } from "react-router-dom"
// import { Search, Funnel, Star, Eye, Pencil } from "lucide-react"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"

function PaymentPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Payments" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar">
                        <h1>Payments & Transactions</h1>
                        <p>Payments, refunds and transaction history</p>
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

export default PaymentPage
