



// import { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// import {
//   LayoutDashboard,
//   Users,
//   MenuSquare,
//   Building2,
//   Cpu,
//   FileBarChart2,
//   Logs,
//   ChevronLeft,
//   ChevronRight,
//   Moon,
//   Sun,
//   LogOut,
// } from "lucide-react";

// import {
//   logout,
//   isAuthenticated,
//   getCurrentUser,
// } from "../services/authService";

// const DashboardLayout = ({ children }) => {
//   const [sidebar, setSidebar] = useState(true);
//   const [user, setUser] = useState(null);

//   const [theme, setTheme] = useState("light");

//   const navigate = useNavigate();
//   const location = useLocation();

//   // =========================
//   // AUTH
//   // =========================
//   useEffect(() => {
//     if (!isAuthenticated()) {
//       navigate("/login");
//     } else {
//       const currentUser = getCurrentUser();
//       setUser(currentUser);
//     }
//   }, [navigate]);

//   // =========================
//   // THEME LOAD
//   // =========================
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme");

//     if (savedTheme) {
//       setTheme(savedTheme);

//       document.documentElement.setAttribute(
//         "data-theme",
//         savedTheme
//       );
//     } else {
//       const prefersDark = window.matchMedia(
//         "(prefers-color-scheme: dark)"
//       ).matches;

//       const defaultTheme = prefersDark
//         ? "dark"
//         : "light";

//       setTheme(defaultTheme);

//       document.documentElement.setAttribute(
//         "data-theme",
//         defaultTheme
//       );
//     }
//   }, []);

//   // =========================
//   // TOGGLE THEME
//   // =========================
//   const toggleTheme = () => {
//     const newTheme =
//       theme === "light" ? "dark" : "light";

//     setTheme(newTheme);

//     document.documentElement.setAttribute(
//       "data-theme",
//       newTheme
//     );

//     localStorage.setItem("theme", newTheme);
//   };

//   // =========================
//   // LOGOUT
//   // =========================
//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   // =========================
//   // MENUS
//   // =========================
//   const menuItems = [
//     {
//       id: 1,
//       name: "Dashboard",
//       path: "/dashboard",
//       icon: LayoutDashboard,
//     },

//     ...(user?.role === "admin"
//       ? [
//         {
//           id: 2,
//           name: "Users",
//           path: "/users",
//           icon: Users,
//         },
//       ]
//       : []),

//     ...(user?.role === "admin"
//       ? [
//         {
//           id: 3,
//           name: "Menus",
//           path: "/menus",
//           icon: MenuSquare,
//         },
//       ]
//       : []),

//     ...(user?.role === "admin"
//       ? [
//         {
//           id: 4,
//           name: "Firms",
//           path: "/firms",
//           icon: Building2,
//         },
//       ]
//       : []),

//     {
//       id: 5,
//       name: "Devices",
//       path: "/devices",
//       icon: Cpu,
//     },

//     {
//       id: 6,
//       name: "Reports",
//       path: "/reports",
//       icon: FileBarChart2,
//     },

//     ...(user?.role === "admin"
//       ? [
//         {
//           id: 7,
//           name: "Logs",
//           path: "/logs",
//           icon: Logs,
//         },
//       ]
//       : []),
//   ];

//   return (
//     <div
//       className="flex min-h-screen"
//       style={{
//         background: "var(--bg)",
//         color: "var(--text)",
//       }}
//     >

//       {/* SIDEBAR */}
//       <div
//         className={`
//           h-screen
//           transition-all
//           duration-300
//           flex
//           flex-col
//           ${sidebar ? "w-[260px]" : "w-[88px]"}
//         `}
//         style={{
//           background: "var(--card)",
//           borderRight: "1px solid var(--border)",
//         }}
//       >

//         {/* LOGO */}
//         <div
//           className="h-[80px] flex items-center justify-between px-5"
//           style={{
//             borderBottom: "1px solid var(--border)",
//           }}
//         >

//           {/* BRAND */}
//           <div className="flex items-center gap-3">

//             <div
//               className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
//               style={{
//                 background: "var(--primary)",
//               }}
//             >
//               A
//             </div>

//             {sidebar && (
//               <div>
//                 <h2
//                   className="text-[22px] font-bold leading-none"
//                   style={{
//                     color: "var(--text)",
//                   }}
//                 >
//                   ATMS
//                 </h2>

//                 <p
//                   className="text-xs mt-1"
//                   style={{
//                     color: "var(--muted)",
//                   }}
//                 >
//                   Traffic System
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* TOGGLE */}
//           <button
//             onClick={() => setSidebar(!sidebar)}
//             className="!bg-transparent"
//           >
//             {sidebar ? (
//               <ChevronLeft size={20} />
//             ) : (
//               <ChevronRight size={20} />
//             )}
//           </button>
//         </div>

//         {/* MENU */}
//         <div className="flex-1 overflow-y-auto px-3 py-5">

//           <p
//             className={`text-xs font-semibold mb-4 px-3 tracking-wide uppercase ${!sidebar && "hidden"
//               }`}
//             style={{
//               color: "var(--muted)",
//             }}
//           >
//             Main Menu
//           </p>

//           <ul className="space-y-2">

//             {menuItems.map((item) => {
//               const Icon = item.icon;

//               const isActive =
//                 location.pathname === item.path;

//               return (
//                 <li key={item.id}>

//                   <button
//                     onClick={() => navigate(item.path)}
//                     className={`
//                       w-full
//                       flex
//                       items-center
//                       gap-3
//                       px-4
//                       py-3
//                       rounded-2xl
//                       transition-all
//                       duration-200
//                     `}
//                     style={{
//                       background: isActive
//                         ? "rgba(59,130,246,0.12)"
//                         : "transparent",

