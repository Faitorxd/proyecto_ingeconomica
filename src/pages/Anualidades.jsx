import React, { useState } from "react";

const Anualidades = () => {
  const [tipoAnualidad, setTipoAnualidad] = useState("vencida");
  const [tipoCalculo, setTipoCalculo] = useState("valor_presente");
  const [monto, setMonto] = useState("");
  const [tasaInteres, setTasaInteres] = useState("");
  const [periodos, setPeriodos] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const calcularAnualidad = () => {
    // Validar campos
    if (!monto || !tasaInteres || !periodos) {
      setError("Por favor, complete todos los campos");
      return;
    }

    const A = parseFloat(monto);
    const i = parseFloat(tasaInteres) / 100; // Convertir porcentaje a decimal
    const n = parseFloat(periodos);

    if (i <= 0 || n <= 0 || A <= 0) {
      setError("Todos los valores deben ser mayores a cero");
      return;
    }

    setError("");
    let calculo = 0;

    try {
      if (tipoCalculo === "valor_presente") {
        if (tipoAnualidad === "vencida") {
          calculo = (A * (1 - Math.pow(1 + i, -n))) / i;
        } else {
          // anticipada
          calculo = ((A * (1 - Math.pow(1 + i, -n))) / i) * (1 + i);
        }
      } else if (tipoCalculo === "valor_futuro") {
        if (tipoAnualidad === "vencida") {
          calculo = (A * (Math.pow(1 + i, n) - 1)) / i;
        } else {
          // anticipada
          calculo = ((A * (Math.pow(1 + i, n) - 1)) / i) * (1 + i);
        }
      } else if (tipoCalculo === "monto_anualidad") {
        if (tipoAnualidad === "vencida") {
          if (
            document.getElementById("valorDestino").value === "valor_presente"
          ) {
            const VP = parseFloat(monto);
            calculo = (VP * i) / (1 - Math.pow(1 + i, -n));
          } else {
            const VF = parseFloat(monto);
            calculo = (VF * i) / (Math.pow(1 + i, n) - 1);
          }
        } else {
          // anticipada
          if (
            document.getElementById("valorDestino").value === "valor_presente"
          ) {
            const VP = parseFloat(monto);
            calculo = (VP * i) / ((1 - Math.pow(1 + i, -n)) * (1 + i));
          } else {
            const VF = parseFloat(monto);
            calculo = (VF * i) / ((Math.pow(1 + i, n) - 1) * (1 + i));
          }
        }
      }

      setResultado(calculo.toFixed(2));
    } catch (err) {
      setError("Error en el cálculo. Verifique los valores ingresados.");
    }
  };

  const limpiarCampos = () => {
    setMonto("");
    setTasaInteres("");
    setPeriodos("");
    setResultado(null);
    setError("");
  };

  return (
    <div className="annuity-container">
      <div className="annuity-wrapper">
        {/* Header */}
        <div className="annuity-header">
          <h1 className="annuity-title">Calculadora de Anualidades</h1>
          <p className="annuity-subtitle">
            Calcula el valor presente, futuro o el monto de tu anualidad
          </p>
        </div>

        {/* Configuración Card */}
        <div className="annuity-card">
          <div className="annuity-card-header">
            <h2 className="annuity-card-title">Configuración</h2>
          </div>

          <div className="annuity-card-content">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Tipo de Anualidad</label>
                <select
                  value={tipoAnualidad}
                  onChange={(e) => setTipoAnualidad(e.target.value)}
                  className="form-select"
                >
                  <option value="vencida">Vencida</option>
                  <option value="anticipada">Anticipada</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">¿Qué desea calcular?</label>
                <select
                  value={tipoCalculo}
                  onChange={(e) => setTipoCalculo(e.target.value)}
                  className="form-select"
                >
                  <option value="valor_presente">Valor Presente (VP)</option>
                  <option value="valor_futuro">Valor Futuro (VF)</option>
                  <option value="monto_anualidad">
                    Monto de la Anualidad (A)
                  </option>
                </select>
              </div>

              {tipoCalculo === "monto_anualidad" && (
                <div className="form-group form-group-full">
                  <label className="form-label">Calcular A partir de:</label>
                  <select
                    value={valorDestino}
                    onChange={(e) => setValorDestino(e.target.value)}
                    className="form-select"
                  >
                    <option value="valor_presente">Valor Presente (VP)</option>
                    <option value="valor_futuro">Valor Futuro (VF)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Datos de Entrada Card */}
        <div className="annuity-card">
          <div className="annuity-card-header">
            <h2 className="annuity-card-title">Datos de Entrada</h2>
          </div>

          <div className="annuity-card-content">
            <div className="form-grid form-grid-3col">
              <div className="form-group">
                <label className="form-label">
                  {tipoCalculo === "monto_anualidad"
                    ? valorDestino === "valor_presente"
                      ? "Valor Presente (VP)"
                      : "Valor Futuro (VF)"
                    : "Monto de la Anualidad (A)"}
                </label>
                <div className="input-wrapper">
                  <span className="input-prefix">$</span>
                  <input
                    type="number"
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    placeholder="Ej: 1000"
                    min="0"
                    className="form-input form-input-with-prefix"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tasa de Interés Anual (%)</label>
                <div className="input-wrapper">
                  <input
                    type="number"
                    value={tasaInteres}
                    onChange={(e) => setTasaInteres(e.target.value)}
                    placeholder="Ej: 5.5"
                    min="0"
                    step="0.1"
                    className="form-input form-input-with-suffix"
                  />
                  <span className="input-suffix">%</span>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Número de Periodos (años)</label>
                <input
                  type="number"
                  value={periodos}
                  onChange={(e) => setPeriodos(e.target.value)}
                  placeholder="Ej: 10"
                  min="1"
                  className="form-input"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="button-container">
          <button onClick={calcularAnualidad} className="btn btn-primary">
            Calcular
          </button>
          <button onClick={limpiarCampos} className="btn btn-secondary">
            Limpiar
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error">
            <div className="alert-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="alert-content">
              <div className="alert-text">{error}</div>
            </div>
          </div>
        )}

        {/* Success Alert */}
        {resultado !== null && (
          <div className="alert alert-success">
            <div className="alert-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="alert-content">
              <div className="alert-title">Resultado:</div>
              <div className="alert-text">
                {tipoCalculo === "valor_presente" &&
                  `Valor Presente (VP): $${resultado}`}
                {tipoCalculo === "valor_futuro" &&
                  `Valor Futuro (VF): $${resultado}`}
                {tipoCalculo === "monto_anualidad" &&
                  `Monto de la Anualidad (A): $${resultado}`}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Anualidades;
