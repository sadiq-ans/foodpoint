import { useNavigate } from "react-router-dom"
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb"
import { useState } from "react";
import ProductTable from "../../components/ui/Tables/ProductTable";
import TableControl from "../../components/ui/Tables/TableControl";
import TablePaginator from "../../components/ui/Tables/TablePaginator";
import ProductForm from "../../components/ui/Forms/ProductForm";
import PageHeader from "../../components/ui/PageHeader/PageHeader";
import StateGrid from "../../components/ui/StateGrid/StateGrid";
import { SquarePlus, ArchiveX, CalendarCheck2, Groceries, TriangleExclamationPoint } from "lucide-react"
import { useProducts } from "../../context/ProductContext";
import PopupModal from "../../components/ui/Modals/PopupModal";
import ProductDetailsModal from "../../components/ui/Modals/ProductDetailsModal";

function MenuPage() {
    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);
    const [isView, setIsView] = useState(false);
    const [viewProduct, setViewProduct] = useState(null);
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState("");

    const { products, addProduct, updateProduct, deleteProduct } = useProducts();

    const statsData = [
        {
            id: "p1",
            value: products.length,
            title: "Total Items",
            icon: Groceries,
        },
        {
            id: "p2",
            value: products.filter(item => item.stock > 0).length,
            title: "Available Items",
            icon: CalendarCheck2,
        },
        {
            id: "p3",
            value: products.filter(item => item.stock === 0).length,
            title: "Out of stock",
            icon: ArchiveX,
        },
        {
            id: "p4",
            value: new Set(products.map(item => item.category)).size,
            title: "Low stock",
            icon: TriangleExclamationPoint,
        }
    ];

    const openEdit = (product) => {
        setEditing(product);
        setIsOpen(true);
    };

    const openView = (product) => {
        setViewProduct(product);
        setIsView(true)
    }

    // Add Product
    const saveProduct = (product) => {
        if (editing) updateProduct(product);
        else addProduct(product);
        setEditing(null);
    };

    // Delete Product
    const removeProduct = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id);
        }
    };

    return (
        <div>
            <div className="dashboard-page">
                <Breadcrumb
                    items={[
                        { label: "Home", onClick: () => navigate("/") },
                        { label: "Workspace" },
                        { label: "Menu Items" }
                    ]}
                />

                <PageHeader
                    title="All Products"
                    description="Food items, categories, menus and add-ons"
                    buttonText="New Item"
                    onButtonClick={() => { setEditing(null); setIsOpen(true) }}
                />

                <PopupModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    product={editing}
                    icon={<SquarePlus size={25} />}
                >
                    <ProductForm product={editing} onClose={() => setIsOpen(false)} setIsOpen={setIsOpen} onSave={saveProduct} />
                </PopupModal>

                <ProductDetailsModal isView={isView} product={viewProduct} onClose={() => setIsView(false)}/>

                <section className="s-page-section">
                    <div className="s-page-container">
                        <StateGrid stats={statsData} />
                        <div className="table-card-custom">
                            <TableControl search={search} setSearch={setSearch} placeholderText="Search products..." />
                            <ProductTable search={search} removeProduct={removeProduct} openEdit={openEdit} setIsView={setIsView} openView={openView} />
                            <TablePaginator />
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default MenuPage
