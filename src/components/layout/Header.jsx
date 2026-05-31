import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#9f8686] text-white px-6 md:px-12 py-3">

      <div className="flex items-center justify-between">
        
        {/* 🔹 LOGO */}
        <div className="flex items-center gap-3">
          <img src="/homepage_img/logo.png" alt="logo" className="h-10" />
          <span className="text-lg md:text-xl font-semibold">
            VaiRaj EnginCo
          </span>
        </div>

        {/* 🔥 DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-lg">
          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
          <Link to="/contact" className="hover:text-yellow-400">Contact</Link>

          <Link to="/login" className="px-3 py-1 border rounded-md hover:bg-white hover:text-black">
            Login
          </Link>

          <Link to="/register" className="px-3 py-1 border rounded-md hover:bg-white hover:text-black">
            SignUp
          </Link>
        </nav>

        {/* 🔥 MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* 🔥 MOBILE MENU */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-center bg-[#9f8686] p-4 rounded-lg">

          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

          <Link
            to="/login"
            className="border py-2 rounded-md"
            onClick={() => setOpen(false)}
          >
            Login
          </Link>

          <Link
            to="/register"
            className="border py-2 rounded-md"
            onClick={() => setOpen(false)}
          >
            SignUp
          </Link>

        </div>
      )}

    </header>
  );
};

export default Header;