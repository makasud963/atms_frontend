import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  Save,
  RotateCcw,
  Shield,
  ChevronRight,
} from "lucide-react";

import {
  getAllMenus,
} from "../../services/menuService";

import {
  hasPermission
} from "../../utils/permissionHelper";

import {
  getFlatPermissionsByRole,
  saveBulkPermissions,
} from "../../services/menuTransactionService";

// ========================================
// ROLES
// ========================================
const ROLES = [
  "ADMIN",
  "MANAGER",
  "USER",
  "AUDITOR",
  "SUPPORT",
];

const MenuTransaction = () => {

  const [selectedRole, setSelectedRole] =
    useState("ADMIN");

  const [menus, setMenus] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);





// const renderRowsRecursive = (
//   menuList,
//   level = 0
// ) => {
//
//   return menuList.flatMap(
//     (menu) => {
//
//       const currentRow = (
//
//         <tr
//           key={menu.menuId}
//           className="border-b"
//           style={{
//             borderColor:
//               "var(--border)"
//           }}
//         >
//
//           {/* MENU NAME */}
//           <td className="px-6 py-4">
//
//             <div
//               className="flex items-center gap-2"
//               style={{
//                 marginLeft:
//                   `${level * 20}px`
//               }}
//             >
//
//               {level > 0 && (
//                 <ChevronRight
//                   size={16}
//                 />
//               )}
//
//               <span
//                 className={`font-medium ${
//                   level === 0
//                     ? "text-[15px]"
//                     : "text-[14px]"
//                 }`}
//               >
//                 {menu.menuName}
//               </span>
//
//             </div>
//           </td>
//
//           {/* ADD */}
//           <td className="text-center">
//
//             <input
//               type="checkbox"
//               checked={
//                 menu.canAdd
//               }
//               onChange={() =>
//                 togglePermission(
//                   menu.menuId,
//                   "canAdd"
//                 )
//               }
//               className="w-5 h-5"
//             />
//
//           </td>
//
//           {/* UPDATE */}
//           <td className="text-center">
//
//             <input
//               type="checkbox"
//               checked={
//                 menu.canUpdate
//               }
//               onChange={() =>
//                 togglePermission(
//                   menu.menuId,
//                   "canUpdate"
//                 )
//               }
//               className="w-5 h-5"
//             />
//
//           </td>
//
//           {/* DELETE */}
//           <td className="text-center">
//
//             <input
//               type="checkbox"
//               checked={
//                 menu.canDelete
//               }
//               onChange={() =>
//                 togglePermission(
//                   menu.menuId,
//                   "canDelete"
//                 )
//               }
//               className="w-5 h-5"
//             />
//
//           </td>
//
//           {/* DISPLAY */}
//           <td className="text-center">
//
//             <input
//               type="checkbox"
//               checked={
//                 menu.canDisplay
//               }
//               onChange={() =>
//                 togglePermission(
//                   menu.menuId,
//                   "canDisplay"
//                 )
//               }
//               className="w-5 h-5"
//             />
//
//           </td>
//
//           {/* ACTIVE */}
//           <td className="text-center">
//
//             <input
//               type="checkbox"
//               checked={
//                 menu.isActive
//               }
//               onChange={() =>
//                 togglePermission(
//                   menu.menuId,
//                   "isActive"
//                 )
//               }
//               className="w-5 h-5"
//             />
//
//           </td>
//
//         </tr>
//       );
//
//       const childrenRows =
//         menu.children &&
//         menu.children.length > 0
//           ? renderRowsRecursive(
//               menu.children,
//               level + 1
//             )
//           : [];
//
//       return [
//         currentRow,
//         ...childrenRows
//       ];
//     }
//   );
// };








