// import { useEffect, useState } from "react";
// import DashboardLayout from "../../layouts/DashboardLayout";
// import WindowModal from "../../components/common/WindowModal";

// import { logEvent } from "../../services/logService";
// import { LOG_ACTIONS } from "../../utils/logConstants";

// const FirmManagement = () => {

//     const [firms, setFirms] = useState([]);
//     const [filteredFirms, setFilteredFirms] = useState([]);

//     const [search, setSearch] = useState("");

//     const [showModal, setShowModal] = useState(false);
//     const [mode, setMode] = useState("add"); // add | edit

//     const [form, setForm] = useState({
//         id: "",
//         name: "",
//         regNo: "",
//         email: "",
//         isActive: true
//     });

//     // 🔥 PAGE VISIT LOG
//     useEffect(() => {
//         logEvent(LOG_ACTIONS.PAGE_VISIT, { page: "FirmManagement" });
//     }, []);

//     // 🔹 SEARCH FILTER
//     useEffect(() => {
//         let data = [...firms];

//         if (search) {
//             data = data.filter((f) =>
//                 f.name.toLowerCase().includes(search.toLowerCase()) ||
//                 f.regNo.toLowerCase().includes(search.toLowerCase()) ||
//                 f.email.toLowerCase().includes(search.toLowerCase())
//             );
//         }

//         setFilteredFirms(data);
//     }, [search, firms]);

//     // ➕ ADD / ✏️ EDIT
//     const handleSubmit = () => {

//         // ✅ VALIDATION
//         if (!form.name.trim() || !form.regNo.trim() || !form.email.trim()) {
//             alert("All fields are required");
//             return;
//         }

//         if (mode === "edit") {

//             logEvent(LOG_ACTIONS.EDIT_FIRM, form);

//             setFirms((prev) =>
//                 prev.map((f) =>
//                     f.id === form.id ? form : f
//                 )
//             );

//         } else {

//             const newFirm = {
//                 id: crypto.randomUUID(),
//                 name: form.name,
//                 regNo: form.regNo,
//                 email: form.email,
//                 isActive: form.isActive
//             };

//             logEvent(LOG_ACTIONS.ADD_FIRM, newFirm);

//             setFirms((prev) => [...prev, newFirm]);
//         }

//         setShowModal(false);
//     };

//     // ❌ DELETE
//     const handleDelete = (firm) => {

//         const confirmDelete = window.confirm("Delete this firm?");
//         if (!confirmDelete) return;

//         logEvent(LOG_ACTIONS.DELETE_FIRM, { name: firm.name });

//         setFirms((prev) => prev.filter((f) => f.id !== firm.id));
//     };

//     return (
//         <DashboardLayout>

//             {/* 🔥 HEADER */}
//             <div className="flex justify-between items-center mb-5">
//                 <h2 className="text-2xl font-semibold">Firm Management</h2>

//                 <button
//                     onClick={() => {
//                         setMode("add");
//                         setForm({
//                             id: "",
//                             name: "",
//                             regNo: "",
//                             email: "",
//                             isActive: true
//                         });
//                         setShowModal(true);
//                     }}
//                     className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded shadow"
//                 >
//                     ADD FIRM
//                 </button>
//             </div>

//             {/* 🔍 SEARCH */}
//             <div className="mb-5">
//                 <input
//                     type="text"
//                     placeholder="Search"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="w-full p-3 rounded-lg"
//                     style={{
//                         background: "var(--card)",
//                         color: "var(--text)",
//                         border: "1px solid var(--border)"
//                     }}
//                 />
//             </div>

//             {/* 📊 TABLE */}
//             <div
//                 className="w-full rounded-lg"
//                 style={{
//                     background: "var(--card)",
//                     color: "var(--text)",
//                     border: "1px solid var(--border)"
//                 }}
//             >
//                 <table className="w-full text-left">
//                     <thead
//                         style={{
//                             background: "var(--bg)",
//                             borderBottom: "1px solid var(--border)"
//                         }}
//                     >
//                         <tr>
//                             <th className="p-3">Firm Name</th>
//                             <th className="p-3">Registration Number</th>
//                             <th className="p-3">Email ID</th>
//                             <th className="p-3">Status</th>
//                             <th className="p-3">Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {filteredFirms.length === 0 ? (
//                             <tr>
//                                 <td colSpan="5" className="text-center p-5">
//                                     No firms found
//                                 </td>
//                             </tr>
//                         ) : (
//                             filteredFirms.map((firm) => (
//                                 <tr
//                                     key={firm.id}
//                                     style={{ borderBottom: "1px solid var(--border)" }}
//                                 >
//                                     <td className="p-3">{firm.name}</td>
//                                     <td className="p-3">{firm.regNo}</td>
//                                     <td className="p-3">{firm.email}</td>
//                                     <td className="p-3">
//                                         {firm.isActive ? "Active" : "Inactive"}
//                                     </td>

