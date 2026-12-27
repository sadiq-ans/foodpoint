import { useNavigate } from "react-router-dom"
// import { Search, Funnel, Star, Eye, Pencil } from "lucide-react"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"

function ReviewsPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Reviews & Ratings" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar">
                        <h1>Reviews & Ratings</h1>
                        <p>Customer feedback and ratings.</p>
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

export default ReviewsPage
