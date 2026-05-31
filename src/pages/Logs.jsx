


// import { useEffect, useState } from "react";
// import { getLogs } from "../services/logService";
// import DashboardLayout from "../layouts/DashboardLayout";

// const Logs = () => {
//   const [logs, setLogs] = useState([]);

//   // ✅ Initial load
//   useEffect(() => {
//     setLogs(getLogs());
//   }, []);

//   // ✅ Auto refresh logs
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setLogs(getLogs());
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <DashboardLayout>
//       <div className="p-6">

//         {/* 🔥 Header */}
//         <div className="flex justify-between items-center mb-6">
//           <h2
//             className="text-2xl font-semibold"
//             style={{ color: "var(--text)" }}
//           >
//             Activity Logs
//           </h2>

//           <button
//             onClick={() => {
//               localStorage.removeItem("atms_logs");
//               setLogs([]);
//             }}
//             className="px-4 py-2 rounded text-sm"
//             style={{ background: "#ef4444", color: "#fff" }}
//           >
//             Clear Logs
//           </button>
//         </div>

//         {/* 📦 Table Card */}
//         <div
//           className="shadow-md rounded-lg overflow-hidden"
//           style={{
//             background: "var(--card)",
//             border: "1px solid var(--border)"
//           }}
//         >

//           <div className="overflow-x-auto">
//             <table
//               className="min-w-full text-sm text-left"
//               style={{ color: "var(--text)" }}
//             >

//               {/* 🧾 Table Head */}
//               <thead
//                 style={{
//                   background: "var(--bg)",
//                   color: "var(--text)",
//                   borderBottom: "1px solid var(--border)"
//                 }}
//               >
//                 <tr>
//                   <th className="px-4 py-3">Action</th>
//                   <th className="px-4 py-3">User</th>
//                   <th className="px-4 py-3">Details</th>
//                   <th className="px-4 py-3">Time</th>
//                 </tr>
//               </thead>

//               {/* 📊 Table Body */}
//               <tbody>

//                 {logs.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan="4"
//                       className="text-center py-6"
//                       style={{ color: "var(--muted)" }}
//                     >
//                       No logs available
//                     </td>
//                   </tr>
//                 ) : (
//                   logs.map((log) => (
//                     <tr
//                       key={log.id}
//                       style={{
//                         borderBottom: "1px solid var(--border)"
//                       }}
//                       onMouseEnter={(e) =>
//                         (e.currentTarget.style.background = "var(--bg)")
//                       }
//                       onMouseLeave={(e) =>
//                         (e.currentTarget.style.background = "transparent")
//                       }
//                     >
//                       {/* Action */}
//                       <td
//                         className="px-4 py-3 font-medium"
//                         style={{ color: "#3b82f6" }}
//                       >
//                         {log.action}
//                       </td>

//                       {/* User */}
//                       <td className="px-4 py-3">
//                         {log.user || "System"}
//                       </td>

//                       {/* Details */}
//                       <td
//                         className="px-4 py-3"
//                         style={{ color: "var(--muted)" }}
//                       >
//                         {log.details
//                           ? JSON.stringify(log.details)
//                           : "-"}
//                       </td>

//                       {/* Time */}
//                       <td
//                         className="px-4 py-3"
//                         style={{ color: "var(--muted)" }}
//                       >
//                         {new Date(log.timestamp).toLocaleString()}
//                       </td>
//                     </tr>
//                   ))
//                 )}

//               </tbody>
//             </table>
//           </div>
//         </div>

//       </div>
//     </DashboardLayout>
//   );
// };

// export default Logs;










import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import { getLogs } from "../services/logService";

import {
  Trash2,
  Activity,
  User,
  Clock3,
  ShieldCheck,
  Search
} from "lucide-react";

