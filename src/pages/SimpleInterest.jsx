// pages/SimpleInterest.js
import React, { useState } from "react";
import CalculatorForm from "../components/CalculatorForm";
import { calculateSimpleInterest } from "../utils/calculations";

const SimpleInterest = () => {
  const [result, setResult] = useState(null);
  const [calculationType, setCalculationType] = useState("futureValue");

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
        placeholder: "2",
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
        placeholder: "1100.00",
      },
      {
        name: "time",
        label: "Tiempo (años)",
        type: "number",
        required: true,
        min: 0,
        placeholder: "2",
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
        placeholder: "1100.00",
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
    ],
  };

  const handleCalculate = (values) => {
    const result = calculateSimpleInterest(calculationType, values);
    setResult(result);
  };

  return (
    <div className="calculator-container">
      <div className="calculator-wrapper">
        <div className="calculator-card">
          <h1 className="calculator-title">Interés Simple</h1>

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

          <CalculatorForm
            fields={fieldsConfig[calculationType]}
            onCalculate={handleCalculate}
            buttonText="Calcular Interés Simple"
          />

          {result && (
            <div className="result-box">
              <h3 className="result-title">Resultado:</h3>
              <p className="result-text">{result}</p>
            </div>
          )}
        </div>

        <div className="info-card">
          <h2 className="info-title">Información sobre Interés Simple</h2>
          <p className="info-text">
            El interés simple es una forma de calcular el interés sobre un
            capital inicial durante un período de tiempo, donde los intereses no
            se acumulan al capital para generar más intereses.
          </p>
          <p className="info-text">
            Fórmula: <span className="formula-text">I = P × r × t</span> donde P
            es el capital principal, r es la tasa de interés anual y t es el
            tiempo en años.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimpleInterest;
