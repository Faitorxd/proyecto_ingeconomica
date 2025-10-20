// pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";

const Home = () => {
  const loggedIn = isLoggedIn();

  return (
    <div className="home-container">
      <div className="content-wrapper">
        {/* Decoraciones de fondo */}
        <div className="bg-decoration">
          <div className="blur-circle blur-circle-1"></div>
          <div className="blur-circle blur-circle-2"></div>
          <div className="blur-circle blur-circle-3"></div>
          <div className="blur-circle blur-circle-4"></div>
          <div className="grid-pattern"></div>
        </div>

        {/* Header */}
        <div className="header">
          <h2 className="title">
            Herramientas
            <div className="title-underline"></div>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="cards-grid">
          {/* Card 1: Interés Simple */}
          <div className="card card-1">
            <div className="card-decoration"></div>
            <div className="icon-container icon-1">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="card-title">Interés Simple</h3>
            <p className="card-description">Cálculos rápidos y precisos</p>
            {loggedIn && (
              <Link to="/simple-interest" className="card-link link-1">
                Calcular →
              </Link>
            )}
          </div>

          {/* Card 2: Interés Compuesto */}
          <div className="card card-2">
            <div className="card-decoration"></div>
            <div className="icon-container icon-2">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="card-title">Interés Compuesto</h3>
            <p className="card-description">Inversiones a largo plazo</p>
            {loggedIn && (
              <Link to="/compound-interest" className="card-link link-2">
                Calcular →
              </Link>
            )}
          </div>

          {/* Card 3: Tasa de Interés */}
          <div className="card card-3">
            <div className="card-decoration"></div>
            <div className="icon-container icon-3">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="card-title">Tasa de Interés</h3>
            <p className="card-description">Tasas efectivas y nominales</p>
            {loggedIn && (
              <Link to="/tasa_interes" className="card-link link-3">
                Calcular →
              </Link>
            )}
          </div>

          {/* Card 4: Anualidades */}
          <div className="card card-4">
            <div className="card-decoration"></div>
            <div className="icon-container icon-4">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="card-title">Anualidades</h3>
            <p className="card-description">Pagos y planificación</p>
            {loggedIn && (
              <Link to="/anualidades" className="card-link link-4">
                Calcular →
              </Link>
            )}
          </div>
        </div>

        <div className="cards-grid">
          {/* Card 5: Amortización */}
          <div className="card card-5">
            <div className="card-decoration"></div>
            <div className="icon-container icon-5">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="card-title">Amortización</h3>
            <p className="card-description">Tablas de pago de préstamos</p>
            {loggedIn && (
              <Link to="/amortization" className="card-link link-5">
                Calcular →
              </Link>
            )}
          </div>

          {/* Card 6: Tasa de Retorno */}
          <div className="card card-6">
            <div className="card-decoration"></div>
            <div className="icon-container icon-6">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M14 10l-6 1m6-1l4-7m-4 7l-6-1m6 1l6 1m-6-1v6m0 0l-2-1m2 1l2-1m-2 1v6m0 0l-6-1m6 1l6 1m-6-1l-6 1" />
              </svg>
            </div>
            <h3 className="card-title">Tasa de Retorno</h3>
            <p className="card-description">Análisis de inversiones</p>
            {loggedIn && (
              <Link to="/irr" className="card-link link-6">
                Calcular →
              </Link>
            )}
          </div>
          {/* Card 7: Gradiente Geométrico */}
          <div className="card card-7">
            <div className="card-decoration"></div>
            <div className="icon-container icon-7">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M7 16V4m0 0L3 8m4-4l4-4m6 20v-8m0 0l-4 4m4-4l4 4M9 20h6m-8-4h10" />
              </svg>
            </div>
            <h3 className="card-title">Gradiente Geométrico</h3>
            <p className="card-description">Progresión geométrica</p>
            {loggedIn && (
              <Link to="/geometric-gradient" className="card-link link-7">
                Calcular →
              </Link>
            )}
          </div>

          {/* Card 8: Gradiente Aritmético */}
          <div className="card card-8">
            <div className="card-decoration"></div>
            <div className="icon-container icon-8">
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <h3 className="card-title">Gradiente Aritmético</h3>
            <p className="card-description">Progresión aritmética</p>
            {loggedIn && (
              <Link to="/arithmetic-gradient" className="card-link link-8">
                Calcular →
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="card-grid">
        {/* Card 9: Sistema capitalizacion */}
        <div className="card card-9">
          <div className="card-decoration"></div>
          <div className="icon-container icon-9">
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <h3 className="card-title">Gradiente Aritmético</h3>
          <p className="card-description">Progresión aritmética</p>
          {loggedIn && (
            <Link to="/capitalization" className="card-link link-9">
              Calcular →
            </Link>
          )}
        </div>
      </div>

      {/* CTA Section */}
      {!loggedIn && (
        <div className="cta-section">
          <div className="button-container">
            <Link to="/login" className="btn btn-primary">
              Iniciar Sesión
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Registrarse
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
