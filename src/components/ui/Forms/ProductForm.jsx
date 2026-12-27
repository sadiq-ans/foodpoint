import { Upload, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { validateProduct } from "../../../utils/validateProduct"

const emptyForm = {
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    description: ""
};

function ProductForm({ onClose, setIsOpen, onSave, product }) {
    const [form, setForm] = useState(emptyForm);
    const [imageName, setImageName] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (product) {
            setForm({ ...emptyForm, ...product });
            setImageName(product.image ? "Current product image" : "");
        } else {
            setForm(emptyForm);
            setImageName("");
        }
        setErrors({});
    }, [product]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: "" }));
    }

    const handleImage = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setErrors((current) => ({ ...current, image: "Choose a valid image file." }));
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setErrors((current) => ({ ...current, image: "Image must be smaller than 2MB." }));
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setForm((current) => ({ ...current, image: reader.result }));
            setImageName(file.name);
            setErrors((current) => ({ ...current, image: "" }));
        };

        reader.onerror = () => {
            setErrors((current) => ({ ...current, image: "Unable to read this image." }));
        };

        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Category:", form.category);
        const validationErrors = validateProduct(form);

        setErrors(validationErrors);
        console.log("Errors:", validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        onSave({
            ...form,
            name: form.name.trim(),
            price: Number(form.price),
            stock: Number(form.stock)
        });

        setIsOpen(false);
    };

    return (
        <div>
            <form onSubmit={handleSubmit} noValidate>

                <div className="s-input-group">
                    <label htmlFor="name">Item Name <span>*</span></label>
                    <input type="text" id="name" name="name" placeholder="Enter item name" value={form.name} onChange={handleChange} />
                    {errors.name && (<span className="s-error-message">{errors.name}</span>)}
                </div>

                <div className="s-double-inputs">
                    <div className="s-input-group">
                        <label htmlFor="category">Category <span>*</span></label>
                        <select id="category" name="category" value={form.category} onChange={handleChange}>
                            <option value="">Select</option>
                            <option value="Bread & Bakery">Bread & Bakery</option>
                            <option value="Flour & Baking">Flour & Baking</option>
                            <option value="Fruits & Vegetables">Fruits & Vegetables</option>
                            <option value="Snacks & Pizzas">Snacks & Pizzas</option>
                            <option value="Beverages">Beverages</option>
                            <option value="Fresh Meat">Fresh Meat</option>
                            <option value="Dairy & Eggs">Dairy & Eggs</option>
                            <option value="Sauces & Marinades">Sauces & Marinades</option>
                            <option value="Drinks">Drinks</option>
                            <option value="Kitchen Appliances">Kitchen Appliances</option>
                        </select>
                        {errors.category && (<span className="s-error-message">{errors.category}</span>)}
                    </div>

                    <div className="s-input-group">
                        <label htmlFor="price">Price ($) <span>*</span></label>
                        <input type="number" id="price" name="price" min="0" step="0.01" placeholder="0.00" value={form.price} onChange={handleChange} />
                        {errors.price && (<span className="s-error-message">{errors.price}</span>)}
                    </div>
                </div>

                <div className="s-input-group">
                    <label htmlFor="stock">Stock Quantity</label>
                    <input type="number" id="stock" name="stock" min="0" step="1" placeholder="0" value={form.stock} onChange={handleChange} />
                    {errors.stock && (<span className="s-error-message">{errors.stock}</span>)}
                </div>

                <div className="s-input-group">
                    <label htmlFor="image-file">Product Image</label>
                    <div className="upload-area">
                        <span className="upload-area-icon"><Upload size={18} /></span>
                        <span>{imageName || "Choose an image (max 2MB)"}</span>
                        <input type="file" id="image-file" accept="image/*" onChange={handleImage} />
                    </div>
                    {errors.image && (<span className="s-error-message">{errors.image}</span>)}
                </div>

                <div className="s-input-group">
                    <label htmlFor="description">Description</label>
                    <textarea placeholder="Product description..." id="description" name="description" rows={3} value={form.description} onChange={handleChange} />
                </div>

                <div className="s-popup-footer">
                    <div className="s-btn-group">
                        <button type="button" onClick={onClose} className="s-btn s-dark-btn-outlined">
                            Cancel
                        </button>

                        <button type="submit" className="s-btn s-accent-btn">
                            <span>
                                <Plus size={25} strokeWidth={1.5} />
                            </span>
                            {product ? "Save Changes" : "Add Product"}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default ProductForm
