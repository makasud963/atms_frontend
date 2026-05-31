export const getRoleMenus = () => {

    return JSON.parse(
        localStorage.getItem(
            "roleMenus"
        )
    ) || [];
};

const findMenuRecursive = (
    menus,
    menuUrl
) => {

    for (const menu of menus) {

        if (
            menu.menuUrl === menuUrl
        ) {
            return menu;
        }

        if (
            menu.children &&
            menu.children.length > 0
        ) {

            const found =
                findMenuRecursive(
                    menu.children,
                    menuUrl
                );

            if (found) {
                return found;
            }
        }
    }

    return null;
};

export const hasPermission = (
    menuUrl,
    permission
) => {

    const menus =
        getRoleMenus();

    const menu =
        findMenuRecursive(
            menus,
            menuUrl
        );

    return (
        menu?.[permission] === true
    );
};