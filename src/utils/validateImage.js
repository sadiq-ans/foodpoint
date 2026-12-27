export const validateImage = (file) => {
    if (!file.type.startsWith("image/")) {
        return "Choose a valid image file.";
    }

    if (file.size > 2 * 1024 * 1024) {
        return "Image must be smaller than 2MB.";
    }

    return "";
};