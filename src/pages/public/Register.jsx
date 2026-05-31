import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/layout/Header";
import { register } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};
    const nameRegex = /^[A-Za-z ]+$/;

    if (!formData.firstName) {
      newErrors.firstName = "First Name is required";
    } else if (!nameRegex.test(formData.firstName)) {
      newErrors.firstName = "Only alphabets allowed";
    }

    if (!formData.lastName) {
      newErrors.lastName = "Last Name is required";
    } else if (!nameRegex.test(formData.lastName)) {
      newErrors.lastName = "Only alphabets allowed";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid Email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Min 6 characters required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {

      try {

        const result = await register(formData);

        alert(result);

        // 🔄 redirect to login
        navigate("/login");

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

      {/* 🔹 Wrapper */}
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

        {/* 🔥 Card */}
        <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg">

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Register
          </h2>

          {errors.general && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-600 text-sm">
              {errors.general}
            </div>
          )}



          <form onSubmit={handleSubmit}>

            {/* 🔹 Name Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

              {/* First Name */}
              <div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name *"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>

              {/* Middle Name */}
              <div>
                <input
                  type="text"
                  name="middleName"
                  placeholder="Middle Name"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              {/* Last Name */}
              <div>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name *"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.lastName}
                  </p>
                )}
              </div>

            </div>

            {/* 🔹 Email */}
            <input
              type="text"
              name="email"
              placeholder="Email *"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 mb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mb-2">
                {errors.email}
              </p>
            )}

            {/* 🔹 Password */}
            <input
              type="password"
              name="password"
              placeholder="Password *"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 mb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mb-2">
                {errors.password}
              </p>
            )}

            {/* 🔹 Button */}
            <div className="mt-5 border-t pt-5">

              <button
                type="submit"
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-md font-semibold transition"
              >
                Submit
              </button>

              <p className="mt-4 text-sm">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="ml-2 px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                  Login Here
                </Link>
              </p>

            </div>

          </form>
        </div>
      </div>
    </>
  );
};

export default Register;