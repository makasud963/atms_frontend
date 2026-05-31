import { getRoleMenus } from "./menuService";

export const getMenuPermission = async (menuUrl) => {
  try {
    const menus = await getRoleMenus();

    const findMenu = (items) => {
      for (const item of items) {

        if (item.menuUrl === menuUrl) {
          return item;
        }

        if (item.children?.length) {
          const found = findMenu(item.children);

          if (found) return found;
        }
      }

      return null;
    };

    return findMenu(menus);

  } catch (err) {
    console.error(err);
    return null;
  }
};