//                                     <td className="p-3 space-x-3">
//                                         <button
//                                             onClick={() => {
//                                                 setMode("edit");
//                                                 setForm(firm);
//                                                 setShowModal(true);
//                                             }}
//                                             className="text-gray-600"
//                                         >
//                                             ✏️
//                                         </button>

//                                         <button
//                                             onClick={() => handleDelete(firm)}
//                                             className="text-red-500"
//                                         >
//                                             🗑️
//                                         </button>
//                                     </td>

//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>

//             {/* 🧾 MODAL */}
//             <WindowModal
//                 isOpen={showModal}
//                 onClose={() => setShowModal(false)}
//                 title={mode === "edit" ? "Edit Firm" : "Add Firm"}
//                 width="600px"
//             >
//                 <div className="space-y-4">

//                     {/* NAME */}
//                     <input
//                         placeholder="Firm Name"
//                         value={form.name}
//                         onChange={(e) =>
//                             setForm({ ...form, name: e.target.value })
//                         }
//                         className="w-full p-3 rounded"
//                         style={{
//                             background: "var(--card)",
//                             border: "1px solid var(--border)"
//                         }}
//                     />

//                     {/* REG NO */}
//                     <input
//                         placeholder="Registration Number"
//                         value={form.regNo}
//                         onChange={(e) =>
//                             setForm({ ...form, regNo: e.target.value })
//                         }
//                         className="w-full p-3 rounded"
//                         style={{
//                             background: "var(--card)",
//                             border: "1px solid var(--border)"
//                         }}
//                     />

//                     {/* EMAIL */}
//                     <input
//                         placeholder="Email ID"
//                         value={form.email}
//                         onChange={(e) =>
//                             setForm({ ...form, email: e.target.value })
//                         }
//                         className="w-full p-3 rounded"
//                         style={{
//                             background: "var(--card)",
//                             border: "1px solid var(--border)"
//                         }}
//                     />

//                     {/* STATUS */}
//                     <div className="flex items-center gap-2">
//                         <input
//                             type="checkbox"
//                             checked={form.isActive}
//                             onChange={(e) =>
//                                 setForm({ ...form, isActive: e.target.checked })
//                             }
//                         />
//                         <span>Is Active</span>
//                     </div>

//                     {/* ACTION */}
//                     <div className="flex justify-end gap-3">
//                         <button
//                             onClick={() => setShowModal(false)}
//                             className="text-pink-500"
//                         >
//                             CANCEL
//                         </button>

//                         <button
//                             onClick={handleSubmit}
//                             className="px-4 py-2 rounded"
//                             style={{
//                                 background: "var(--primary)",
//                                 color: "#fff"
//                             }}
//                         >
//                             {mode === "edit" ? "Update" : "Add Firm"}
//                         </button>
//                     </div>

//                 </div>
//             </WindowModal>

//         </DashboardLayout>
//     );
// };

// export default FirmManagement;





import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import WindowModal from "../../components/common/WindowModal";

import { logEvent } from "../../services/logService";
import { LOG_ACTIONS } from "../../utils/logConstants";

import {
    Search,
    Plus,
    Pencil,
    Trash2,
    Building2,
    Mail,
    BadgeCheck,
    ShieldCheck
} from "lucide-react";

