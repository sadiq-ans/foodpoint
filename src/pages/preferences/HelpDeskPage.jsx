import { useNavigate } from "react-router-dom"
// import { Search, Funnel, Star, Eye, Pencil } from "lucide-react"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"

function HelpDeskPage() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Categories" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar">
                        <h1>Category Management</h1>
                        <p>Add, edit & delete Categories.</p>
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

export default HelpDeskPage
