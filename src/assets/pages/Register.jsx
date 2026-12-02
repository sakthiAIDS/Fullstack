import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!formData.name || !formData.email ||
        !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }
    try {
      const response = await api.post("/users/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      alert(response.data.message || "Registration successful!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Check your backend connection."
      );
    }
  };
  return (
       <div className="min-h-screen flex items-center justify-center bg-green-50 px-4 py-10">
       <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
       <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-green-700">
            Create Account
        </h1>
        <p className="text-gray-500 mt-2">
            Join us and help reduce food waste
        </p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            ["Full Name", "name", "text", "Enter your full name"],
            ["Email Address", "email", "email", "Enter your email"],
            ["Password", "password", "password", "Create a password"],
            ["Confirm Password", "confirmPassword", "password", "Confirm your password"],
          ].map(([label, name, type, placeholder]) => (
            <div className="mb-5" key={name}>
              <label className="block text-gray-700 font-semibold mb-2">
             {label}
         </label>
         <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
         </div>
          ))}
          {error && (
            <p className="text-red-600 text-sm mb-4">{error}</p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-green-700 py-3 font-bold text-white transition hover:bg-green-800"
          >
            Register
          </button>
          </form>
          <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-green-700 hover:underline">
            Login
          </Link>
          </p>
          </div>
          </div>
            );
                  }
export default Register;
