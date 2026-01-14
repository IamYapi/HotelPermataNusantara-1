import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style/Navbar.css";

const Navbar = ({ onProfileClick }) => {
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { replace: false });
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 200);
      return;
    }

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar no-print">
      <div
        className="navbar-logo"
        onClick={() => {
          if (role === "admin") navigate("/admin/dashboard");
          else navigate("/");
        }}
      >
        Hotel Permata Nusantara
      </div>

      <ul className="navbar-menu">
        <li onClick={() => scrollToSection("kamar")}>Type Kamar</li>
        <li onClick={() => scrollToSection("fasilitas")}>Fasilitas</li>
        <li onClick={() => scrollToSection("contact")}>Contact</li>

        {/* Booking Saya hanya di navbar */}
        {isAuthenticated ? (
          <li>
            <Link to="/cek-booking" className="btn-cek">
              Booking Saya
            </Link>
          </li>
        ) : null}

        {/* Admin dashboard (kalau login admin) */}
        {isAuthenticated && role === "admin" ? (
          <li>
            <Link to="/admin/dashboard" className="btn-cek">
              Dashboard Admin
            </Link>
          </li>
        ) : null}

        {/* Profile selalu ada, login/register di sidebar */}
        <li onClick={onProfileClick}>Profile</li>
      </ul>
    </nav>
  );
};

export default Navbar;
