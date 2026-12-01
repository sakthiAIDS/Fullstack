
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./assets/pages/Home";
import About from "./assets/pages/About";
import Donate from "./assets/pages/Donate";
import Login from "./assets/pages/Login";
import Register from "./assets/pages/Register";

function App() {

  const registeredUser = JSON.parse(
    localStorage.getItem("registeredUser") || "null"
  );

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/donate"
          element={<Donate registeredUser={registeredUser} />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