//                       color: isActive
//                         ? "var(--primary)"
//                         : "var(--text)",

//                       fontWeight: isActive
//                         ? "600"
//                         : "500",
//                     }}
//                   >

//                     <Icon size={21} />

//                     {sidebar && (
//                       <span className="text-[15px]">
//                         {item.name}
//                       </span>
//                     )}
//                   </button>
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         {/* BOTTOM */}
//         <div
//           className="p-4"
//           style={{
//             borderTop: "1px solid var(--border)",
//           }}
//         >

//           {/* THEME */}
//           <button
//             onClick={toggleTheme}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition"
//             style={{
//               background: "transparent",
//               color: "var(--text)",
//             }}
//           >

//             {theme === "light" ? (
//               <Moon size={20} />
//             ) : (
//               <Sun size={20} />
//             )}

//             {sidebar && (
//               <span className="text-sm font-medium">
//                 {theme === "light"
//                   ? "Dark Mode"
//                   : "Light Mode"}
//               </span>
//             )}
//           </button>

//           {/* USER */}
//           <div
//             className="flex items-center gap-3 px-4 py-4 mt-2 rounded-2xl"
//             style={{
//               background: "var(--bg)",
//             }}
//           >

//             <div
//               className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
//               style={{
//                 background: "var(--primary)",
//               }}
//             >
//               {user?.name?.charAt(0) || "U"}
//             </div>

//             {sidebar && (
//               <div className="flex-1 overflow-hidden">
//                 <p className="text-sm font-semibold truncate">
//                   {user?.name || "User"}
//                 </p>

//                 <p
//                   className="text-xs capitalize"
//                   style={{
//                     color: "var(--muted)",
//                   }}
//                 >
//                   {user?.role || "operator"}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* LOGOUT */}
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl mt-3 transition"
//             style={{
//               background: "#ef4444",
//               color: "#fff",
//             }}
//           >

//             <LogOut size={20} />

//             {sidebar && (
//               <span className="font-medium">
//                 Logout
//               </span>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="flex-1 flex flex-col">

//         {/* TOPBAR */}
//         <div
//           className="h-[70px] px-6 flex items-center justify-between"
//           style={{
//             background: "var(--card)",
//             borderBottom: "1px solid var(--border)",
//           }}
//         >

//           <div>
//             <h2 className="text-lg font-semibold">
//               ATMS System
//             </h2>

//             <p
//               className="text-sm"
//               style={{
//                 color: "var(--muted)",
//               }}
//             >
//               Traffic Management Dashboard
//             </p>
//           </div>

//           <div
//             className="text-sm"
//             style={{
//               color: "var(--muted)",
//             }}
//           >
//             Welcome, {user?.name || "User"}
//           </div>
//         </div>

//         {/* PAGE CONTENT */}
//         <div
//           className="flex-1 p-5"
//           style={{
//             background: "var(--bg)",
//             color: "var(--text)",
//           }}
//         >
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;



// v2 code

