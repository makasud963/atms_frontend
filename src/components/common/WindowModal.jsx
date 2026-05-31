// import { useEffect } from "react";

// const WindowModal = ({
//   isOpen,
//   onClose,
//   title = "Window",
//   children,
//   width = "400px"
// }) => {

//   // ❌ ESC key close
//   useEffect(() => {
//     const handleEsc = (e) => {
//       if (e.key === "Escape") onClose();
//     };

//     window.addEventListener("keydown", handleEsc);
//     return () => window.removeEventListener("keydown", handleEsc);
//   }, [onClose]);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">

//       <div
//         className="bg-white rounded shadow-2xl border border-gray-300 flex flex-col"
//         style={{ width }}
//       >

//         {/* 🟦 TITLE BAR */}
//         <div className="flex justify-between items-center bg-blue-600 text-white px-4 py-2 rounded-t cursor-move">

//           <span className="text-sm font-semibold">{title}</span>

//           <button
//             onClick={onClose}
//             className="px-2 hover:bg-red-500 rounded"
//           >
//             ✕
//           </button>
//         </div>

//         {/* 🧾 BODY */}
//         <div className="p-4 max-h-[60vh] overflow-y-auto">
//           {children}
//         </div>

//         {/* 🪟 FOOTER */}
//         <div className="flex justify-end gap-2 px-4 py-3 bg-gray-100 border-t">

//           {/* <button
//             onClick={onClose}
//             className="px-4 py-1 border rounded hover:bg-gray-200"
//           >
//             Cancel
//           </button> */}

//         </div>

//       </div>
//     </div>
//   );
// };

// export default WindowModal;




// v2 code

// import { useEffect } from "react";
// import { X } from "lucide-react";

// const WindowModal = ({
//   isOpen,
//   onClose,
//   title = "Window",
//   children,
//   width = "520px"
// }) => {

//   // ✅ ESC CLOSE
//   useEffect(() => {

//     const handleEsc = (e) => {
//       if (e.key === "Escape") {
//         onClose();
//       }
//     };

//     window.addEventListener("keydown", handleEsc);

//     return () => {
//       window.removeEventListener("keydown", handleEsc);
//     };

//   }, [onClose]);

//   // ❌ DON'T RENDER
//   if (!isOpen) return null;

//   return (

//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{
//         background: "rgba(0,0,0,0.45)",
//         backdropFilter: "blur(6px)"
//       }}
//     >

//       {/* MODAL */}
//       <div
//         className="relative overflow-hidden rounded-3xl shadow-2xl animate-[modalFade_.25s_ease]"
//         style={{
//           width,
//           maxWidth: "95%",
//           background: "var(--card)",
//           border: "1px solid var(--border)",
//           color: "var(--text)"
//         }}
//       >

//         {/* TOP GLOW */}
//         <div
//           className="absolute top-0 left-0 w-full h-[4px]"
//           style={{
//             background:
//               "linear-gradient(90deg,#3B82F6,#2563EB,#60A5FA)"
//           }}
//         />

//         {/* HEADER */}
//         <div
//           className="flex items-center justify-between px-6 py-5"
//           style={{
//             borderBottom: "1px solid var(--border)"
//           }}
//         >

//           {/* TITLE */}
//           <div>

//             <h2 className="text-xl font-bold">
//               {title}
//             </h2>

//             <p
//               className="text-sm mt-1"
//               style={{
//                 color: "var(--muted)"
//               }}
//             >
//               Manage details quickly & easily
//             </p>

//           </div>

//           {/* CLOSE */}
//           <button
//             onClick={onClose}
//             className="w-10 h-10 rounded-xl flex items-center justify-center transition hover:scale-105"
//             style={{
//               background: "var(--bg)",
//               border: "1px solid var(--border)"
//             }}
//           >
//             <X size={18} />
//           </button>

//         </div>

//         {/* BODY */}
//         <div className="p-6 max-h-[70vh] overflow-y-auto">

//           {children}

//         </div>

//       </div>

//       {/* ANIMATION */}
//       <style>
//         {`
//           @keyframes modalFade {
//             from {
//               opacity: 0;
//               transform: translateY(20px) scale(0.96);
//             }

//             to {
//               opacity: 1;
//               transform: translateY(0px) scale(1);
//             }
//           }
//         `}
//       </style>

//     </div>
//   );
// };

// export default WindowModal;






import { useEffect } from "react";
import { X } from "lucide-react";

const WindowModal = ({
  isOpen,
  onClose,
  title = "Window",
  children,
  width = "560px"
}) => {

  // ✅ ESC CLOSE
  useEffect(() => {

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };

  }, [onClose]);

  // ❌ HIDE
  if (!isOpen) return null;

  return (

    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{
        background: "rgba(15,23,42,0.65)",
        backdropFilter: "blur(12px)"
      }}
    >

      {/* MODAL */}
      <div
        className="relative overflow-hidden rounded-[32px] animate-[modalPop_.28s_ease]"
        style={{
          width,
          maxWidth: "96%",
          background: "var(--card)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 25px 80px rgba(0,0,0,0.35)",
          color: "var(--text)"
        }}
      >

        {/* TOP GRADIENT */}
        <div
          className="absolute top-0 left-0 w-full h-[5px]"
          style={{
            background:
              "linear-gradient(90deg,#2563EB,#3B82F6,#60A5FA,#93C5FD)"
          }}
        />

        {/* BACKGROUND GLOW */}
        <div
          className="absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-20"
          style={{
            background: "#3B82F6"
          }}
        />

        {/* HEADER */}
        <div className="relative px-7 pt-7 pb-5">

          <div className="flex items-start justify-between">

            {/* LEFT */}
            <div>

              {/* BADGE */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4 text-xs font-semibold"
                style={{
                  background: "rgba(59,130,246,0.12)",
                  color: "#3B82F6",
                  border:
                    "1px solid rgba(59,130,246,0.15)"
                }}
              >
                USER MANAGEMENT
              </div>

              {/* TITLE */}
              <h2 className="text-3xl font-bold tracking-tight">
                {title}
              </h2>

              <p
                className="mt-2 text-sm"
                style={{
                  color: "var(--muted)"
                }}
              >
                Manage platform users with a modern
                dashboard experience.
              </p>

            </div>

            {/* CLOSE */}
            <button
              onClick={onClose}
              className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.04)",
                border:
                  "1px solid rgba(255,255,255,0.08)"
              }}
            >
              <X size={20} />
            </button>

          </div>

        </div>

        {/* DIVIDER */}
        <div
          style={{
            borderTop:
              "1px solid rgba(255,255,255,0.06)"
          }}
        />

        {/* BODY */}
        <div className="relative p-7 max-h-[75vh] overflow-y-auto">

          {children}

        </div>

      </div>

      {/* ANIMATION */}
      <style>
        {`
          @keyframes modalPop {

            0% {
              opacity: 0;
              transform: scale(0.92) translateY(30px);
            }

            100% {
              opacity: 1;
              transform: scale(1) translateY(0px);
            }

          }
        `}
      </style>

    </div>
  );
};

export default WindowModal;


