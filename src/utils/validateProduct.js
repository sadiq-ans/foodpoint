
export function validateProduct(product) {
    const errors = {};

    //   Name
    if (!product.name?.trim()) {
        errors.name = "Product name is required.";
    } else if (product.name.trim().length < 2) {
        errors.name = "Product name must contain at least 2 characters.";
    }

    // Price
    if (product.price === "" || !Number.isFinite(Number(product.price))) {
        errors.price = "Enter a valid price.";
    } else if (Number(product.price) < 0) {
        errors.price = "Price cannot be negative.";
    }

    // Stock
    if (product.stock === "" || !Number.isInteger(Number(product.stock))) {
        errors.stock = "Enter a whole number for stock.";
    } else if (Number(product.stock) < 0) {
        errors.stock = "Stock cannot be negative.";
    }
    // Category
    if (!product.category || !product.category.trim()) {
        errors.category = "Please select a category.";
    }

    return errors;
}