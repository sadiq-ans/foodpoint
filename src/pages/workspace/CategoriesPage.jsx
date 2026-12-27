import { useNavigate } from "react-router-dom"
import { Plus, SquarePlus, ArchiveX, CalendarCheck2, Groceries, Logs } from "lucide-react"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"
import CategoryTable from "../../components/ui/Tables/CategoryTable";
import TableControl from "../../components/ui/Tables/TableControl";
import TablePaginator from "../../components/ui/Tables/TablePaginator";
import { useState } from "react";
import PopupModal from "../../components/ui/Modals/PopupModal";
import StateGrid from "../../components/ui/StateGrid/StateGrid";
import { useCategories } from "../../context/CategoryContext";
import CategoryForm from "../../components/ui/Forms/CategoryForm";

function CategoriesPage() {
    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    const { categories } = useCategories();

    const statsData = [
        {
            id: "c1",
            value: categories.length,
            title: "Total Categories",
            icon: Logs,
        },
        {
            id: "c2",
            value: categories.filter(item => item.stock > 0).length,
            title: "Active Categories",
            icon: CalendarCheck2,
        },
        {

            id: "c3",
            value: categories.filter(item => item.stock === 0).length,
            title: "Inactive Categories",
            icon: ArchiveX,
        },
        {
            id: "c4",
            value: new Set(categories.map(item => item.category)).size,
            title: "Total Items",
            icon: Groceries,
        }
    ];

    return (
        <div>
            <div className="categories-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Categories" }
                    ]}
                />
                <div className="page-header">
                    <div className="page-header-titlebar d-flex justify-content-between">
                        <div className="left">
                            <h1>Category Management</h1>
                            <p>Add, edit & delete Categories.</p>
                        </div>
                        <div className="right" style={{display: "none"}}>
                            <button onClick={() => setIsOpen(true)} className="s-btn s-dark-btn">
                                <span><Plus size={25} strokeWidth={1.5} /></span>
                                New Categories
                            </button>
                        </div>
                    </div>
                </div>

                <PopupModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    title="Add New Category"
                    description="Fill in the details to add new category to your menu"
                    icon={<SquarePlus size={25} />}
                    footerText="Add Category"
                >
                    <CategoryForm onClose={() => setIsOpen(false)} />
                </PopupModal>

                <section className="s-page-section">
                    <div className="s-page-container">
                        <StateGrid stats={statsData} />
                        <div className="table-card-custom">
                            <TableControl search={search} setSearch={setSearch} placeholderText="Search categories..." display="none" />
                            <CategoryTable search={search} />
                            <TablePaginator />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default CategoriesPage
