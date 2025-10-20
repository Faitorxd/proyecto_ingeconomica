// App.js
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SimpleInterest from "./pages/SimpleInterest";
import CompoundInterest from "./pages/CompoundInterest";
import ArithmeticGradient from "./pages/ArithmeticGradient";
import GeometricGradient from "./pages/GeometricGradient";
import Amortization from "./pages/Amortization";
import IRR from "./pages/IRR";
import UVR from "./pages/UVR";
import InvestmentAlternatives from "./pages/InvestmentAlternatives";
import Bonds from "./pages/Bonds";
import Inflation from "./pages/Inflation";
import { isLoggedIn } from "./utils/auth";
import "./App.css";
import Anualidades from "./pages/Anualidades";
import Tasa_interes from "./pages/Tasa_interes";
import CapitalizationSystem from "./pages/CapitalizationSyste";


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Al cargar la aplicación, verificar si el usuario está autenticado
    setIsAuthenticated(isLoggedIn());
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
  };
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/login"
              element={<Login onLogin={handleLogin} />} // Pass handleLogin as prop
            />
            <Route path="/register" element={<Register />} />
            <Route
              path="/simple-interest"
              element={
                isAuthenticated ? <SimpleInterest /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/compound-interest"
              element={
                isAuthenticated ? (
                  <CompoundInterest />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/arithmetic-gradient"
              element={
                isAuthenticated ? (
                  <ArithmeticGradient />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/geometric-gradient"
              element={
                isAuthenticated ? (
                  <GeometricGradient />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/amortization"
              element={
                isAuthenticated ? <Amortization /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/irr"
              element={isAuthenticated ? <IRR /> : <Navigate to="/login" />}
            />
            <Route
              path="/uvr"
              element={isAuthenticated ? <UVR /> : <Navigate to="/login" />}
            />
            <Route
              path="/investment-alternatives"
              element={
                isAuthenticated ? (
                  <InvestmentAlternatives />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/bonds"
              element={isAuthenticated ? <Bonds /> : <Navigate to="/login" />}
            />
            <Route
              path="/inflation"
              element={
                isAuthenticated ? <Inflation /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/anualidades"
              element={
                isAuthenticated ? <Anualidades /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/tasa_interes"
              element={
                isAuthenticated ? <Tasa_interes /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/capitalization"
              element={
                isAuthenticated ? <CapitalizationSystem /> : <Navigate to="/login" />
              }
            />
            {/* Ruta para manejar rutas no definidas */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
