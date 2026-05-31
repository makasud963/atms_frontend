import { API_BASE_URL } from "../config/api";

// ========================================
// TOKEN
// ========================================
const getToken = () => {
  return localStorage.getItem("token");
};

// ========================================
// HEADERS
// ========================================
const getHeaders = () => {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`
  };
};

// ========================================
// GET FLAT PERMISSIONS BY ROLE
// ========================================
export const getFlatPermissionsByRole =
  async (role) => {

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/menutrn/flat/${role}`,
        {
          method: "GET",
          headers: getHeaders()
        }
      );

      if (!response.ok) {

        const errorText =
          await response.text();

        throw new Error(
          errorText ||
          "Failed to load permissions"
        );
      }

      return await response.json();

    } catch (error) {

      console.error(
        "GET FLAT PERMISSIONS ERROR:",
        error
      );

      throw error;
    }
  };
// ========================================
// SAVE BULK MENU PERMISSIONS
// ========================================
export const saveBulkPermissions =
  async (payload) => {

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/menutrn/bulk`,
        {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {

        const errorText =
          await response.text();

        throw new Error(
          errorText ||
          "Failed to save permissions"
        );
      }

      return await response.text();

    } catch (error) {
      console.error(
        "SAVE BULK PERMISSIONS ERROR:",
        error
      );
      throw error;
    }
  };

// ========================================
// DELETE MENU TRANSACTION
// ========================================
export const deleteMenuTransaction =
  async (menuTrnId) => {

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/menutrn/${menuTrnId}`,
        {
          method: "DELETE",
          headers: getHeaders()
        }
      );

      if (!response.ok) {

        const errorText =
          await response.text();

        throw new Error(
          errorText ||
          "Failed to delete permission"
        );
      }

      return await response.text();

    } catch (error) {

      console.error(
        "DELETE MENU TRANSACTION ERROR:",
        error
      );

      throw error;
    }
  };