
//v3 code
import { API_BASE_URL } from "../config/api";

// ========================================
// TOKEN
// ========================================
const getToken = () => {
    return localStorage.getItem("token");
};

// ========================================
// COMMON HEADERS
// ========================================
const getHeaders = () => {
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
    };
};

// ========================================
// GET ROLE MENUS
// (FOR SIDEBAR / NAVIGATION)
// ========================================
export const getRoleMenus = async () => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/menutrn/role`,
            {
                method: "GET",
                headers: getHeaders()
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error(
                "GET ROLE MENUS BACKEND ERROR =>",
                errorText
            );

            throw new Error(
                errorText || "Failed to fetch role menus"
            );
        }

        return await response.json();

    } catch (error) {

        console.error(
            "GET ROLE MENUS ERROR:",
            error
        );

        throw error;
    }
};

// ========================================
// GET ALL MENUS
// (FOR MENU MANAGEMENT TABLE)
// ========================================
export const getAllMenus = async () => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/menu`,
            {
                method: "GET",
                headers: getHeaders()
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error(
                "GET ALL MENUS BACKEND ERROR =>",
                errorText
            );

            throw new Error(
                errorText || "Failed to load menus"
            );
        }

        return await response.json();

    } catch (error) {

        console.error(
            "GET ALL MENUS ERROR:",
            error
        );

        throw error;
    }
};

// ========================================
// CREATE MENU
// ========================================
export const createMenu = async (payload) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/menu/save`,
            {
                method: "POST",
                headers: getHeaders(),
                body: JSON.stringify(payload)
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error(
                "CREATE MENU BACKEND ERROR =>",
                errorText
            );

            throw new Error(
                errorText || "Failed to create menu"
            );
        }

        return await response.text();

    } catch (error) {

        console.error(
            "CREATE MENU ERROR:",
            error
        );

        throw error;
    }
};

// ========================================
// UPDATE MENU
// ========================================
export const updateMenu = async (
    id,
    payload
) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/menu/update/${id}`,
            {
                method: "PUT",
                headers: getHeaders(),
                body: JSON.stringify(payload)
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error(
                "UPDATE MENU BACKEND ERROR =>",
                errorText
            );

            throw new Error(
                errorText || "Failed to update menu"
            );
        }

        return await response.text();

    } catch (error) {

        console.error(
            "UPDATE MENU ERROR:",
            error
        );

        throw error;
    }
};

// ========================================
// DELETE MENU
// ========================================
export const deleteMenu = async (id) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/menu/delete/${id}`,
            {
                method: "DELETE",
                headers: getHeaders()
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            console.error(
                "DELETE MENU BACKEND ERROR =>",
                errorText
            );

            throw new Error(
                errorText || "Failed to delete menu"
            );
        }

        return await response.text();

    } catch (error) {

        console.error(
            "DELETE MENU ERROR:",
            error
        );

        throw error;
    }
};