// import { useState, useEffect } from "react";
//
// import {
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
//
// import {
//   LayoutDashboard,
//   Users,
//   MenuSquare,
//   Building2,
//   Cpu,
//   FileBarChart2,
//   Logs,
//   ChevronLeft,
//   ChevronRight,
//   ChevronDown,
//   Moon,
//   Sun,
//   LogOut,
// } from "lucide-react";
//
// import {
//   logout,
//   isAuthenticated,
//   getCurrentUser,
// } from "../services/authService";
//
// import {
//   getRoleMenus,
// } from "../services/menuService";
//
// // =========================================
// // ICON MAP
// // =========================================
// // const iconMap = {
// //   dashboard: LayoutDashboard,
// //   group: Users,
// //   menusquare: MenuSquare,
// //   building: Building2,
// //   cpu: Cpu,
// //   reports: FileBarChart2,
// //   logs: Logs,
// // };
//
// const iconMap = {
//   dashboard: LayoutDashboard,
//   group: Users,
//   users: Users,
//   menu: MenuSquare,
//   menusquare: MenuSquare,
//   building: Building2,
//   cpu: Cpu,
//   reports: FileBarChart2,
//   logs: Logs,
// };
//
// const DashboardLayout = ({
//   children,
// }) => {
//
//   const [sidebar, setSidebar] =
//     useState(true);
//
//   const [user, setUser] =
//     useState(null);
//
//   const [theme, setTheme] =
//     useState("light");
//
//   const [menus, setMenus] =
//     useState([]);
//
//   const [loadingMenus, setLoadingMenus] =
//     useState(false);
//
//   const [openMenus, setOpenMenus] =
//     useState({});
//
//   const navigate = useNavigate();
//
//   const location = useLocation();
//
//   // =========================================
//   // AUTH
//   // =========================================
//   useEffect(() => {
//
//     if (!isAuthenticated()) {
//
//       navigate("/login");
//
//     } else {
//
//       const currentUser =
//         getCurrentUser();
//
//       setUser(currentUser);
//     }
//
//   }, [navigate]);
//
//   // =========================================
//   // THEME LOAD
//   // =========================================
//   useEffect(() => {
//
//     const savedTheme =
//       localStorage.getItem("theme");
//
//     if (savedTheme) {
//
//       setTheme(savedTheme);
//
//       document.documentElement.setAttribute(
//         "data-theme",
//         savedTheme
//       );
//
//     } else {
//
//       const prefersDark =
//         window.matchMedia(
//           "(prefers-color-scheme: dark)"
//         ).matches;
//
//       const defaultTheme =
//         prefersDark
//           ? "dark"
//           : "light";
//
//       setTheme(defaultTheme);
//
//       document.documentElement.setAttribute(
//         "data-theme",
//         defaultTheme
//       );
//     }
//
//   }, []);
//
//   // =========================================
//   // LOAD MENUS FROM API
//   // =========================================
//   useEffect(() => {
//
//     const loadMenus = async () => {
//
//       try {
//
//         setLoadingMenus(true);
//
//         const response =
//           await getRoleMenus();
//
//         console.log(
//           "ROLE MENUS API :",
//           response
//         );
//
//         // ONLY DISPLAYABLE + ACTIVE
//         const filteredMenus =
//           response.filter(
//             (menu) =>
//               menu.canDisplay &&
//               menu.isActive
//           );
//
//         setMenus(filteredMenus);
//
//       } catch (err) {
//
//         console.error(
//           "LOAD MENUS ERROR :",
//           err
//         );
//
//       } finally {
//
//         setLoadingMenus(false);
//       }
//     };
//
//     loadMenus();
//
//   }, []);
//
//   // =========================================
//   // TOGGLE THEME
//   // =========================================
//   const toggleTheme = () => {
//
//     const newTheme =
//       theme === "light"
//         ? "dark"
//         : "light";
//
//     setTheme(newTheme);
//
//     document.documentElement.setAttribute(
//       "data-theme",
//       newTheme
//     );
//
//     localStorage.setItem(
//       "theme",
//       newTheme
//     );
//   };
//
//   // =========================================
//   // LOGOUT
//   // =========================================
//   const handleLogout = () => {
//
//     logout();
//
//     navigate("/login");
//   };
//
//   // =========================================
//   // TOGGLE SUBMENU
//   // =========================================
//   const toggleMenu = (menuId) => {
//
//     setOpenMenus((prev) => ({
//       ...prev,
//
//       [menuId]:
//         !prev[menuId],
//     }));
//   };
//
//   // =========================================
//   // RENDER MENU ITEM
//   // =========================================
//   const renderMenuItem = (
//     menu,
//     level = 0
//   ) => {
//
//     const hasChildren =
//       menu.children &&
//       menu.children.length > 0;
//
//     const isOpen =
//       openMenus[menu.menuId];
//
//     const isActive =
//       location.pathname ===
//       menu.menuUrl;
//
//     const iconKey =
//       menu.icon
//         ?.toLowerCase()
//         ?.replace(/\s+/g, "");
//
//     const Icon =
//       iconMap[iconKey] ||
//       LayoutDashboard;
//
//     return (
//
//       <div
//         key={menu.menuId}
//         className="mb-2"
//       >
//
//         {/* MENU BUTTON */}
//         <button
//           onClick={() => {
//
//             if (hasChildren) {
//
//               toggleMenu(
//                 menu.menuId
//               );
//
//             } else {
//
//               navigate(
//                 menu.menuUrl
//               );
//             }
//           }}
//           className="w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200"
//           style={{
//             marginLeft:
//               `${level * 10}px`,
//
//             background:
//               isActive
//                 ? "rgba(59,130,246,0.12)"
//                 : "transparent",
//
//             color:
//               isActive
//                 ? "var(--primary)"
//                 : "var(--text)",
//
//             fontWeight:
//               isActive
//                 ? "600"
//                 : "500",
//           }}
//         >
//
//           {/* LEFT */}
//           <div className="flex items-center gap-3">
//
//             <Icon size={20} />
//
//             {sidebar && (
//               <span className="text-[15px]">
//                 {menu.menuName}
//               </span>
//             )}
//           </div>
//
//           {/* RIGHT */}
//           {hasChildren &&
//             sidebar && (
//
//               <ChevronDown
//                 size={18}
//                 className={`transition-transform duration-200 ${isOpen
//                   ? "rotate-180"
//                   : ""
//                   }`}
//               />
//             )}
//         </button>
//
//         {/* CHILDREN */}
//         {hasChildren &&
//           isOpen &&
//           sidebar && (
//
//             <div className="mt-2">
//
//               {menu.children
//                 .filter(
//                   (child) =>
//                     child.canDisplay &&
//                     child.isActive
//                 )
//                 .map((child) =>
//                   renderMenuItem(
//                     child,
//                     level + 1
//                   )
//                 )}
//
//             </div>
//           )}
//       </div>
//     );
//   };
//
//   return (
//
//     <div
//       className="flex min-h-screen"
//       style={{
//         background:
//           "var(--bg)",
//
//         color:
//           "var(--text)",
//       }}
//     >
//
//       {/* SIDEBAR */}
//       <div
//         className={`
//           h-screen
//           transition-all
//           duration-300
//           flex
//           flex-col
//           ${sidebar
//             ? "w-[260px]"
//             : "w-[88px]"
//           }
//         `}
//         style={{
//           background:
//             "var(--card)",
//
//           borderRight:
//             "1px solid var(--border)",
//         }}
//       >
//
//         {/* LOGO */}
//         <div
//           className="h-[80px] flex items-center justify-between px-5"
//           style={{
//             borderBottom:
//               "1px solid var(--border)",
//           }}
//         >
//
//           <div className="flex items-center gap-3">
//
//             <div
//               className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
//               style={{
//                 background:
//                   "var(--primary)",
//               }}
//             >
//               A
//             </div>
//
//             {sidebar && (
//
//               <div>
//
//                 <h2 className="text-[22px] font-bold leading-none">
//                   ATMS
//                 </h2>
//
//                 <p
//                   className="text-xs mt-1"
//                   style={{
//                     color:
//                       "var(--muted)",
//                   }}
//                 >
//                   Traffic System
//                 </p>
//
//               </div>
//             )}
//           </div>
//
//           {/* TOGGLE */}
//           <button
//             onClick={() =>
//               setSidebar(!sidebar)
//             }
//             className="!bg-transparent"
//           >
//
//             {sidebar ? (
//
//               <ChevronLeft size={20} />
//
//             ) : (
//
//               <ChevronRight size={20} />
//             )}
//           </button>
//         </div>
//
//         {/* MENUS */}
//         <div className="flex-1 overflow-y-auto px-3 py-5">
//
//           <p
//             className={`text-xs font-semibold mb-4 px-3 tracking-wide uppercase ${!sidebar &&
//               "hidden"
//               }`}
//             style={{
//               color:
//                 "var(--muted)",
//             }}
//           >
//             Main Menu
//           </p>
//
//           {loadingMenus ? (
//
//             <div
//               className="px-4 py-2 text-sm"
//               style={{
//                 color:
//                   "var(--muted)",
//               }}
//             >
//               Loading menus...
//             </div>
//
//           ) : (
//
//             menus.map((menu) =>
//               renderMenuItem(menu)
//             )
//           )}
//         </div>
//
//         {/* BOTTOM */}
//         <div
//           className="p-4"
//           style={{
//             borderTop:
//               "1px solid var(--border)",
//           }}
//         >
//
//           {/* THEME */}
//           <button
//             onClick={toggleTheme}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition"
//             style={{
//               background:
//                 "transparent",
//
//               color:
//                 "var(--text)",
//             }}
//           >
//
//             {theme === "light" ? (
//
//               <Moon size={20} />
//
//             ) : (
//
//               <Sun size={20} />
//             )}
//
//             {sidebar && (
//
//               <span className="text-sm font-medium">
//
//                 {theme === "light"
//                   ? "Dark Mode"
//                   : "Light Mode"}
//
//               </span>
//             )}
//           </button>
//
//           {/* USER */}
//           <div
//             className="flex items-center gap-3 px-4 py-4 mt-2 rounded-2xl"
//             style={{
//               background:
//                 "var(--bg)",
//             }}
//           >
//
//             <div
//               className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
//               style={{
//                 background:
//                   "var(--primary)",
//               }}
//             >
//               {user?.name?.charAt(0) ||
//                 "U"}
//             </div>
//
//             {sidebar && (
//
//               <div className="flex-1 overflow-hidden">
//
//                 <p className="text-sm font-semibold truncate">
//                   {user?.name || "User"}
//                 </p>
//
//                 <p
//                   className="text-xs capitalize"
//                   style={{
//                     color:
//                       "var(--muted)",
//                   }}
//                 >
//                   {user?.role ||
//                     "operator"}
//                 </p>
//
//               </div>
//             )}
//           </div>
//
//           {/* LOGOUT */}
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl mt-3 transition"
//             style={{
//               background:
//                 "#ef4444",
//
//               color: "#fff",
//             }}
//           >
//
//             <LogOut size={20} />
//
//             {sidebar && (
//
//               <span className="font-medium">
//                 Logout
//               </span>
//             )}
//           </button>
//         </div>
//       </div>
//
//       {/* MAIN CONTENT */}
//       <div className="flex-1 flex flex-col">
//
//         {/* TOPBAR */}
//         <div
//           className="h-[70px] px-6 flex items-center justify-between"
//           style={{
//             background:
//               "var(--card)",
//
//             borderBottom:
//               "1px solid var(--border)",
//           }}
//         >
//
//           <div>
//
//             <h2 className="text-lg font-semibold">
//               ATMS System
//             </h2>
//
//             <p
//               className="text-sm"
//               style={{
//                 color:
//                   "var(--muted)",
//               }}
//             >
//               Traffic Management Dashboard
//             </p>
//
//           </div>
//
//           <div
//             className="text-sm"
//             style={{
//               color:
//                 "var(--muted)",
//             }}
//           >
//             Welcome,{" "}
//             {user?.name || "User"}
//           </div>
//         </div>
//
//         {/* PAGE CONTENT */}
//         <div
//           className="flex-1 p-5"
//           style={{
//             background:
//               "var(--bg)",
//
//             color:
//               "var(--text)",
//           }}
//         >
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };
//
// export default DashboardLayout;




