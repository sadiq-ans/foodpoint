
import { createContext, useContext, useEffect, useState } from "react";
import initialCategories from "../data/initialCategories";

const CategoryContext = createContext(null);
const STORAGE_KEY = "categories_data";

function readCategories() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return initialCategories;

        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : initialCategories;
    } catch (error) {
        console.error("Unable to read saved categories:", error);
        return initialCategories;
    }
}

export function CategoryProvider({ children }) {
    const [categories, setCategories] = useState(readCategories);
    const [storageError, setStorageError] = useState("");

    useEffect(() => {
        try {
            const serializedCategories = JSON.stringify(categories);
            localStorage.setItem(STORAGE_KEY, serializedCategories);

            setStorageError("");
        } catch (error) {
            console.error("Unable to save categories:", error);
            setStorageError(
                "Unable to save categories. Browser storage may be full or unavailable."
            );
        }
    }, [categories]);

    // add product
    const addCategory = (category) => {
        const newCategory = {
            ...category,
            id: Date.now(),
            date: new Date(),
            status: true
        }

        setCategories((current) => [newCategory, ...current]);
    }

    // delete product
    const deleteCategory = (id) => {
        setCategories((current) => current.filter((category) => category.id !== id));
    };

    return (
        <CategoryContext.Provider
            value={{
                categories,
                // addCategory,
                // updateProduct,
                // deleteCategory,
                storageError
            }}
        >
            {children}
        </CategoryContext.Provider>
    );
}

export function useCategories() {
    const context = useContext(CategoryContext);

    if (!context) {
        throw new Error("useCategories must be used inside CategoryProvider.");
    }

    return context;
}