const FirmManagement = () => {

    const [firms, setFirms] = useState([]);
    const [filteredFirms, setFilteredFirms] = useState([]);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [mode, setMode] = useState("add");

    const [form, setForm] = useState({
        id: "",
        name: "",
        regNo: "",
        email: "",
        isActive: true
    });

    // ✅ PAGE VISIT LOG
    useEffect(() => {

        logEvent(
            LOG_ACTIONS.PAGE_VISIT,
            {
                page: "FirmManagement"
            }
        );

    }, []);

    // ✅ DUMMY DATA
    useEffect(() => {

        const data = [
            {
                id: crypto.randomUUID(),
                name: "TechNova Solutions",
                regNo: "REG-1001",
                email: "info@technova.com",
                isActive: true
            },
            {
                id: crypto.randomUUID(),
                name: "Apex Finserv",
                regNo: "REG-1002",
                email: "contact@apex.com",
                isActive: true
            },
            {
                id: crypto.randomUUID(),
                name: "BrightPath Pvt Ltd",
                regNo: "REG-1003",
                email: "hello@brightpath.com",
                isActive: false
            }
        ];

        setFirms(data);
        setFilteredFirms(data);

    }, []);

    // ✅ SEARCH FILTER
    useEffect(() => {

        let data = [...firms];

        if (search) {

            data = data.filter((f) =>

                f.name
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||

                f.regNo
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||

                f.email
                    .toLowerCase()
                    .includes(search.toLowerCase())

            );

        }

        setFilteredFirms(data);

    }, [search, firms]);

    // ✅ ADD / EDIT
    const handleSubmit = () => {

        if (
            !form.name.trim() ||
            !form.regNo.trim() ||
            !form.email.trim()
        ) {
            alert("All fields are required");
            return;
        }

        if (mode === "edit") {

            logEvent(
                LOG_ACTIONS.EDIT_FIRM,
                form
            );

            setFirms((prev) =>
                prev.map((f) =>
                    f.id === form.id
                        ? form
                        : f
                )
            );

        } else {

            const newFirm = {
                id: crypto.randomUUID(),
                name: form.name,
                regNo: form.regNo,
                email: form.email,
                isActive: form.isActive
            };

            logEvent(
                LOG_ACTIONS.ADD_FIRM,
                newFirm
            );

            setFirms((prev) => [
                ...prev,
                newFirm
            ]);
        }

        setShowModal(false);
    };

    // ✅ DELETE
    const handleDelete = (firm) => {

        const confirmDelete =
            window.confirm(
                "Delete this firm?"
            );

        if (!confirmDelete) return;

        logEvent(
            LOG_ACTIONS.DELETE_FIRM,
            {
                name: firm.name
            }
        );

        setFirms((prev) =>
            prev.filter(
                (f) => f.id !== firm.id
            )
        );
    };

    // ✅ STATUS STYLE
    const getStatusStyle = (
        active
    ) => {

        return active
            ? {
                background: "#DCFCE7",
                color: "#16A34A"
            }
            : {
                background: "#FEE2E2",
                color: "#DC2626"
            };
    };

    return (

        <DashboardLayout>

            {/* ================= MAIN WRAPPER ================= */}
            <div
                className="rounded-[32px] p-6 md:p-8"
                style={{
                    background: "var(--card)",
                    border:
                        "1px solid var(--border)",
                    color: "var(--text)"
                }}
            >

                {/* ================= HEADER ================= */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

                    {/* LEFT */}
                    <div>

                        <h1 className="text-3xl font-bold">
                            Firm Management
                        </h1>

                        <p
                            className="mt-2 text-sm"
                            style={{
                                color: "var(--muted)"
                            }}
                        >
                            Manage company registrations,
                            status & organization data.
                        </p>

                    </div>

                    {/* RIGHT */}
                    <button
                        onClick={() => {

                            setMode("add");

                            setForm({
                                id: "",
                                name: "",
                                regNo: "",
                                email: "",
                                isActive: true
                            });

                            setShowModal(true);

                        }}
                        className="h-[54px] px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 transition-all"
                    >

                        <Plus size={18} />

                        Add Firm

                    </button>

                </div>

                {/* ================= SEARCH ================= */}
                <div className="mb-8">

                    <div
                        className="h-[58px] rounded-2xl px-5 flex items-center gap-3"
                        style={{
                            background: "var(--bg)",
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
                            placeholder="Search firms, registration no or email..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="w-full bg-transparent outline-none"
                            style={{
                                color: "var(--text)"
                            }}
                        />

                    </div>

                </div>

                {/* ================= TABLE ================= */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1100px]">

                        {/* TABLE HEAD */}
                        <thead>

                            <tr
                                style={{
                                    borderBottom:
                                        "1px solid var(--border)"
                                }}
                            >

                                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                                    Firm
                                </th>

                                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                                    Registration No
                                </th>

                                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                                    Email
                                </th>

                                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                                    Status
                                </th>

                                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        {/* TABLE BODY */}
                        <tbody>

                            {filteredFirms.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="py-12 text-center"
                                        style={{
                                            color: "var(--muted)"
                                        }}
                                    >
                                        No firms found
                                    </td>

                                </tr>

                            ) : (

                                filteredFirms.map((firm) => (

                                    <tr
                                        key={firm.id}
                                        className="hover:bg-black/5 transition-all"
                                        style={{
                                            borderBottom:
                                                "1px solid var(--border)"
                                        }}
                                    >

                                        {/* FIRM */}
                                        <td className="py-6 px-4">

                                            <div className="flex items-center gap-4">

                                                {/* ICON */}
                                                <div
                                                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                                                    style={{
                                                        background:
                                                            "linear-gradient(135deg,#2563EB,#3B82F6)",
                                                        color: "#fff"
                                                    }}
                                                >

                                                    <Building2
                                                        size={22}
                                                    />

                                                </div>

                                                {/* DETAILS */}
                                                <div>

                                                    <h4 className="font-semibold text-base">
                                                        {firm.name}
                                                    </h4>

                                                    <p
                                                        className="text-sm"
                                                        style={{
                                                            color:
                                                                "var(--muted)"
                                                        }}
                                                    >
                                                        ID :{" "}
                                                        {String(
                                                            firm.id
                                                        ).slice(0, 8)}
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        {/* REG NO */}
                                        <td className="py-6 px-4">

                                            <div className="flex items-center gap-2">

                                                <BadgeCheck
                                                    size={17}
                                                    color="#6B7280"
                                                />

                                                <span>
                                                    {firm.regNo}
                                                </span>

                                            </div>

                                        </td>

                                        {/* EMAIL */}
                                        <td className="py-6 px-4">

                                            <div className="flex items-center gap-2">

                                                <Mail
                                                    size={17}
                                                    color="#6B7280"
                                                />

                                                <span
                                                    style={{
                                                        color:
                                                            "var(--muted)"
                                                    }}
                                                >
                                                    {firm.email}
                                                </span>

                                            </div>

                                        </td>

                                        {/* STATUS */}
                                        <td className="py-6 px-4">

                                            <span
                                                className="px-4 py-2 rounded-xl text-sm font-semibold"
                                                style={getStatusStyle(
                                                    firm.isActive
                                                )}
                                            >
                                                {firm.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>

                                        </td>

                                        {/* ACTIONS */}
                                        <td className="py-6 px-4">

                                            <div className="flex items-center gap-4">

                                                {/* EDIT */}
                                                <button
                                                    onClick={() => {

                                                        setMode("edit");
                                                        setForm(firm);
                                                        setShowModal(true);

                                                    }}
                                                    className="hover:scale-110 transition"
                                                >

                                                    <Pencil
                                                        size={18}
                                                        color="#EAB308"
                                                    />

                                                </button>

                                                {/* DELETE */}
                                                <button
                                                    onClick={() =>
                                                        handleDelete(firm)
                                                    }
                                                    className="hover:scale-110 transition"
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
                onClose={() =>
                    setShowModal(false)
                }
                title={
                    mode === "edit"
                        ? "Edit Firm"
                        : "Add Firm"
                }
                width="650px"
            >

                <div className="space-y-5">

                    {/* FIRM NAME */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                            style={{
                                color: "var(--muted)"
                            }}
                        >
                            Firm Name
                        </label>

                        <input
                            value={form.name}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    name: e.target.value
                                })
                            }
                            placeholder="Enter firm name"
                            className="w-full p-4 rounded-2xl outline-none"
                            style={{
                                background: "var(--bg)",
                                border:
                                    "1px solid var(--border)",
                                color: "var(--text)"
                            }}
                        />

                    </div>

                    {/* REGISTRATION NUMBER */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                            style={{
                                color: "var(--muted)"
                            }}
                        >
                            Registration Number
                        </label>

                        <input
                            value={form.regNo}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    regNo:
                                        e.target.value
                                })
                            }
                            placeholder="REG-1001"
                            className="w-full p-4 rounded-2xl outline-none"
                            style={{
                                background: "var(--bg)",
                                border:
                                    "1px solid var(--border)",
                                color: "var(--text)"
                            }}
                        />

                    </div>

                    {/* EMAIL */}
                    <div>

                        <label
                            className="text-sm mb-2 block"
                            style={{
                                color: "var(--muted)"
                            }}
                        >
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    email:
                                        e.target.value
                                })
                            }
                            placeholder="company@email.com"
                            className="w-full p-4 rounded-2xl outline-none"
                            style={{
                                background: "var(--bg)",
                                border:
                                    "1px solid var(--border)",
                                color: "var(--text)"
                            }}
                        />

                    </div>

                    {/* STATUS */}
                    <div
                        className="rounded-2xl p-4 flex items-center justify-between"
                        style={{
                            background: "var(--bg)",
                            border:
                                "1px solid var(--border)"
                        }}
                    >

                        {/* LEFT */}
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
                                    Firm Status
                                </h4>

                                <p
                                    className="text-sm"
                                    style={{
                                        color:
                                            "var(--muted)"
                                    }}
                                >
                                    Enable or disable this
                                    firm
                                </p>

                            </div>

                        </div>

                        {/* TOGGLE */}
                        <input
                            type="checkbox"
                            checked={form.isActive}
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
                            onClick={handleSubmit}
                            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all"
                        >
                            {mode === "edit"
                                ? "Update Firm"
                                : "Add Firm"}
                        </button>

                    </div>

                </div>

            </WindowModal>

        </DashboardLayout>
    );
};

export default FirmManagement;