// v3 code
// import { useState, useEffect } from "react";
//
// import {
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
//
// import {
//   LayoutDashboard,
//   Users,
//   MenuSquare,
//   Building2,
//   Cpu,
//   FileBarChart2,
//   Logs,
//   ChevronLeft,
//   ChevronRight,
//   ChevronDown,
//   Moon,
//   Sun,
//   LogOut,
// } from "lucide-react";
//
// import {
//   logout,
//   isAuthenticated,
//   getCurrentUser,
// } from "../services/authService";
//
// import {
//   getRoleMenus,
// } from "../services/menuService";
//
// // =========================================
// // ICON MAP
// // =========================================
// const iconMap = {
//   dashboard: LayoutDashboard,
//   group: Users,
//   user: Users,
//   users: Users,
//   menu: MenuSquare,
//   menusquare: MenuSquare,
//   building: Building2,
//   firmes: Building2,
//   cpu: Cpu,
//   reports: FileBarChart2,
//   logs: Logs,
// };
//
// const DashboardLayout = ({
//   children,
// }) => {
//
//   const [sidebar, setSidebar] =
//     useState(true);
//
//   const [user, setUser] =
//     useState(null);
//
//   const [theme, setTheme] =
//     useState("light");
//
//   const [menus, setMenus] =
//     useState([]);
//
//   const [loadingMenus, setLoadingMenus] =
//     useState(false);
//
//   const [openMenus, setOpenMenus] =
//     useState({});
//
//   const navigate = useNavigate();
//
//   const location = useLocation();
//
//   // =========================================
//   // AUTH
//   // =========================================
//   useEffect(() => {
//
//     if (!isAuthenticated()) {
//
//       navigate("/login");
//
//     } else {
//
//       const currentUser =
//         getCurrentUser();
//
//       setUser(currentUser);
//     }
//
//   }, [navigate]);
//
//   // =========================================
//   // THEME LOAD
//   // =========================================
//   useEffect(() => {
//
//     const savedTheme =
//       localStorage.getItem("theme");
//
//     if (savedTheme) {
//
//       setTheme(savedTheme);
//
//       document.documentElement.setAttribute(
//         "data-theme",
//         savedTheme
//       );
//
//     } else {
//
//       const prefersDark =
//         window.matchMedia(
//           "(prefers-color-scheme: dark)"
//         ).matches;
//
//       const defaultTheme =
//         prefersDark
//           ? "dark"
//           : "light";
//
//       setTheme(defaultTheme);
//
//       document.documentElement.setAttribute(
//         "data-theme",
//         defaultTheme
//       );
//     }
//
//   }, []);
//
//   // =========================================
//   // LOAD MENUS
//   // =========================================
//   useEffect(() => {
//
//     const loadMenus = async () => {
//
//       try {
//
//         setLoadingMenus(true);
//
//         const response =
//           await getRoleMenus();
//
//         console.log(
//           "ROLE MENUS API :",
//           response
//         );
//
//         // ONLY ACTIVE MENUS
//         const filteredMenus =
//           response.filter(
//             (menu) =>
//               menu.isActive
//           );
//
//         setMenus(filteredMenus);
//
//         // AUTO OPEN MENUS
//         const openState = {};
//
//         const setParentsOpen = (
//           menuList
//         ) => {
//
//           menuList.forEach(
//             (menu) => {
//
//               if (
//                 menu.children &&
//                 menu.children.length > 0
//               ) {
//
//                 openState[
//                   menu.menuId
//                 ] = true;
//
//                 setParentsOpen(
//                   menu.children
//                 );
//               }
//             }
//           );
//         };
//
//         setParentsOpen(
//           filteredMenus
//         );
//
//         setOpenMenus(
//           openState
//         );
//
//       } catch (err) {
//
//         console.error(
//           "LOAD MENUS ERROR :",
//           err
//         );
//
//       } finally {
//
//         setLoadingMenus(false);
//       }
//     };
//
//     loadMenus();
//
//   }, []);
//
//   // =========================================
//   // TOGGLE THEME
//   // =========================================
//   const toggleTheme = () => {
//
//     const newTheme =
//       theme === "light"
//         ? "dark"
//         : "light";
//
//     setTheme(newTheme);
//
//     document.documentElement.setAttribute(
//       "data-theme",
//       newTheme
//     );
//
//     localStorage.setItem(
//       "theme",
//       newTheme
//     );
//   };
//
//   // =========================================
//   // LOGOUT
//   // =========================================
//   const handleLogout = () => {
//
//     logout();
//
//     navigate("/login");
//   };
//
//   // =========================================
//   // TOGGLE SUBMENU
//   // =========================================
//   const toggleMenu = (
//     menuId
//   ) => {
//
//     setOpenMenus((prev) => ({
//       ...prev,
//
//       [menuId]:
//         !prev[menuId],
//     }));
//   };
//
//   // =========================================
//   // RENDER MENU ITEM
//   // =========================================
//   const renderMenuItem = (
//     menu,
//     level = 0
//   ) => {
//
//     const hasChildren =
//       menu.children &&
//       menu.children.length > 0;
//
//     const isOpen =
//       openMenus[menu.menuId];
//
//     const isActive =
//       location.pathname ===
//       menu.menuUrl;
//
//     const iconKey =
//       menu.icon
//         ?.toLowerCase()
//         ?.replace(/\s+/g, "");
//
//     const Icon =
//       iconMap[iconKey] ||
//       LayoutDashboard;
//
//     return (
//
//       <div
//         key={menu.menuId}
//         className="mb-2"
//       >
//
//         {/* MENU BUTTON */}
//         <button
//           onClick={() => {
//
//             if (hasChildren) {
//
//               toggleMenu(
//                 menu.menuId
//               );
//
//             } else {
//
//               navigate(
//                 menu.menuUrl
//               );
//             }
//           }}
//           className="w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200"
//           style={{
//             marginLeft:
//               `${level * 12}px`,
//
//             background:
//               isActive
//                 ? "rgba(59,130,246,0.12)"
//                 : "transparent",
//
//             color:
//               isActive
//                 ? "var(--primary)"
//                 : "var(--text)",
//
//             fontWeight:
//               isActive
//                 ? "600"
//                 : "500",
//           }}
//         >
//
//           {/* LEFT */}
//           <div className="flex items-center gap-3">
//
//             <Icon size={20} />
//
//             {sidebar && (
//
//               <span className="text-[15px]">
//                 {menu.menuName}
//               </span>
//             )}
//           </div>
//
//           {/* RIGHT */}
//           {hasChildren &&
//             sidebar && (
//
//               <ChevronDown
//                 size={18}
//                 className={`transition-transform duration-200 ${
//                   isOpen
//                     ? "rotate-180"
//                     : ""
//                 }`}
//               />
//             )}
//         </button>
//
//         {/* CHILDREN */}
//         {hasChildren &&
//           isOpen &&
//           sidebar && (
//
//             <div className="mt-2">
//
//               {menu.children
//                 .filter(
//                   (child) =>
//                     child.isActive
//                 )
//                 .map((child) =>
//                   renderMenuItem(
//                     child,
//                     level + 1
//                   )
//                 )}
//
//             </div>
//           )}
//       </div>
//     );
//   };
//
//   return (
//
//     <div
//       className="flex min-h-screen"
//       style={{
//         background:
//           "var(--bg)",
//
//         color:
//           "var(--text)",
//       }}
//     >
//
//       {/* SIDEBAR */}
//       <div
//         className={`
//           h-screen
//           transition-all
//           duration-300
//           flex
//           flex-col
//           ${
//             sidebar
//               ? "w-[260px]"
//               : "w-[88px]"
//           }
//         `}
//         style={{
//           background:
//             "var(--card)",
//
//           borderRight:
//             "1px solid var(--border)",
//         }}
//       >
//
//         {/* LOGO */}
//         <div
//           className="h-[80px] flex items-center justify-between px-5"
//           style={{
//             borderBottom:
//               "1px solid var(--border)",
//           }}
//         >
//
//           <div className="flex items-center gap-3">
//
//             <div
//               className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
//               style={{
//                 background:
//                   "var(--primary)",
//               }}
//             >
//               A
//             </div>
//
//             {sidebar && (
//
//               <div>
//
//                 <h2 className="text-[22px] font-bold leading-none">
//                   ATMS
//                 </h2>
//
//                 <p
//                   className="text-xs mt-1"
//                   style={{
//                     color:
//                       "var(--muted)",
//                   }}
//                 >
//                   Traffic System
//                 </p>
//
//               </div>
//             )}
//           </div>
//
//           {/* TOGGLE */}
//           <button
//             onClick={() =>
//               setSidebar(!sidebar)
//             }
//             className="!bg-transparent"
//           >
//
//             {sidebar ? (
//
//               <ChevronLeft size={20} />
//
//             ) : (
//
//               <ChevronRight size={20} />
//             )}
//           </button>
//         </div>
//
//         {/* MENUS */}
//         <div className="flex-1 overflow-y-auto px-3 py-5">
//
//           <p
//             className={`text-xs font-semibold mb-4 px-3 tracking-wide uppercase ${
//               !sidebar &&
//               "hidden"
//             }`}
//             style={{
//               color:
//                 "var(--muted)",
//             }}
//           >
//             Main Menu
//           </p>
//
//           {loadingMenus ? (
//
//             <div
//               className="px-4 py-2 text-sm"
//               style={{
//                 color:
//                   "var(--muted)",
//               }}
//             >
//               Loading menus...
//             </div>
//
//           ) : (
//
//             menus.map((menu) =>
//               renderMenuItem(menu)
//             )
//           )}
//         </div>
//
//         {/* BOTTOM */}
//         <div
//           className="p-4"
//           style={{
//             borderTop:
//               "1px solid var(--border)",
//           }}
//         >
//
//           {/* THEME */}
//           <button
//             onClick={toggleTheme}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition"
//             style={{
//               background:
//                 "transparent",
//
//               color:
//                 "var(--text)",
//             }}
//           >
//
//             {theme === "light" ? (
//
//               <Moon size={20} />
//
//             ) : (
//
//               <Sun size={20} />
//             )}
//
//             {sidebar && (
//
//               <span className="text-sm font-medium">
//
//                 {theme === "light"
//                   ? "Dark Mode"
//                   : "Light Mode"}
//
//               </span>
//             )}
//           </button>
//
//           {/* USER */}
//           <div
//             className="flex items-center gap-3 px-4 py-4 mt-2 rounded-2xl"
//             style={{
//               background:
//                 "var(--bg)",
//             }}
//           >
//
//             <div
//               className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
//               style={{
//                 background:
//                   "var(--primary)",
//               }}
//             >
//               {user?.name?.charAt(0) ||
//                 "U"}
//             </div>
//
//             {sidebar && (
//
//               <div className="flex-1 overflow-hidden">
//
//                 <p className="text-sm font-semibold truncate">
//                   {user?.name || "User"}
//                 </p>
//
//                 <p
//                   className="text-xs capitalize"
//                   style={{
//                     color:
//                       "var(--muted)",
//                   }}
//                 >
//                   {user?.role ||
//                     "operator"}
//                 </p>
//
//               </div>
//             )}
//           </div>
//
//           {/* LOGOUT */}
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl mt-3 transition"
//             style={{
//               background:
//                 "#ef4444",
//
//               color: "#fff",
//             }}
//           >
//
//             <LogOut size={20} />
//
//             {sidebar && (
//
//               <span className="font-medium">
//                 Logout
//               </span>
//             )}
//           </button>
//         </div>
//       </div>
//
//       {/* MAIN CONTENT */}
//       <div className="flex-1 flex flex-col">
//
//         {/* TOPBAR */}
//         <div
//           className="h-[70px] px-6 flex items-center justify-between"
//           style={{
//             background:
//               "var(--card)",
//
//             borderBottom:
//               "1px solid var(--border)",
//           }}
//         >
//
//           <div>
//
//             <h2 className="text-lg font-semibold">
//               ATMS System
//             </h2>
//
//             <p
//               className="text-sm"
//               style={{
//                 color:
//                   "var(--muted)",
//               }}
//             >
//               Traffic Management Dashboard
//             </p>
//
//           </div>
//
//           <div
//             className="text-sm"
//             style={{
//               color:
//                 "var(--muted)",
//             }}
//           >
//             Welcome,{" "}
//             {user?.name || "User"}
//           </div>
//         </div>
//
//         {/* PAGE CONTENT */}
//         <div
//           className="flex-1 p-5"
//           style={{
//             background:
//               "var(--bg)",
//
//             color:
//               "var(--text)",
//           }}
//         >
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };
//
// export default DashboardLayout;



