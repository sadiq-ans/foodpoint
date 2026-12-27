import { X } from "lucide-react";

function PopupModal({
    isOpen,
    onClose,
    product,
    icon,
    children,
}) {
    if (!isOpen) return null;

    return (
        <section className="s-app">
            <div className="s-popup-overlay">
                <div className="s-popup-box">

                    <div className="s-popup-header">
                        <div className="left">
                            <div className="s-icon">
                                {icon}
                            </div>

                            <div className="s-textbox">
                                <h1>{product ? "Edit Product" : "Add New Product"}</h1>
                                <p>{product ? "Edit the details to update this food item to your menu" : "Fill in the details to add new food item to your menu"}</p>
                            </div>
                        </div>

                        <button
                            className="s-close-icon"
                            onClick={onClose}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="s-popup-form">
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PopupModal;