const Logs = () => {

  const [logs, setLogs] = useState([]);

  const [search, setSearch] = useState("");

  const [filteredLogs, setFilteredLogs] =
    useState([]);

  // ✅ INITIAL LOAD
  useEffect(() => {
    setLogs(getLogs());
  }, []);

  // ✅ AUTO REFRESH
  useEffect(() => {

    const interval = setInterval(() => {
      setLogs(getLogs());
    }, 5000);

    return () =>
      clearInterval(interval);

  }, []);

  // ✅ SEARCH FILTER
  useEffect(() => {

    let data = [...logs];

    if (search) {

      data = data.filter((log) =>

        log.action
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        log.user
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        JSON.stringify(log.details)
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )

      );

    }

    setFilteredLogs(data);

  }, [search, logs]);

  // ✅ ACTION STYLE
  const getActionStyle = (
    action
  ) => {

    if (
      action?.includes("DELETE")
    ) {

      return {
        background: "#FEE2E2",
        color: "#DC2626"
      };

    }

    if (
      action?.includes("EDIT")
    ) {

      return {
        background: "#FEF3C7",
        color: "#D97706"
      };

    }

    if (
      action?.includes("ADD")
    ) {

      return {
        background: "#DCFCE7",
        color: "#16A34A"
      };

    }

    return {
      background: "#DBEAFE",
      color: "#2563EB"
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
              Activity Logs
            </h1>

            <p
              className="mt-2 text-sm"
              style={{
                color: "var(--muted)"
              }}
            >
              Monitor all user actions,
              events & system activities.
            </p>

          </div>

          {/* RIGHT */}
          <button
            onClick={() => {

              localStorage.removeItem(
                "atms_logs"
              );

              setLogs([]);

            }}
            className="h-[54px] px-6 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-semibold flex items-center gap-2 transition-all"
          >

            <Trash2 size={18} />

            Clear Logs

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
              placeholder="Search logs, users or actions..."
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

          <table className="w-full min-w-[1200px]">

            {/* TABLE HEAD */}
            <thead>

              <tr
                style={{
                  borderBottom:
                    "1px solid var(--border)"
                }}
              >

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                  Action
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                  User
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                  Details
                </th>

                <th className="text-left py-5 px-4 text-sm font-semibold uppercase">
                  Timestamp
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}
            <tbody>

              {filteredLogs.length ===
                0 ? (

                <tr>

                  <td
                    colSpan="4"
                    className="py-14 text-center"
                    style={{
                      color:
                        "var(--muted)"
                    }}
                  >
                    No logs available
                  </td>

                </tr>

              ) : (

                filteredLogs.map((log) => (

                  <tr
                    key={log.id}
                    className="hover:bg-black/5 transition-all"
                    style={{
                      borderBottom:
                        "1px solid var(--border)"
                    }}
                  >

                    {/* ACTION */}
                    <td className="py-6 px-4">

                      <div className="flex items-center gap-3">

                        {/* ICON */}
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center"
                          style={{
                            background:
                              "linear-gradient(135deg,#2563EB,#3B82F6)",
                            color: "#fff"
                          }}
                        >

                          <Activity
                            size={20}
                          />

                        </div>

                        {/* ACTION */}
                        <div>

                          <span
                            className="px-4 py-2 rounded-xl text-sm font-semibold"
                            style={getActionStyle(
                              log.action
                            )}
                          >
                            {log.action}
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* USER */}
                    <td className="py-6 px-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{
                            background:
                              "rgba(59,130,246,0.12)"
                          }}
                        >

                          <User
                            size={18}
                            color="#3B82F6"
                          />

                        </div>

                        <div>

                          <h4 className="font-semibold">
                            {log.user ||
                              "System"}
                          </h4>

                          <p
                            className="text-sm"
                            style={{
                              color:
                                "var(--muted)"
                            }}
                          >
                            User Activity
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* DETAILS */}
                    <td className="py-6 px-4">

                      <div
                        className="rounded-2xl px-4 py-3 text-sm max-w-[450px] truncate"
                        style={{
                          background:
                            "var(--bg)",
                          border:
                            "1px solid var(--border)",
                          color:
                            "var(--muted)"
                        }}
                      >
                        {log.details
                          ? JSON.stringify(
                            log.details
                          )
                          : "No details available"}
                      </div>

                    </td>

                    {/* TIME */}
                    <td className="py-6 px-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{
                            background:
                              "rgba(16,185,129,0.12)"
                          }}
                        >

                          <Clock3
                            size={18}
                            color="#10B981"
                          />

                        </div>

                        <div>

                          <h4 className="font-medium">
                            {new Date(
                              log.timestamp
                            ).toLocaleDateString()}
                          </h4>

                          <p
                            className="text-sm"
                            style={{
                              color:
                                "var(--muted)"
                            }}
                          >
                            {new Date(
                              log.timestamp
                            ).toLocaleTimeString()}
                          </p>

                        </div>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* ================= FOOTER ================= */}
        <div
          className="mt-6 rounded-2xl p-4 flex items-center gap-3"
          style={{
            background: "var(--bg)",
            border:
              "1px solid var(--border)"
          }}
        >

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
              Real-Time Activity Monitoring
            </h4>

            <p
              className="text-sm"
              style={{
                color: "var(--muted)"
              }}
            >
              Logs automatically refresh every
              5 seconds to keep data updated.
            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Logs;







