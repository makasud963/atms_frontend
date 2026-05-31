



import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import WindowModal from "../../components/common/WindowModal";

import {
  getUsers,
  deleteUser
} from "../../services/userService";
import {
  register
} from "../../services/authService";

import { logEvent } from "../../services/logService";
import { LOG_ACTIONS } from "../../utils/logConstants";

import {
  Search,
  Filter,
  Eye,
  Trash2,
  Pencil,
  Download,
  Plus
} from "lucide-react";

const Users = () => {

  const [mode, setMode] = useState("add");

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  // ✅ PAGE VISIT LOG
  useEffect(() => {
    logEvent(LOG_ACTIONS.PAGE_VISIT, { page: "Users" });
  }, []);

  // ✅ LOAD USERS
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
    setFilteredUsers(data);
  };

  // ✅ SEARCH + FILTER
  useEffect(() => {
    let data = [...users];

    if (search) {
      data = data.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (roleFilter) {
      data = data.filter((u) => u.role === roleFilter);
    }

    setFilteredUsers(data);
  }, [search, roleFilter, users]);

  // ✅ ADD / EDIT
  const handleSubmit = async () => {

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password.trim() ||
      !form.role
    ) {
      alert("All fields are required");
      return;
    }

    try {

      if (mode === "edit") {

        alert(
          "Edit API not integrated yet"
        );

        return;
      }

      await register({
        firstName: form.name,
        middleName: "",
        lastName: "",
        email: form.email,
        password: form.password,
        role: form.role
      });

      alert(
        "User Registered Successfully"
      );

      setShowModal(false);

      loadUsers();

    } catch (err) {

      console.error(err);

      alert(
        err || "Registration failed"
      );
    }
  };

  // ✅ DELETE USER
  const handleDelete = async (user) => {

    logEvent(LOG_ACTIONS.DELETE_USER, {
      email: user.email
    });

    const confirmDelete = window.confirm(
      "Delete this user?"
    );

    if (!confirmDelete) return;

    await deleteUser(user.id);

    loadUsers();
  };

  // ✅ ROLE BADGE COLOR
  const getRoleStyle = (role) => {

    switch (role) {

      case "admin":
        return {
          background: "#DCFCE7",
          color: "#16A34A"
        };

      case "operator":
        return {
          background: "#FEF3C7",
          color: "#D97706"
        };

      case "viewer":
        return {
          background: "#DBEAFE",
          color: "#2563EB"
        };

      default:
        return {
          background: "#E5E7EB",
          color: "#374151"
        };
    }
  };

  return (
    <DashboardLayout>

      {/* MAIN WRAPPER */}
      <div
        className="rounded-3xl p-6 md:p-8"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          color: "var(--text)"
        }}
      >

        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              User Management
            </h1>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--muted)" }}
            >
              Manage all platform users easily
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">

            {/* DOWNLOAD */}
            <button
              className="h-[52px] px-5 rounded-2xl border flex items-center gap-2 font-semibold transition"
              style={{
                border: "1px solid var(--border)",
                background: "var(--card)"
              }}
            >
              <Download size={18} />
              Download
            </button>

            {/* ADD USER */}
            <button
              onClick={() => {
                setMode("add");

                setForm({
                  name: "",
                  email: "",
                  password: "",
                  role: ""
                });

                setShowModal(true);
              }}
              className="h-[52px] px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition"
            >
              <Plus size={18} />
              Add New
            </button>

          </div>

        </div>

        {/* ================= SEARCH + FILTER ================= */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">

          {/* SEARCH */}
          <div
            className="flex-1 h-[56px] rounded-2xl px-4 flex items-center"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)"
            }}
          >

            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full bg-transparent outline-none"
              style={{
                color: "var(--text)"
              }}
            />

            <Search
              size={20}
              color="#9CA3AF"
            />

          </div>

          {/* FILTER */}
          <div
            className="h-[56px] rounded-2xl px-4 flex items-center gap-3"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)"
            }}
          >

            <Filter
              size={18}
              color="#6B7280"
            />

            <select
              value={roleFilter}
              onChange={(e) =>
                setRoleFilter(e.target.value)
              }
              className="bg-transparent outline-none cursor-pointer"
              style={{
                color: "var(--text)"
              }}
            >
              <option value="">
                All Roles
              </option>

              <option value="ADMIN">
                ADMIN
              </option>

              <option value="MANAGER">
                MANAGER
              </option>

              <option value="USER">
                USER
              </option>
              <option value="AUDITOR">
                  AUDITOR
              </option>
              <option value="SUPPORT">
                  SUPPORT
              </option>
            </select>

          </div>

        </div>

        {/* ================= TABLE ================= */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            {/* TABLE HEADER */}
            <thead>

              <tr
                style={{
                  borderBottom:
                    "1px solid var(--border)"
                }}
              >

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase tracking-wide">
                  Name
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase tracking-wide">
                  Email
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase tracking-wide">
                  Role
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase tracking-wide">
                  Status
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase tracking-wide">
                  Actions
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}
            <tbody>

              {filteredUsers.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="py-10 text-center"
                    style={{
                      color: "var(--muted)"
                    }}
                  >
                    No users found
                  </td>

                </tr>

              ) : (

                filteredUsers.map((user) => (

                  <tr
                    key={user.id}
                    className="hover:bg-black/5 transition"
                    style={{
                      borderBottom:
                        "1px solid var(--border)"
                    }}
                  >

                    {/* NAME */}
                    <td className="py-6 px-4">

                      <div className="flex items-center gap-3">

                        {/* AVATAR */}
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-white"
                          style={{
                            background:
                              "linear-gradient(135deg,#3B82F6,#2563EB)"
                          }}
                        >
                          {user.name?.charAt(0)}
                        </div>

                        <div>

                          <h4 className="font-semibold">
                            {user.name}
                          </h4>

                          {/* <p
                            className="text-sm"
                            style={{
                              color: "var(--muted)"
                            }}
                          >
                            User ID: {user.id?.slice(0, 8)}
                          </p> */}



                          <p
                            className="text-sm"
                            style={{
                              color: "var(--muted)"
                            }}
                          >
                            User ID: {user.id ? String(user.id).slice(0, 8) : "N/A"}
                          </p>




                        </div>

                      </div>

                    </td>

                    {/* EMAIL */}
                    <td
                      className="py-6 px-4"
                      style={{
                        color: "var(--muted)"
                      }}
                    >
                      {user.email}
                    </td>

                    {/* ROLE */}
                    <td className="py-6 px-4">

                      <span
                        className="px-4 py-2 rounded-xl text-sm font-semibold capitalize"
                        style={getRoleStyle(user.role)}
                      >
                        {user.role}
                      </span>

                    </td>

                    {/* STATUS */}
                    <td className="py-6 px-4">

                      <span
                        className="px-4 py-2 rounded-xl text-sm font-semibold"
                        style={{
                          background: "#DCFCE7",
                          color: "#16A34A"
                        }}
                      >
                        Active
                      </span>

                    </td>

                    {/* ACTIONS */}
                    <td className="py-6 px-4">

                      <div className="flex items-center gap-3">

                        {/* VIEW */}
                        <button
                          className="hover:scale-110 transition"
                          title="View"
                        >
                          <Eye
                            size={18}
                            color="#6B7280"
                          />
                        </button>

                        {/* EDIT */}
                        <button
                          onClick={() => {
                            setMode("edit");
                            setForm(user);
                            setShowModal(true);
                          }}
                          className="hover:scale-110 transition"
                          title="Edit"
                        >
                          <Pencil
                            size={18}
                            color="#EAB308"
                          />
                        </button>

                        {/* DELETE */}
                        <button
                          onClick={() =>
                            handleDelete(user)
                          }
                          className="hover:scale-110 transition"
                          title="Delete"
                        >
                          <Trash2
                            size={18}
                            color="#EF4444"
                          />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ================= MODAL ================= */}
      <WindowModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          mode === "edit"
            ? "Edit User"
            : "Add User"
        }
      >

        {/* NAME */}
        <div className="mb-4">

          <label
            className="text-sm"
            style={{
              color: "var(--muted)"
            }}
          >
            Name
          </label>

          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value
              })
            }
            className="w-full p-3 rounded-xl mt-2 outline-none"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)"
            }}
          />

        </div>

        {/* EMAIL */}
        <div className="mb-4">

          <label
            className="text-sm"
            style={{
              color: "var(--muted)"
            }}
          >
            Email
          </label>

          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value
              })
            }
            className="w-full p-3 rounded-xl mt-2 outline-none"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)"
            }}
          />

        </div>



        <div className="mb-4">

          <label
            className="text-sm"
            style={{
              color: "var(--muted)"
            }}
          >
            Password
          </label>

          <input
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
            className="w-full p-3 rounded-xl mt-2 outline-none"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)"
            }}
          />

        </div>



        {/* ROLE */}
        <div className="mb-6">

          <label
            className="text-sm"
            style={{
              color: "var(--muted)"
            }}
          >
            Role
          </label>

          <select
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value
              })
            }
            className="w-full p-3 rounded-xl mt-2 outline-none"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)"
            }}
          >

            <option value="">
              Choose Role
            </option>

             <option value="ADMIN">
            ADMIN
          </option>

          <option value="MANAGER">
            MANAGER
          </option>

          <option value="USER">
            USER
          </option>
          <option value="AUDITOR">
              AUDITOR
          </option>
          <option value="SUPPORT">
              SUPPORT
          </option>

          </select>

        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3">

          <button
            onClick={() =>
              setShowModal(false)
            }
            className="px-5 py-2 rounded-xl"
            style={{
              border:
                "1px solid var(--border)"
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
          >
            {mode === "edit"
              ? "Update User"
              : "Save User"}
          </button>

        </div>

      </WindowModal>

    </DashboardLayout>
  );
};

export default Users;