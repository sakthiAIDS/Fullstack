
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
} from "react-router-dom";

import Home from "./assets/pages/Home.jsx";
import Register from "./assets/pages/Register.jsx";
import Login from "./assets/pages/Login.jsx";
import Donate from "./assets/pages/Donate.jsx";

// Navigation Component

function Navigation({ isLoggedIn, onLogout }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between bg-green-700 px-8 py-5 text-white shadow-md">

      <Link to="/" className="text-2xl font-bold">
        Food Donation System
      </Link>

      {isLoggedIn && (
        <div className="flex items-center gap-6">

          <Link
            to="/donate"
            className="font-semibold hover:text-green-200"
          >
            Donate
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-white px-5 py-2 font-semibold text-green-700 hover:bg-green-100"
          >
            Logout
          </button>

        </div>
      )}

    </nav>
  );
}

// Main App Component

function App() {

  const [registeredUser, setRegisteredUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleRegister = (userData) => {
    setRegisteredUser(userData);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>

      <div className="min-h-screen bg-gray-50">

        <Navigation
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />

        <Routes>

          {/* Home Page */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* Register Page */}

          <Route
            path="/register"
            element={
              isLoggedIn
                ? <Navigate to="/donate" replace />
                : <Register onRegister={handleRegister} />
            }
          />

          {/* Login Page */}

          <Route
            path="/login"
            element={
              isLoggedIn
                ? <Navigate to="/donate" replace />
                : (
                  <Login
                    registeredUser={registeredUser}
                    onLogin={handleLogin}
                  />
                )
            }
          />

          {/* Protected Donate Page */}

          <Route
            path="/donate"
            element={
              isLoggedIn
                ? <Donate registeredUser={registeredUser} />
                : <Navigate to="/login" replace />
            }
          />

          {/* Invalid URL */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
