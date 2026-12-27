export function getProductStatus(stock) {
    const quantity = Number(stock);

    if (quantity === 0) return "Out of Stock";
    if (quantity <= 10) return "Low Stock";
    return "Active";
}