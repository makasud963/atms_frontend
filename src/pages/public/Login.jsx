import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import Header from "../../components/layout/Header";
import { login } from "../../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // VALIDATION
  // =========================
  const validate = () => {
    let newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    return newErrors;
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        await login(formData);

        navigate("/dashboard");
      } catch (err) {
        setErrors({
          general: err,
        });
      }
    }
  };

  return (
    <>
      <Header />

      {/* PAGE */}
      <div
        className="min-h-screen flex items-center justify-center px-4 py-10"
        style={{
          background: "var(--bg)",
          color: "var(--text)",
        }}
      >
        {/* LOGIN CARD */}
        <div
          className="w-full max-w-[550px] rounded-2xl p-5 md:p-6"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          {/* LOGO */}
          {/* <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "var(--primary)",
              }}
            >
              <span className="text-white text-3xl font-bold">
                A
              </span>
            </div>
          </div> */}



          <div
            className="flex justify-center mb-6"
          >
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center"
              style={{
                background: "#f3f4f6",
              }}
            >
              <img
                src="/homepage_img/logo.png"
                alt="logo"
                className="w-15 h-15 object-contain"
              />
            </div>
          </div>



          {/* HEADING */}
          <h2 className="text-3xl font-bold text-center mb-3">
            Welcome back!
          </h2>

          <p
            className="text-center mb-8 text-base"
            style={{
              color: "var(--muted)",
            }}
          >
            Please enter your credentials to sign in!
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* GENERAL ERROR */}
            {errors.general && (
              <div
                className="mb-4 p-3 rounded text-sm"
                style={{
                  background: "#ffe5e5",
                  color: "#d60000",
                }}
              >
                {errors.general}
              </div>
            )}

            {/* EMAIL */}
            <div className="mb-5">

              <label
                className="block mb-2 text-sm font-semibold"
                style={{
                  color: "var(--muted)",
                }}
              >
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="user@domain.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2.5 rounded-2xl outline-none transition"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="mb-2">

              <label
                className="block mb-2 text-sm font-semibold"
                style={{
                  color: "var(--muted)",
                }}
              >
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-2.5 rounded-2xl outline-none transition pr-12"
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 !bg-transparent shadow-none border-none p-0"
                >
                  {showPassword ? (
                    <EyeOff size={22} color="gray" />
                  ) : (
                    <Eye size={22} color="gray" />
                  )}
                </button>

              </div>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* FORGOT PASSWORD */}
            <div className="mb-8">
              <Link
                to="#"
                className="text-sm underline"
                style={{
                  color: "var(--text)",
                }}
              >
                Forgot password
              </Link>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl font-semibold text-white transition text-lg hover:opacity-90"
              style={{
                background: "var(--primary)",
              }}
            >
              Sign In
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-4 my-8">
              <div
                className="flex-1 h-[1px]"
                style={{
                  background: "var(--border)",
                }}
              />

              <span
                className="text-sm"
                style={{
                  color: "var(--muted)",
                }}
              >
                or continue with
              </span>

              <div
                className="flex-1 h-[1px]"
                style={{
                  background: "var(--border)",
                }}
              />
            </div>

            {/* GOOGLE BUTTON */}
            <button
              type="button"
              className="w-full p-2.5 rounded-2xl font-medium transition flex items-center justify-center gap-3 hover:opacity-90"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                className="w-5 h-5"
              />

              Google
            </button>

            {/* REGISTER */}
            <p
              className="text-center mt-8 text-sm"
              style={{
                color: "var(--muted)",
              }}
            >
              Don't have an account?{" "}

              <Link
                to="/register"
                className="font-semibold"
                style={{
                  color: "var(--text)",
                }}
              >
                Sign up
              </Link>
            </p>

          </form>
        </div>
      </div>
    </>
  );
};

export default Login;