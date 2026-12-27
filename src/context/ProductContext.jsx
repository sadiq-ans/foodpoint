
import { createContext, useContext, useEffect, useState } from "react";
import initialProducts from "../data/initialProducts";
import { getProductStatus } from "../utils/getProductStatus";

const ProductContext = createContext(null);
const STORAGE_KEY = "products_data";

function readProducts() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return initialProducts;

        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : initialProducts;
    } catch (error) {
        console.error("Unable to read saved products:", error);
        return initialProducts;
    }
}

export function ProductProvider({ children }) {
    const [products, setProducts] = useState(readProducts);
    const [storageError, setStorageError] = useState("");

    useEffect(() => {
        try {
            const serializedProducts = JSON.stringify(products);
            localStorage.setItem(STORAGE_KEY, serializedProducts);

            setStorageError("");
        } catch (error) {
            console.error("Unable to save products:", error);
            setStorageError(
                "Unable to save products. Browser storage may be full or unavailable."
            );
        }
    }, [products]);

    // add product
    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Date.now(),
            date: new Date(),
            price: Number(product.price),
            stock: Number(product.stock),
            status: getProductStatus(product.stock)
        }

        setProducts((current) => [newProduct, ...current]);
    }

    // update product
    const updateProduct = (updatedProduct) => {
        setProducts((current) =>
            current.map((product) =>
                product.id === updatedProduct.id
                    ? {
                        ...updatedProduct,
                        price: Number(updatedProduct.price),
                        stock: Number(updatedProduct.stock),
                        status: getProductStatus(updatedProduct.stock)
                    }
                    : product
            )
        );
    };

    // delete product
    const deleteProduct = (id) => {
        setProducts((current) => current.filter((product) => product.id !== id));
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
                deleteProduct,
                storageError
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);

    if (!context) {
        throw new Error("useProducts must be used inside ProductProvider.");
    }

    return context;
}
