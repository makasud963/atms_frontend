
import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import WindowModal from "../../components/common/WindowModal";

import { logEvent } from "../../services/logService";

import { LOG_ACTIONS } from "../../utils/logConstants";

import {
    getAllMenus,
    createMenu,
    updateMenu,
    deleteMenu
} from "../../services/menuService";

import { getMenuPermission } from "../../services/permissionService";
import {
    hasPermission
} from "../../utils/permissionHelper";




import {
    Search,
    Plus,
    Pencil,
    Trash2,
    Link2,
    FolderTree,
    ShieldCheck
} from "lucide-react";

const MenuManagement = () => {

    const [menus, setMenus] =
        useState([]);

        const [permission, setPermission] =
            useState(null);



    const [filteredMenus, setFilteredMenus] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [showModal, setShowModal] =
        useState(false);

    const [mode, setMode] =
        useState("add");

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            menuId: null,
            menuName: "",
            menuUrl: "",
            icon: "",
            parentId: 0,
            isActive: true
        });





            useEffect(() => {

                const loadPermission =
                    async () => {

                        const data =
                            await getMenuPermission(
                                "/menus"
                            );

                        setPermission(data);
                    };

                loadPermission();

            }, []);

















    // =========================================
    // FLATTEN TREE
    // =========================================
    const flattenMenus = (
        data
    ) => {

        let result = [];

        const traverse = (
            items
        ) => {

            items.forEach(
                (item) => {

                    result.push(
                        item
                    );

                    if (
                        item.children &&
                        item.children.length > 0
                    ) {

                        traverse(
                            item.children
                        );
                    }
                }
            );
        };

        traverse(data);

        return result;
    };

    // =========================================
    // PAGE LOG
    // =========================================
    useEffect(() => {

        logEvent(
            LOG_ACTIONS.PAGE_VISIT,
            {
                page:
                    "Menu Management"
            }
        );

    }, []);

    // =========================================
    // LOAD MENUS
    // =========================================
    useEffect(() => {

        const loadMenus =
            async () => {

                try {

                    setLoading(
                        true
                    );

                    const response =
                        await getAllMenus();

                    const flatMenus =
                        flattenMenus(
                            response
                        );

                    setMenus(
                        flatMenus
                    );

                    setFilteredMenus(
                        flatMenus
                    );

                } catch (err) {

                    console.error(
                        err
                    );

                    alert(
                        "Failed to load menus"
                    );

                } finally {

                    setLoading(
                        false
                    );
                }
            };

        loadMenus();

    }, []);

    // =========================================
    // SEARCH
    // =========================================
    useEffect(() => {

        let data = [
            ...menus
        ];

        if (search) {

            data =
                data.filter(
                    (m) =>
                        m.menuName
                            ?.toLowerCase()
                            .includes(
                                search.toLowerCase()
                            ) ||

                        m.menuUrl
                            ?.toLowerCase()
                            .includes(
                                search.toLowerCase()
                            )
                );
        }

        setFilteredMenus(
            data
        );

    }, [search, menus]);

    // =========================================
    // SUBMIT
    // =========================================
    const handleSubmit =
        async () => {

            if (
                !form.menuName.trim() ||
                !form.menuUrl.trim()
            ) {

                alert(
                    "All fields are required"
                );

                return;
            }

            const payload = {
                menuName:
                    form.menuName,

                menuUrl:
                    form.menuUrl,

                icon:
                    form.icon ||
                    "menu.png",

                parentId:
                    Number(
                        form.parentId
                    ),

                isActive:
                    form.isActive
            };

            try {

                if (
                    mode ===
                    "edit"
                ) {

                    await updateMenu(
                        form.menuId,
                        payload
                    );

                    logEvent(
                        LOG_ACTIONS.EDIT_MENU,
                        payload
                    );

                    alert(
                        "Menu updated successfully"
                    );

                } else {

//                     await saveMenu(
//                         payload
//                     );


                    await createMenu(
                        payload
                    );

                    logEvent(
                        LOG_ACTIONS.ADD_MENU,
                        payload
                    );

                    alert(
                        "Menu created successfully"
                    );
                }

                setShowModal(
                    false
                );

                const response =
                    await getAllMenus();

                const flatMenus =
                    flattenMenus(
                        response
                    );

                setMenus(
                    flatMenus
                );

                setFilteredMenus(
                    flatMenus
                );

            } catch (err) {

                console.error(
                    err
                );

                alert(
                    "Operation failed"
                );
            }
        };

    // =========================================
    // DELETE
    // =========================================
    const handleDelete =
        async (menu) => {

            const confirmDelete =
                window.confirm(
                    "Delete this menu?"
                );

            if (
                !confirmDelete
            )
                return;

            try {

                await deleteMenu(
                    menu.menuId
                );

                logEvent(
                    LOG_ACTIONS.DELETE_MENU,
                    {
                        name:
                            menu.menuName
                    }
                );

                setMenus(
                    (
                        prev
                    ) =>
                        prev.filter(
                            (
                                m
                            ) =>
                                m.menuId !==
                                menu.menuId
                        )
                );

                alert(
                    "Menu deleted successfully"
                );

            } catch (err) {

                console.error(
                    err
                );

                alert(
                    "Delete failed"
                );
            }
        };

    // =========================================
    // STATUS STYLE
    // =========================================
    const getStatusStyle =
        (status) => {

            if (status) {

                return {
                    background:
                        "#DCFCE7",

                    color:
                        "#16A34A"
                };
            }

            return {
                background:
                    "#FEE2E2",

                color:
                    "#DC2626"
            };
        };

    return (

        <DashboardLayout>

            <div
                className="rounded-[32px] p-6 md:p-8"
                style={{
                    background:
                        "var(--card)",

                    border:
                        "1px solid var(--border)",

                    color:
                        "var(--text)"
                }}
            >

                {/* HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

                    <div>

                        <h1 className="text-3xl font-bold">
                            Menu Master
                        </h1>

{/*                         <p */}
{/*                             className="mt-2 text-sm" */}
{/*                             style={{ */}
{/*                                 color: */}
{/*                                     "var(--muted)" */}
{/*                             }} */}
{/*                         > */}
{/*                             Manage system menus, */}
{/*                             navigation structure & */}
{/*                             permissions. */}
{/*                         </p> */}

                    </div>

                    {hasPermission(
                        "/menus",
                        "canAdd"
                    ) && (
                    <button
                        onClick={() => {

                            setMode(
                                "add"
                            );

                            setForm({
                                menuId: null,
                                menuName: "",
                                menuUrl: "",
                                icon: "",
                                parentId: 0,
                                isActive: true
                            });

                            setShowModal(
                                true
                            );

                        }}

                        className="h-[54px] px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition-all"
                    >

                        <Plus size={18} />

                        Add Menu

                    </button>
                    )}
                </div>

                {/* SEARCH */}
                <div className="mb-8">

                    <div
                        className="h-[58px] rounded-2xl px-5 flex items-center gap-3"
                        style={{
                            background:
                                "var(--bg)",

                            border:
                                "1px solid var(--border)"
                        }}
                    >

                        <Search
                            size={20}
                            color="#9CA3AF"
                        />

                        <input
                            type="text"

                            placeholder="Search menu or URL..."

                            value={search}

                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }

                            className="w-full bg-transparent outline-none"

                            style={{
                                color:
                                    "var(--text)"
                            }}
                        />

                    </div>

                </div>

                {/* TABLE */}
{/*                 <div className="overflow-x-auto"> */}
                    <div
                        className="w-full overflow-hidden rounded-3xl"
                        style={{
                            border:
                                "1px solid var(--border)"
                        }}
                    >

                    <table className="w-full table-fixed">

                        <thead>

                            <tr
                                style={{
                                    borderBottom:
                                        "1px solid var(--border)"
                                }}
                            >

                                <th
                                    className="
                                        text-left
                                        py-5
                                        px-4
                                        text-sm
                                        font-semibold
                                        uppercase
                                        whitespace-nowrap
                                    "
                                >
                                    Menu
                                </th>

                                <th
                                    className="
                                        text-left
                                        py-5
                                        px-4
                                        text-sm
                                        font-semibold
                                        uppercase
                                        whitespace-nowrap
                                    "
                                >
                                    Parent Menu
                                </th>

                                <th
                                    className="
                                        text-left
                                        py-5
                                        px-4
                                        text-sm
                                        font-semibold
                                        uppercase
                                        whitespace-nowrap
                                    "
                                >
                                    URL
                                </th>

                                <th
                                    className="
                                        text-left
                                        py-5
                                        px-4
                                        text-sm
                                        font-semibold
                                        uppercase
                                        whitespace-nowrap
                                    "
                                >
                                    Status
                                </th>

                                <th
                                    className="
                                        text-left
                                        py-5
                                        px-4
                                        text-sm
                                        font-semibold
                                        uppercase
                                        whitespace-nowrap
                                    "
                                >
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="py-10 text-center"
                                    >
                                        Loading menus...
                                    </td>

                                </tr>

                            ) : filteredMenus.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="py-10 text-center"
                                    >
                                        No menus found
                                    </td>

                                </tr>

                            ) : (

                                filteredMenus.map(
                                    (
                                        menu
                                    ) => (

                                        <tr
                                            key={
                                                menu.menuId
                                            }

                                            className=" transition
                                                           hover:bg-blue-50
                                                           dark:hover:bg-white/5"

                                            style={{
                                                borderBottom:
                                                    "1px solid var(--border)"
                                            }}
                                        >

                                            {/* MENU */}
                                            <td
                                                className="
                                                    py-6
                                                    px-4
                                                    align-middle
                                                    break-words
                                                "
                                            >

                                                <div className="flex items-center gap-4 min-w-0">

                                                    <div
                                                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"

                                                        style={{
                                                            background:
                                                                "linear-gradient(135deg,#2563EB,#3B82F6)",

                                                            color:
                                                                "#fff"
                                                        }}
                                                    >
                                                        📁
                                                    </div>

                                                    <div>

                                                        <h4 className="font-semibold text-base">
                                                            {
                                                                menu.menuName
                                                            }
                                                        </h4>

                                                        <p
                                                            className="text-sm"

                                                            style={{
                                                                color:
                                                                    "var(--muted)"
                                                            }}
                                                        >
                                                            ID :
                                                            {" "}
                                                            {
                                                                menu.menuId
                                                            }
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            {/* PARENT */}
                                            <td
                                                className="
                                                    py-6
                                                    px-4
                                                    align-middle
                                                    break-words
                                                "
                                            >

                                                <div className="flex items-center gap-2">

                                                    <FolderTree
                                                        size={
                                                            16
                                                        }

                                                        color="#6B7280"
                                                    />

                                                    <span>
                                                        {
                                                            menu.mainMenu
                                                        }
                                                    </span>

                                                </div>

                                            </td>

                                            {/* URL */}
                                            <td
                                                className="
                                                    py-6
                                                    px-4
                                                    align-middle
                                                    break-words
                                                "
                                            >

                                                <div className="flex items-center gap-2">

                                                    <Link2
                                                        size={
                                                            16
                                                        }

                                                        color="#6B7280"
                                                    />

                                                    <span
                                                        style={{
                                                            color:
                                                                "var(--muted)"
                                                        }}
                                                    >
                                                        {
                                                            menu.menuUrl
                                                        }
                                                    </span>

                                                </div>

                                            </td>

                                            {/* STATUS */}
                                            <td
                                                className="
                                                    py-6
                                                    px-4
                                                    align-middle
                                                    break-words
                                                "
                                            >

                                                <span
                                                    className="px-4 py-2 rounded-xl text-sm font-semibold"

                                                    style={getStatusStyle(
                                                        menu.isActive
                                                    )}
                                                >
                                                    {
                                                        menu.isActive
                                                            ? "Active"
                                                            : "Inactive"
                                                    }
                                                </span>

                                            </td>

                                            {/* ACTIONS */}
                                            <td
                                                className="
                                                    py-6
                                                    px-4
                                                    align-middle
                                                    break-words
                                                "
                                            >

                                                <div className="flex items-center gap-4 min-w-0">

                                                    {/* EDIT */}
                                                    {hasPermission(
                                                        "/menus",
                                                        "canUpdate"
                                                    ) && (
                                                    <button
                                                        onClick={() => {

                                                            setMode(
                                                                "edit"
                                                            );

                                                            setForm({
                                                                menuId:
                                                                    menu.menuId,

                                                                menuName:
                                                                    menu.menuName,

                                                                menuUrl:
                                                                    menu.menuUrl,

                                                                icon:
                                                                    menu.icon,

                                                                parentId:
                                                                    menu.parentId,

                                                                isActive:
                                                                    menu.isActive
                                                            });

                                                            setShowModal(
                                                                true
                                                            );
                                                        }}

                                                        className="hover:scale-110 transition"
                                                    >

                                                        <Pencil
                                                            size={
                                                                18
                                                            }

                                                            color="#EAB308"
                                                        />

                                                    </button>
                                                    )}

                                                    {/* DELETE */}
                                                    {hasPermission(
                                                        "/menus",
                                                        "canDelete"
                                                    ) && (
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                menu
                                                            )
                                                        }

                                                        className="hover:scale-110 transition"
                                                    >

                                                        <Trash2
                                                            size={
                                                                18
                                                            }

                                                            color="#EF4444"
                                                        />

                                                    </button>
                                                    )}

                                                </div>

                                            </td>

                                        </tr>
                                    )
                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* MODAL */}
            <WindowModal
                isOpen={showModal}

                onClose={() =>
                    setShowModal(false)
                }

                title={
                    mode === "edit"
                        ? "Edit Menu"
                        : "Add Menu"
                }

                width="650px"
            >

                <div className="space-y-5">

                    {/* NAME */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                        >
                            Menu Name
                        </label>

                        <input
                            value={
                                form.menuName
                            }

                            onChange={(e) =>
                                setForm({
                                    ...form,

                                    menuName:
                                        e.target.value
                                })
                            }

                            className="w-full p-4 rounded-2xl outline-none"

                            style={{
                                background:
                                    "var(--bg)",

                                border:
                                    "1px solid var(--border)"
                            }}
                        />

                    </div>

                    {/* URL */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                        >
                            Menu URL
                        </label>

                        <input
                            value={
                                form.menuUrl
                            }

                            onChange={(e) =>
                                setForm({
                                    ...form,

                                    menuUrl:
                                        e.target.value
                                })
                            }

                            className="w-full p-4 rounded-2xl outline-none"

                            style={{
                                background:
                                    "var(--bg)",

                                border:
                                    "1px solid var(--border)"
                            }}
                        />

                    </div>

                    {/* PARENT */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                        >
                            Parent Menu
                        </label>

                        <select
                            value={
                                form.parentId
                            }

                            onChange={(e) =>
                                setForm({
                                    ...form,

                                    parentId:
                                        Number(
                                            e.target.value
                                        )
                                })
                            }

                            className="w-full p-4 rounded-2xl outline-none"

                            style={{
                                background:
                                    "var(--bg)",

                                border:
                                    "1px solid var(--border)"
                            }}
                        >

                            <option value={0}>
                                Root Menu
                            </option>

                            {menus.map(
                                (
                                    menu
                                ) => (

                                    <option
                                        key={
                                            menu.menuId
                                        }

                                        value={
                                            menu.menuId
                                        }
                                    >
                                        {
                                            menu.menuName
                                        }
                                    </option>
                                )
                            )}

                        </select>

                    </div>

                    {/* STATUS */}
                    <div
                        className="rounded-2xl p-4 flex items-center justify-between"

                        style={{
                            background:
                                "var(--bg)",

                            border:
                                "1px solid var(--border)"
                        }}
                    >

                        <div className="flex items-center gap-3">

                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center"

                                style={{
                                    background:
                                        "rgba(59,130,246,0.12)"
                                }}
                            >

                                <ShieldCheck
                                    size={20}
                                    color="#3B82F6"
                                />

                            </div>

                            <div>

                                <h4 className="font-semibold">
                                    Menu Status
                                </h4>

                                <p
                                    className="text-sm"

                                    style={{
                                        color:
                                            "var(--muted)"
                                    }}
                                >
                                    Enable or disable
                                    this menu
                                </p>

                            </div>

                        </div>

                        <input
                            type="checkbox"

                            checked={
                                form.isActive
                            }

                            onChange={(e) =>
                                setForm({
                                    ...form,

                                    isActive:
                                        e.target.checked
                                })
                            }

                            className="w-5 h-5"
                        />

                    </div>

                    {/* ACTIONS */}
                    <div className="flex justify-end gap-4 pt-2">

                        <button
                            onClick={() =>
                                setShowModal(false)
                            }

                            className="px-6 py-3 rounded-2xl font-medium"

                            style={{
                                border:
                                    "1px solid var(--border)"
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            onClick={
                                handleSubmit
                            }

                            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all"
                        >
                            {mode === "edit"
                                ? "Update Menu"
                                : "Add Menu"}
                        </button>

                    </div>

                </div>

            </WindowModal>

        </DashboardLayout>
    );
};

export default MenuManagement;



