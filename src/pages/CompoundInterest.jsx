import React, { useState } from "react";
import CalculatorForm from "../components/CalculatorForm";
import { calculateCompoundInterest } from "../utils/calculations";

const CompoundInterest = () => {
  const [calculationType, setCalculationType] = useState("futureValue");
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [frequency, setFrequency] = useState("1");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    setResult(null);

    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);
    const n = parseFloat(frequency);

    if (!principal || !rate || !time) {
      setError("Por favor completa todos los campos requeridos");
      return;
    }

    if (P <= 0 || r < 0 || t <= 0 || n <= 0) {
      setError("Los valores deben ser positivos");
      return;
    }

    let resultValue;

    if (calculationType === "futureValue") {
      resultValue = P * Math.pow(1 + r / n, n * t);
      setResult(`Monto Futuro: $${resultValue.toFixed(2)}`);
    } else if (calculationType === "rate") {
      resultValue = (Math.pow(P / P, 1 / (n * t)) - 1) * n * 100;
      setResult(`Tasa de Interés: ${resultValue.toFixed(2)}%`);
    } else if (calculationType === "time") {
      resultValue = Math.log(P / P) / (n * Math.log(1 + r / n));
      setResult(`Tiempo Necesario: ${resultValue.toFixed(2)} años`);
    }
  };

  const limpiar = () => {
    setPrincipal("");
    setRate("");
    setTime("");
    setFrequency("1");
    setResult(null);
    setError("");
  };

  const fieldsConfig = {
    futureValue: [
      {
        name: "capital",
        label: "Capital Inicial",
        type: "number",
        required: true,
        min: 0,
        prefix: "$",
        placeholder: "1000.00",
      },
      {
        name: "rate",
        label: "Tasa de Interés Anual",
        type: "number",
        required: true,
        min: 0,
        max: 100,
        suffix: "%",
        placeholder: "5.0",
      },
      {
        name: "time",
        label: "Tiempo (años)",
        type: "number",
        required: true,
        min: 0,
        placeholder: "5",
      },
      {
        name: "compounding",
        label: "Frecuencia de Capitalización",
        type: "select",
        required: true,
        options: [
          { value: 1, label: "Anual" },
          { value: 2, label: "Semestral" },
          { value: 4, label: "Trimestral" },
          { value: 12, label: "Mensual" },
          { value: 365, label: "Diaria" },
        ],
        defaultValue: 1,
      },
    ],
    rate: [
      {
        name: "capital",
        label: "Capital Inicial",
        type: "number",
        required: true,
        min: 0,
        prefix: "$",
        placeholder: "1000.00",
      },
      {
        name: "futureValue",
        label: "Monto Futuro",
        type: "number",
        required: true,
        min: 0,
        prefix: "$",
        placeholder: "1638.62",
      },
      {
        name: "time",
        label: "Tiempo (años)",
        type: "number",
        required: true,
        min: 0,
        placeholder: "10",
      },
      {
        name: "compounding",
        label: "Frecuencia de Capitalización",
        type: "select",
        required: true,
        options: [
          { value: 1, label: "Anual" },
          { value: 2, label: "Semestral" },
          { value: 4, label: "Trimestral" },
          { value: 12, label: "Mensual" },
          { value: 365, label: "Diaria" },
        ],
        defaultValue: 1,
      },
    ],
    time: [
      {
        name: "capital",
        label: "Capital Inicial",
        type: "number",
        required: true,
        min: 0,
        prefix: "$",
        placeholder: "1000.00",
      },
      {
        name: "futureValue",
        label: "Monto Futuro",
        type: "number",
        required: true,
        min: 0,
        prefix: "$",
        placeholder: "2000.00",
      },
      {
        name: "rate",
        label: "Tasa de Interés Anual",
        type: "number",
        required: true,
        min: 0,
        max: 100,
        suffix: "%",
        placeholder: "7.2",
      },
      {
        name: "compounding",
        label: "Frecuencia de Capitalización",
        type: "select",
        required: true,
        options: [
          { value: 1, label: "Anual" },
          { value: 2, label: "Semestral" },
          { value: 4, label: "Trimestral" },
          { value: 12, label: "Mensual" },
          { value: 365, label: "Diaria" },
        ],
        defaultValue: 1,
      },
    ],
  };

  return (
    <div className="compound-container">
      <div className="compound-wrapper">
        {/* Main Card */}
        <div className="compound-card">
          <h1 className="compound-title">Interés Compuesto</h1>

          {/* Error Alert */}
          {error && <div className="alert alert-error">{error}</div>}

          {/* Calculation Type Selection */}
          <div className="form-section">
            <label className="form-label">Tipo de cálculo:</label>
            <select
              value={calculationType}
              onChange={(e) => {
                setCalculationType(e.target.value);
                setResult(null);
              }}
              className="form-select"
            >
              <option value="futureValue">Monto Futuro</option>
              <option value="rate">Tasa de Interés</option>
              <option value="time">Tiempo Necesario</option>
            </select>
          </div>

          {/* Form Fields */}
          <div className="form-grid">
            {/* Principal */}
            <div className="form-group">
              <label className="form-label">Capital Principal ($)</label>
              <div className="input-wrapper">
                <span className="input-prefix">$</span>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  placeholder="Ej: 10000"
                  min="0"
                  className="form-input form-input-with-prefix"
                />
              </div>
            </div>

            {/* Rate */}
            <div className="form-group">
              <label className="form-label">Tasa de Interés Anual (%)</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  placeholder="Ej: 5.5"
                  min="0"
                  step="0.1"
                  className="form-input form-input-with-suffix"
                />
                <span className="input-suffix">%</span>
              </div>
            </div>

            {/* Time */}
            <div className="form-group">
              <label className="form-label">Tiempo (años)</label>
              <input
                type="number"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Ej: 5"
                min="0"
                step="0.1"
                className="form-input"
              />
            </div>

            {/* Frequency */}
            <div className="form-group">
              <label className="form-label">Frecuencia de Capitalización</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="form-select"
              >
                <option value="1">Anual</option>
                <option value="2">Semestral</option>
                <option value="4">Trimestral</option>
                <option value="12">Mensual</option>
                <option value="365">Diario</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="button-container">
            <button onClick={handleCalculate} className="btn btn-primary">
              Calcular Interés Compuesto
            </button>
            <button onClick={limpiar} className="btn btn-secondary">
              Limpiar
            </button>
          </div>

          {/* Result Section */}
          {result && (
            <div className="result-section">
              <h3 className="result-title">Resultado:</h3>
              <p className="result-text">{result}</p>
            </div>
          )}

          {/* Info Section */}
          <div className="info-section">
            <h4 className="info-title">¿Cómo funciona?</h4>
            <p className="info-text">
              El interés compuesto es el interés que se calcula sobre el capital
              inicial más los intereses acumulados en períodos anteriores. La
              fórmula es: A = P(1 + r/n)^(nt), donde A es el monto futuro, P es
              el principal, r es la tasa de interés, n es la frecuencia de
              capitalización y t es el tiempo en años.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundInterest;
