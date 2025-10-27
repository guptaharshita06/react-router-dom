import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <Router>
      <nav className="flex justify-center gap-8 bg-blue-600 text-white py-4 shadow-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline underline-offset-4"
              : "hover:underline"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline underline-offset-4"
              : "hover:underline"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline underline-offset-4"
              : "hover:underline"
          }
        >
          Contact
        </NavLink>
      </nav>

      <div className="p-8 text-center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1 className="text-red-600 text-2xl">404 - Page Not Found 🚫</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
