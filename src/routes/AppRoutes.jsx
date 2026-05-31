import { Routes, Route } from "react-router-dom";

import Home from "@/pages/public/Home";
import About from "@/pages/public/About";
import Contact from "@/pages/public/Contact";
import Register from "@/pages/public/Register";
import Login from "@/pages/public/Login";
import Dashboard from "@/pages/admin/Dashboard";
import Users from "@/pages/admin/Users";
import Logs from "@/pages/Logs";
import MenuManagement from "@/pages/admin/MenuManagement";
import FirmManagement from "@/pages/admin/FirmManagement";
import MenuTransaction from "@/pages/admin/MenuTransaction";


import ProtectedRoute from "./ProtectedRouteMiddleware"; // atleast or only login protected routes


const AppRoutes = () => {
  return (
    <Routes>

      {/* 🌐 Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      /* 📊 Dashboard */
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={

          <ProtectedRoute role="admin">
            <Users />
          </ProtectedRoute>

        }
      />

      <Route
        path="/menus"
        element={
          <ProtectedRoute role="admin">
            <MenuManagement />

          </ProtectedRoute>
        }
      />

      <Route path="/logs" element={<Logs />} />


      <Route
        path="/firms"
        element={
          <ProtectedRoute role="admin">
            <FirmManagement />

          </ProtectedRoute>
        }
      />


<Route
  path="/menu_transaction"
  element={<MenuTransaction />}
/>


    </Routes>
  );
};

export default AppRoutes;