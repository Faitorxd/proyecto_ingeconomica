// components/Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo y marca */}
            <Link to="/" className="logo-link">
              <div className="logo-icon-container">
                <svg className="logo-icon" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path
                    fillRule="evenodd"
                    d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="logo-text">Finanzas UPC</span>
            </Link>

            {/* Menú de navegación */}
            <div className="nav-menu">
              {loggedIn ? (
                <div className="nav-links">
                  <Link to="/" className="nav-link">
                    Inicio
                  </Link>
                  <button onClick={handleLogout} className="btn-logout">
                    Cerrar Sesión
                  </button>
                </div>
              ) : (
                <div className="nav-links">
                  <Link to="/login" className="nav-link">
                    Iniciar Sesión
                  </Link>
                  <Link to="/register" className="btn-register">
                    Registrarse
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
  );
};

export default Navbar;
