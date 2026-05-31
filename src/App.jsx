// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/public/Home";
// import About from "./pages/public/About";
// import Contact from "./pages/public/Contact";
// import Register from "./pages/public/Register";
// import Login from "./pages/public/Login";
// import Dashboard from "./pages/admin/Dashboard";

// import "./styles/theme.css";
// import "./index.css";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* 🌐 Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* 📊 Dashboard (Normal Route) */}
//         <Route path="/dashboard" element={<Dashboard />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

import "./styles/global.css";   // ✅ base styles
import "./styles/theme.css";    // ✅ reusable styles

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;