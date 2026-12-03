
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";

function Login({ onLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email: email,
        password: password
      });

      onLogin(response.data.user, response.data.token);

      setMessage("Login Successful!");

      navigate("/donate");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Invalid Email or Password!"
      );
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="mb-2 text-center text-3xl font-bold text-green-700">
          Welcome Back!
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Login to continue your food donation journey
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <p className="text-center text-green-700">
            {message}
          </p>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-700 py-3 font-bold text-white transition hover:bg-green-800"
          >
            Login
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-green-700 hover:underline"
          >
            Register
          </Link>
      </p>

      </div>
    </div>
  );
}

export default Login;
