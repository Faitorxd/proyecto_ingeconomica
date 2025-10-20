import React, { useState } from "react";

const TasaInteres = () => {
  const [capitalInicial, setCapitalInicial] = useState("");
  const [interesGenerado, setInteresGenerado] = useState("");
  const [tiempo, setTiempo] = useState("");
  const [unidadTiempo, setUnidadTiempo] = useState("años");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const calcularTasaInteres = () => {
    if (!capitalInicial || !interesGenerado || !tiempo) {
      setError("Por favor, complete todos los campos.");
      return;
    }

    const capitalInicialNum = parseFloat(capitalInicial);
    const interesGeneradoNum = parseFloat(interesGenerado);
    const tiempoNum = parseFloat(tiempo);

    if (capitalInicialNum <= 0 || interesGeneradoNum <= 0 || tiempoNum <= 0) {
      setError("Todos los valores deben ser mayores a cero.");
      return;
    }

    setError("");

    // Fórmula: Tasa = (Interés Generado / (Capital Inicial * Tiempo)) * 100
    const tasa = (interesGeneradoNum / (capitalInicialNum * tiempoNum)) * 100;

    setResultado(tasa);
  };

  const limpiarFormulario = () => {
    setCapitalInicial("");
    setInteresGenerado("");
    setTiempo("");
    setResultado(null);
    setError("");
  };

  return (
    <div className="calculator-container">
        <div className="calculator-wrapper">
          {/* Header */}
          <div className="calculator-header">
            <h1 className="calculator-title">Calculadora de Tasa de Interés</h1>
            <p className="calculator-subtitle">
              Calcula la tasa de interés basada en el interés generado
            </p>
          </div>

          {/* Calculadora Card */}
          <div className="calculator-card">
            <div className="calculator-card-header">
              <h2 className="calculator-card-title">Ingresa los datos</h2>
            </div>

            <div className="calculator-card-content">
              {/* Capital Inicial */}
              <div className="form-group">
                <label className="form-label">
                  Capital Inicial (C) <span className="required-mark">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-prefix">$</span>
                  <input
                    type="number"
                    value={capitalInicial}
                    onChange={(e) => setCapitalInicial(e.target.value)}
                    placeholder="Ingrese el capital inicial"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Interés Generado */}
              <div className="form-group">
                <label className="form-label">
                  Interés Generado (I) <span className="required-mark">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-prefix">$</span>
                  <input
                    type="number"
                    value={interesGenerado}
                    onChange={(e) => setInteresGenerado(e.target.value)}
                    placeholder="Ingrese el interés generado"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Tiempo */}
              <div className="form-group">
                <label className="form-label">
                  Tiempo (t) <span className="required-mark">*</span>
                </label>
                <div className="time-container">
                  <input
                    type="number"
                    value={tiempo}
                    onChange={(e) => setTiempo(e.target.value)}
                    placeholder="Ingrese el tiempo"
                    className="form-input"
                  />
                  <select
                    value={unidadTiempo}
                    onChange={(e) => setUnidadTiempo(e.target.value)}
                    className="form-select"
                  >
                    <option value="dias">Días</option>
                    <option value="meses">Meses</option>
                    <option value="años">Años</option>
                  </select>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {/* Buttons */}
              <div className="button-container">
                <button
                  onClick={calcularTasaInteres}
                  className="btn btn-submit"
                >
                  Calcular Tasa
                </button>
                <button
                  onClick={limpiarFormulario}
                  className="btn btn-reset"
                >
                  Limpiar
                </button>
              </div>
            </div>

            {/* Resultado */}
            {resultado !== null && (
              <div className="result-section">
                <h3 className="result-title">Resultado</h3>
                <div className="result-box">
                  <div className="result-value">
                    <p className="result-number">
                      {resultado.toFixed(2)}%
                    </p>
                    <p className="result-period">
                      por {unidadTiempo}
                    </p>
                  </div>
                  <div className="formula-box">
                    <p className="formula-label">
                      Fórmula utilizada:
                    </p>
                    <p className="formula-text">
                      i = (I / (C × t)) × 100
                    </p>
                    <p className="formula-note">
                      Donde: I = Interés generado, C = Capital inicial, t = Tiempo
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Info Card */}
          <div className="info-card">
            <h2 className="info-title">¿Cómo usar esta calculadora?</h2>
            <div className="info-content">
              <p className="info-paragraph">
                <span className="info-label">Capital Inicial (C):</span> Es el monto de dinero invertido inicialmente.
              </p>
              <p className="info-paragraph">
                <span className="info-label">Interés Generado (I):</span> Es la ganancia obtenida sobre el capital invertido.
              </p>
              <p className="info-paragraph">
                <span className="info-label">Tiempo (t):</span> El período durante el cual se generó el interés, puede ser en días, meses o años.
              </p>
              <p className="info-note">
                <strong>Nota:</strong> La fórmula calcula el porcentaje de interés basado en el capital inicial y el período de tiempo especificado.
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

export default TasaInteres;
