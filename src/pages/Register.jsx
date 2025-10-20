import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../utils/auth";

const Register = () => {
  const [cedula, setCedula] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validaciones
    if (!cedula || !password || !confirmPassword) {
      setError("Todos los campos son obligatorios");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    // Intentar registrar
    if (register(cedula, password)) {
      setSuccess("Registro exitoso. Redirigiendo...");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } else {
      setError("Ya existe un usuario con esta cédula");
    }
  };

  return (
    <div className="register-container">
      <div className="register-wrapper">
        {/* Header */}
        <div className="register-header">
          <div className="icon-container">
            <div className="icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
          </div>
          <h2 className="register-title">Crear cuenta</h2>
          <p className="register-subtitle">
            Ingresa tus datos para registrar una nueva cuenta
          </p>
        </div>

        {/* Card */}
        <div className="register-card">
          {/* Alerts */}
          {error && <div className="alert alert-error">{error}</div>}

          {success && <div className="alert alert-success">{success}</div>}

          {/* Form */}
          <div className="register-form">
            <div className="form-group">
              <label htmlFor="cedula" className="form-label">
                Cédula
              </label>
              <input
                id="cedula"
                name="cedula"
                type="text"
                autoComplete="cedula"
                required
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                className="form-input"
                placeholder="Ingresa tu número de cédula"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Crea una contraseña segura"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                Confirmar Contraseña
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="form-input"
                placeholder="Repite tu contraseña"
              />
            </div>

            <button onClick={handleSubmit} className="form-button">
              Crear cuenta
            </button>
          </div>

          {/* Divider */}
          <div className="divider-container">
            <div className="divider-line" />
            <div className="divider-text">¿Ya tienes una cuenta?</div>
          </div>

          {/* Login Link */}
          <div className="login-link-container">
            <a href="/login" className="login-link">
              Iniciar sesión
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