// v4 code
import { useState, useEffect } from "react";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  MenuSquare,
  Building2,
  Cpu,
  FileBarChart2,
  Logs,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Moon,
  Sun,
  LogOut,
  Bell,
} from "lucide-react";

import {
  logout,
  isAuthenticated,
  getCurrentUser,
} from "../services/authService";

import {
  getRoleMenus,
} from "../services/menuService";

// =========================================
// ICON MAP
// =========================================
const iconMap = {
  dashboard: LayoutDashboard,
  group: Users,
  user: Users,
  users: Users,
  menu: MenuSquare,
  menusquare: MenuSquare,
  building: Building2,
  firmes: Building2,
  cpu: Cpu,
  reports: FileBarChart2,
  logs: Logs,
};

const DashboardLayout = ({
  children,
}) => {

  const [sidebar, setSidebar] =
    useState(true);

  const [user, setUser] =
    useState(null);

  const [theme, setTheme] =
    useState("light");

  const [menus, setMenus] =
    useState([]);

  const [loadingMenus, setLoadingMenus] =
    useState(false);

  const [openMenus, setOpenMenus] =
    useState({});

  const navigate = useNavigate();

  const location = useLocation();

  // =========================================
  // AUTH
  // =========================================
  useEffect(() => {

    if (!isAuthenticated()) {

      navigate("/login");

    } else {

      const currentUser =
        getCurrentUser();

      setUser(currentUser);
    }

  }, [navigate]);

  // =========================================
  // THEME LOAD
  // =========================================
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme");

    if (savedTheme) {

      setTheme(savedTheme);

      document.documentElement.setAttribute(
        "data-theme",
        savedTheme
      );

    } else {

      const prefersDark =
        window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;

      const defaultTheme =
        prefersDark
          ? "dark"
          : "light";

      setTheme(defaultTheme);

      document.documentElement.setAttribute(
        "data-theme",
        defaultTheme
      );
    }

  }, []);







  // =========================================
  // LOAD MENUS
  // =========================================


  // =========================================
  // LOAD MENUS
  // =========================================
  useEffect(() => {

    const loadMenus = async () => {

      try {

        setLoadingMenus(true);

//         const response =
//           await getRoleMenus();
//
//         const filteredMenus =
//           response.filter(
//             (menu) => menu.isActive
//           );
//
//         setMenus(filteredMenus);


        const response =
          await getRoleMenus();

        const filteredMenus =
          response.filter(
            (menu) => menu.isActive
          );

        localStorage.setItem(
          "roleMenus",
          JSON.stringify(filteredMenus)
        );

        setMenus(filteredMenus);



        // =====================================
        // OPEN ONLY ACTIVE MENU PARENTS
        // =====================================
        const openState = {};

        const hasActiveRoute = (menu) => {

          // current menu active
          if (
            menu.menuUrl &&
            menu.menuUrl === location.pathname
          ) {
            return true;
          }

          // child active
          if (
            menu.children &&
            menu.children.length > 0
          ) {

            return menu.children.some(
              (child) =>
                hasActiveRoute(child)
            );
          }

          return false;
        };

        const findParents = (
          menuList
        ) => {

          menuList.forEach(
            (menu) => {

              if (
                menu.children &&
                menu.children.length > 0
              ) {

                if (
                  hasActiveRoute(menu)
                ) {
                  openState[
                    menu.menuId
                  ] = true;
                }

                findParents(
                  menu.children
                );
              }
            }
          );
        };

        findParents(
          filteredMenus
        );

        setOpenMenus(
          openState
        );

      } catch (err) {

        console.error(
          "LOAD MENUS ERROR :",
          err
        );

      } finally {

        setLoadingMenus(false);
      }
    };

    loadMenus();

  }, [location.pathname]);





  // =========================================
  // THEME TOGGLE
  // =========================================
  const toggleTheme = () => {

    const newTheme =
      theme === "light"
        ? "dark"
        : "light";

    setTheme(newTheme);

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );

    localStorage.setItem(
      "theme",
      newTheme
    );
  };

  // =========================================
  // LOGOUT
  // =========================================
  const handleLogout = () => {

    logout();

    navigate("/login");
  };

  // =========================================
  // TOGGLE SUBMENU
  // =========================================
  const toggleMenu = (
    menuId
  ) => {

    setOpenMenus((prev) => ({
      ...prev,

      [menuId]:
        !prev[menuId],
    }));
  };

  // =========================================
  // MENU RENDER
  // =========================================
  const renderMenuItem = (
    menu,
    level = 0
  ) => {

    const hasChildren =
      menu.children &&
      menu.children.length > 0;

    const isOpen =
      openMenus[menu.menuId];

    const isActive =
      location.pathname ===
      menu.menuUrl;

    const iconKey =
      menu.icon
        ?.toLowerCase()
        ?.replace(/\s+/g, "");

    const Icon =
      iconMap[iconKey] ||
      LayoutDashboard;

    return (

      <div
        key={menu.menuId}
        className="mb-0"
      >

        <button
          onClick={() => {

            if (hasChildren) {

              toggleMenu(
                menu.menuId
              );

            } else {

              navigate(
                menu.menuUrl
              );
            }
          }}

//           className="
//             w-full
//             flex
//             items-center
//             justify-between
//             px-4
//             py-3
//             rounded-2xl
//             transition-all
//             duration-200
//             hover:bg-blue-50
//             dark:hover:bg-white/5
//           "


            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200"

          style={{
            marginLeft:
              `${level * 10}px`,

            background:
              isActive
                ? "rgba(59,130,246,0.12)"
                : "transparent",

            color:
              isActive
                ? "var(--primary)"
                : "var(--text)",

            fontWeight:
              isActive
                ? "600"
                : "500",
          }}
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-9
                h-9
                rounded-xl
                flex
                items-center
                justify-center
              "
              style={{
                background:
                  isActive
                    ? "rgba(59,130,246,0.15)"
                    : "var(--bg)"
              }}
            >

              <Icon size={18} />

            </div>

            {sidebar && (

              <span className="text-[16px]">
                {menu.menuName}
              </span>
            )}
          </div>

          {hasChildren &&
            sidebar && (

              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  isOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            )}
        </button>

        {hasChildren &&
          isOpen &&
          sidebar && (

            <div className="mt-1">

              {menu.children
                .filter(
                  (child) =>
                    child.isActive
                )
                .map((child) =>
                  renderMenuItem(
                    child,
                    level + 1
                  )
                )}

            </div>
          )}
      </div>
    );
  };

  return (

    <div
      className="flex
                     h-screen
                     overflow-hidden"
      style={{
        background:
          "var(--bg)",

        color:
          "var(--text)",
      }}
    >

      {/* SIDEBAR */}
      <div
        className={`
          h-screen
          transition-all
          duration-300
          flex
          flex-col
          shrink-0
          ${
            sidebar
              ? "w-[280px]"
              : "w-[95px]"
          }
        `}
        style={{
          background:
            "var(--card)",

          borderRight:
            "1px solid var(--border)",
        }}
      >

        {/* LOGO */}
        <div
          className="h-[72px] flex items-center justify-between px-4"
          style={{
            borderBottom:
              "1px solid var(--border)",
          }}
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                flex
                items-center
                justify-center
                text-white
                font-bold
                text-lg
              "
              style={{
                background:
                  "linear-gradient(135deg,#2563EB,#4F46E5)",
              }}
            >
              A
            </div>

            {sidebar && (

              <div>

                <h2 className="text-[24px] font-bold leading-none">
                  ATMS
                </h2>

                <p
                  className="text-xs mt-1"
                  style={{
                    color:
                      "var(--muted)",
                  }}
                >
                  Traffic System
                </p>

              </div>
            )}
          </div>

          <button
            onClick={() =>
              setSidebar(!sidebar)
            }
            className="
              w-9
              h-9
              rounded-xl
              flex
              items-center
              justify-center
              hover:bg-black/5
            "
          >

            {sidebar ? (

              <ChevronLeft size={20} />

            ) : (

              <ChevronRight size={20} />
            )}
          </button>
        </div>

        {/* MENU LIST */}
        <div className="flex-1 overflow-y-auto px-3 py-5">

          {sidebar && (

            <p
              className="text-xs font-semibold mb-5 px-3 tracking-wide uppercase"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              Navigation
            </p>
          )}

          {loadingMenus ? (

            <div
              className="px-4 py-2 text-sm"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              Loading menus...
            </div>

          ) : (

            menus.map((menu) =>
              renderMenuItem(menu)
            )
          )}
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1
                          flex
                          flex-col
                          overflow-hidden
                          min-w-0">

        {/* TOPBAR */}
        <div
          className="
            h-[78px]
            px-6
            flex
            items-center
            justify-between
            shrink-0
          "
          style={{
            background:
              "var(--card)",

            borderBottom:
              "1px solid var(--border)",
          }}
        >

          {/* LEFT */}
          <div>

            <h2 className="text-[22px] font-bold">
              ATMS Dashboard
            </h2>

            <p
              className="text-sm mt-1"
              style={{
                color:
                  "var(--muted)",
              }}
            >
              Traffic Management System
            </p>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* THEME */}
            <button
              onClick={toggleTheme}
              className="
                w-11
                h-11
                rounded-2xl
                flex
                items-center
                justify-center
                transition
              "
              style={{
                background:
                  "var(--bg)",

                border:
                  "1px solid var(--border)",
              }}
            >

              {theme === "light" ? (

                <Moon size={18} />

              ) : (

                <Sun size={18} />
              )}
            </button>

            {/* NOTIFICATION */}
            <button
              className="
                w-11
                h-11
                rounded-2xl
                flex
                items-center
                justify-center
              "
              style={{
                background:
                  "var(--bg)",

                border:
                  "1px solid var(--border)",
              }}
            >

              <Bell size={18} />

            </button>

            {/* USER */}
            <div
              className="
                h-[44px] px-4 rounded-xl flex items-center gap-2
              "
              style={{
                background:
                  "var(--bg)",

                border:
                  "1px solid var(--border)",
              }}
            >

              <div
                className="
                  w-10
                  h-10
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-white
                  font-semibold
                "
                style={{
                  background:
                    "linear-gradient(135deg,#2563EB,#4F46E5)",
                }}
              >
                {user?.name?.charAt(0) ||
                  "U"}
              </div>

              <div className="hidden md:block">

                <p className="text-sm font-semibold">
                  {user?.name || "User"}
                </p>

                <p
                  className="text-xs capitalize"
                  style={{
                    color:
                      "var(--muted)",
                  }}
                >
                  {user?.role ||
                    "operator"}
                </p>

              </div>
            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
//               className="
//                 h-11
//                 px-5
//                 rounded-2xl
//                 flex
//                 items-center
//                 gap-2
//                 text-white
//                 font-medium
//                 transition
//                 hover:opacity-90
//               "
                className="h-[44px] px-5 rounded-xl flex items-center gap-2 text-white font-medium transition-all text-sm"
              style={{
                background:
                  "#EF4444",
              }}
            >

              <LogOut size={18} />

              <span className="hidden md:block">
                Logout
              </span>

            </button>
          </div>
        </div>

        {/* PAGE */}
        <div
          className="
            flex-1
            overflow-y-auto
            p-6
          "
          style={{
            background:
              "var(--bg)",

            color:
              "var(--text)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;