const flattenMenus = (
  menuTree
) => {

  let result = [];

  const traverse = (
    items
  ) => {

    items.forEach(
      (item) => {

        result.push(item);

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

  traverse(menuTree);

  return result;
};








  // ========================================
  // LOAD MENUS + ROLE PERMISSIONS
  // ========================================
  const loadData = async () => {

    try {

      setLoading(true);

      // ALL MENUS
//       const allMenus =
//         await getAllMenus();

        const menuTree =
          await getAllMenus();

        const allMenus =
          flattenMenus(menuTree);

      // ROLE PERMISSIONS
      let rolePermissions = [];

      try {

        rolePermissions =
          await getFlatPermissionsByRole(
            selectedRole
          );

      } catch (err) {

        console.warn(
          "NO EXISTING PERMISSIONS"
        );
      }

      // MAP EXISTING PERMISSIONS
      const mappedMenus =
        allMenus.map((menu) => {

          const permission =
            rolePermissions.find(
              (p) =>
                p.menuId ===
                menu.menuId
            );

          return {

            ...menu,

            canAdd:
              permission?.canAdd ||
              false,

            canUpdate:
              permission?.canUpdate ||
              false,

            canDelete:
              permission?.canDelete ||
              false,

            canDisplay:
              permission?.canDisplay ||
              false,

            isActive:
              permission?.isActive ||
              false,
          };
        });

      setMenus(mappedMenus);

    } catch (error) {

      console.error(error);

      alert(
        "Failed to load permissions"
      );

    } finally {

      setLoading(false);
    }
  };

  // ========================================
  // INITIAL LOAD
  // ========================================
  useEffect(() => {

    loadData();

  }, [selectedRole]);

  // ========================================
  // TOGGLE PERMISSION
  // ========================================
  const togglePermission = (
    menuId,
    field
  ) => {

    setMenus((prev) =>
      prev.map((menu) => {

        if (
          menu.menuId === menuId
        ) {

          return {
            ...menu,

            [field]:
              !menu[field]
          };
        }

        return menu;
      })
    );
  };

  // ========================================
  // SAVE ALL
  // ========================================
  const handleSave = async () => {

    try {

      setSaving(true);

      const payload =
        menus.map((menu) => ({

          userRole:
            selectedRole,

          menuId:
            menu.menuId,

          canAdd:
            menu.canAdd,

          canUpdate:
            menu.canUpdate,

          canDelete:
            menu.canDelete,

          canDisplay:
            menu.canDisplay,

          isActive:
            menu.isActive,
        }));

      console.log(
        "SAVE PAYLOAD:",
        payload
      );

      const response =
        await saveBulkPermissions(
          payload
        );

      alert(response);

    } catch (error) {

      console.error(error);

      alert(
        "Failed to save permissions"
      );

    } finally {

      setSaving(false);
    }
  };

  // ========================================
  // RENDER MENU ROWS
  // ========================================
//   const renderRows = (
//     menuList,
//     level = 0
//   ) => {
//
//     return menuList.map((menu) => (
//
//       <tr
//         key={menu.menuId}
//         className="border-b"
//         style={{
//           borderColor:
//             "var(--border)"
//         }}
//       >
//
//         {/* MENU NAME */}
//         <td className="px-6 py-4">
//
//           <div
//             className="flex items-center gap-2"
//             style={{
//               marginLeft:
//                 `${level * 20}px`
//             }}
//           >
//
//             {level > 0 && (
//               <ChevronRight
//                 size={16}
//               />
//             )}
//
//             <span
//               className={`font-medium ${
//                 level === 0
//                   ? "text-[15px]"
//                   : "text-[14px]"
//               }`}
//             >
//               {menu.menuName}
//             </span>
//           </div>
//         </td>
//
//         {/* ADD */}
//         <td className="text-center">
//
//           <input
//             type="checkbox"
//             checked={
//               menu.canAdd
//             }
//             onChange={() =>
//               togglePermission(
//                 menu.menuId,
//                 "canAdd"
//               )
//             }
//             className="w-5 h-5"
//           />
//         </td>
//
//         {/* UPDATE */}
//         <td className="text-center">
//
//           <input
//             type="checkbox"
//             checked={
//               menu.canUpdate
//             }
//             onChange={() =>
//               togglePermission(
//                 menu.menuId,
//                 "canUpdate"
//               )
//             }
//             className="w-5 h-5"
//           />
//         </td>
//
//         {/* DELETE */}
//         <td className="text-center">
//
//           <input
//             type="checkbox"
//             checked={
//               menu.canDelete
//             }
//             onChange={() =>
//               togglePermission(
//                 menu.menuId,
//                 "canDelete"
//               )
//             }
//             className="w-5 h-5"
//           />
//         </td>
//
//         {/* DISPLAY */}
//         <td className="text-center">
//
//           <input
//             type="checkbox"
//             checked={
//               menu.canDisplay
//             }
//             onChange={() =>
//               togglePermission(
//                 menu.menuId,
//                 "canDisplay"
//               )
//             }
//             className="w-5 h-5"
//           />
//         </td>
//
//         {/* ACTIVE */}
//         <td className="text-center">
//
//           <input
//             type="checkbox"
//             checked={
//               menu.isActive
//             }
//             onChange={() =>
//               togglePermission(
//                 menu.menuId,
//                 "isActive"
//               )
//             }
//             className="w-5 h-5"
//           />
//         </td>
//       </tr>
//     ));
//   };

  return (

    <DashboardLayout>

      <div
        className="rounded-3xl p-6"
        style={{
          background:
            "var(--card)",

          border:
            "1px solid var(--border)"
        }}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-3xl font-bold">
              Assign Menu Permissions
            </h1>

            <p
              className="mt-2 text-sm"
              style={{
                color:
                  "var(--muted)"
              }}
            >
              Manage role wise
              menu permissions
            </p>
          </div>

          <div className="flex items-center gap-3">

            {/* REFRESH */}
            <button
              onClick={loadData}
              className="px-5 py-3 rounded-2xl flex items-center gap-2 border"
              style={{
                borderColor:
                  "var(--border)"
              }}
            >

              <RotateCcw
                size={18}
              />

              Refresh
            </button>

            {/* SAVE */}

            {hasPermission(
                "/menu_transaction",
                "canAdd"
            ) && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-3 rounded-2xl flex items-center gap-2 text-white"
              style={{
                background:
                  "var(--primary)"
              }}
            >

              <Save size={18} />

              {saving
                ? "Saving..."
                : "Save All"}
            </button>
            )}
          </div>
        </div>

        {/* ROLE SELECT */}
        <div className="mb-8">

          <label
            className="block mb-2 text-sm font-medium"
          >
            Select User Role
          </label>

          <select
            value={selectedRole}
            onChange={(e) =>
              setSelectedRole(
                e.target.value
              )
            }
            className="w-[260px] px-4 py-3 rounded-2xl border outline-none"
            style={{
              background:
                "var(--bg)",

              borderColor:
                "var(--border)"
            }}
          >

            {ROLES.map((role) => (

              <option
                key={role}
                value={role}
              >
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* TABLE */}
        <div
          className="overflow-auto rounded-2xl"
          style={{
            border:
              "1px solid var(--border)"
          }}
        >

          <table className="w-full">

            <thead
              style={{
                background:
                  "var(--bg)"
              }}
            >

              <tr>

                <th className="text-left px-6 py-4">
                  Menu Name
                </th>

                <th className="py-4">
                  Add
                </th>

                <th className="py-4">
                  Update
                </th>

                <th className="py-4">
                  Delete
                </th>

                <th className="py-4">
                  Display
                </th>

                <th className="py-4">
                  Active
                </th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-10"
                  >
                    Loading...
                  </td>
                </tr>

              ) : (

//                renderRowsRecursive(menus)


                   menus.map((menu) => (

                     <tr
                       key={menu.menuId}
                       className="border-b"
                       style={{
                         borderColor:
                           "var(--border)"
                       }}
                     >

                       <td className="px-6 py-3">
                         <span className="font-medium">
                           {menu.menuName}
                         </span>
                       </td>

                       <td className="text-center">
                         <input
                           type="checkbox"
                           checked={menu.canAdd}
                           onChange={() =>
                             togglePermission(
                               menu.menuId,
                               "canAdd"
                             )
                           }
                         />
                       </td>

                       <td className="text-center">
                         <input
                           type="checkbox"
                           checked={menu.canUpdate}
                           onChange={() =>
                             togglePermission(
                               menu.menuId,
                               "canUpdate"
                             )
                           }
                         />
                       </td>

                       <td className="text-center">
                         <input
                           type="checkbox"
                           checked={menu.canDelete}
                           onChange={() =>
                             togglePermission(
                               menu.menuId,
                               "canDelete"
                             )
                           }
                         />
                       </td>

                       <td className="text-center">
                         <input
                           type="checkbox"
                           checked={menu.canDisplay}
                           onChange={() =>
                             togglePermission(
                               menu.menuId,
                               "canDisplay"
                             )
                           }
                         />
                       </td>

                       <td className="text-center">
                         <input
                           type="checkbox"
                           checked={menu.isActive}
                           onChange={() =>
                             togglePermission(
                               menu.menuId,
                               "isActive"
                             )
                           }
                         />
                       </td>

                     </tr>
                   ))



              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MenuTransaction;