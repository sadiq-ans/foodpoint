import { X, Eye, ChefHat, CircleCheck, TriangleExclamationPoint, ArchiveX } from "lucide-react"
import { formatDate } from "../../../utils/dateUtils";

const fallbackImage =
    "https://t4.ftcdn.net/jpg/05/97/47/95/360_F_597479556_7bbQ7t4Z8k3xbAloHFHVdZIizWK1PdOo.jpg";

function ProductDetailsModal({
    isView,
    product,
    onClose,
}) {
    if (!isView) return null;

    return (
        <section className="s-app">
            <div className="s-popup-overlay">
                <div className="s-popup-box s-pop-product-box">

                    <div className="s-popup-header">
                        <div className="left">
                            <div className="s-icon">
                                <Eye size={20} />
                            </div>

                            <div className="s-textbox">
                                <h1>Product Details</h1>
                                <p>Complete product information</p>
                            </div>
                        </div>

                        <button
                            className="s-close-icon"
                            onClick={onClose}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="s-popup-product-card">

                        <div className="s-left">
                            <div className="s-popup-status">
                                {product.status === "Out of Stock" ? (
                                    <span className="s-table-badge s-badge-danger">
                                        ● Out of Stock
                                    </span>
                                ) : product.status === "Low Stock" ? (
                                    <span className="s-table-badge s-badge-warning">
                                        ● Low Stock
                                    </span>
                                ) : (
                                    <span className="s-table-badge s-badge-success">
                                        ● Active
                                    </span>
                                )}
                            </div>

                            <div className="s-product-image">
                                <img
                                    className="details-image"
                                    src={product.image || fallbackImage}
                                    alt={product.name}
                                    onError={(event) => {
                                        event.currentTarget.onerror = null;
                                        event.currentTarget.src = fallbackImage;
                                    }}
                                />
                            </div>
                        </div>

                        <div className="s-right">
                            <div className="s-popup-product-content">

                                <h4>${product.price}</h4>

                                <h2>{product.name}</h2>

                                <div className="s-popup-category">
                                    <span><ChefHat size={18} /></span>
                                    {product.category}
                                </div>

                                <div className="s-pop-product-description">
                                    <span>Specification: </span>
                                    {product.description}
                                </div>

                                <div className="s-pop-stock">
                                    <span>Stock ({product.stock} Units)</span>
                                    {product.stock === 0 ? (
                                        <p className="s-bar-badge s-bar-danger">
                                            <ArchiveX size={16} /> Out of Stock!
                                        </p>
                                    ) : product.stock <= 10 ?
                                        (
                                            <p className="s-bar-badge s-bar-warning">
                                                <TriangleExclamationPoint size={16} /> Low Stock
                                            </p>
                                        ) : (
                                            <p className="s-table-bar s-bar-success">
                                                <CircleCheck size={16} /> In Stock
                                            </p>
                                        )}
                                </div>

                                <p className="s-pop-product-date">Date Added: {formatDate(product.date)}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductDetailsModal
