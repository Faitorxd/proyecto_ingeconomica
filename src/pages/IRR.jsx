import React, { useState } from "react";
import CalculatorForm from "../components/CalculatorForm";

const IRR = () => {
  const [result, setResult] = useState(null);
  const [cashFlows, setCashFlows] = useState([{ period: 0, amount: "" }]);
  const [calculationType, setCalculationType] = useState("irr");

  const handleAddCashFlow = () => {
    setCashFlows([...cashFlows, { period: cashFlows.length, amount: "" }]);
  };

  const handleRemoveCashFlow = (index) => {
    if (cashFlows.length <= 1) return;
    const newCashFlows = [...cashFlows];
    newCashFlows.splice(index, 1);
    // Reindexar los períodos
    setCashFlows(newCashFlows.map((cf, i) => ({ ...cf, period: i })));
  };

  const handleCashFlowChange = (index, value) => {
    const newCashFlows = [...cashFlows];
    newCashFlows[index].amount = value;
    setCashFlows(newCashFlows);
  };

  // Función para calcular la TIR usando el método de Newton-Raphson
  const calculateIRR = (cashFlowsValues, guess = 0.1) => {
    const maxIterations = 100;
    const tolerance = 0.00001;
    let x = guess;

    for (let i = 0; i < maxIterations; i++) {
      const [f, fPrime] = calculateNPVAndDerivative(cashFlowsValues, x);

      if (Math.abs(f) < tolerance) {
        return x;
      }

      if (Math.abs(fPrime) < tolerance) {
        break;
      }

      x = x - f / fPrime;
    }

    // Si no converge, usar método de bisección como respaldo
    return calculateIRRWithBisection(cashFlowsValues);
  };

  const calculateNPVAndDerivative = (cashFlows, rate) => {
    let npv = 0;
    let derivative = 0;

    for (let t = 0; t < cashFlows.length; t++) {
      const value = cashFlows[t];
      npv += value / Math.pow(1 + rate, t);
      derivative += (-t * value) / Math.pow(1 + rate, t + 1);
    }

    return [npv, derivative];
  };

  const calculateIRRWithBisection = (cashFlows) => {
    let low = -0.99; // -100% (límite inferior)
    let high = 1; // 100% (límite superior)
    const maxIterations = 100;
    const tolerance = 0.00001;

    // Función para calcular NPV
    const npv = (rate) => {
      let result = 0;
      for (let t = 0; t < cashFlows.length; t++) {
        result += cashFlows[t] / Math.pow(1 + rate, t);
      }
      return result;
    };

    for (let i = 0; i < maxIterations; i++) {
      const mid = (low + high) / 2;
      const npvMid = npv(mid);

      if (Math.abs(npvMid) < tolerance) {
        return mid;
      }

      if (npvMid > 0) {
        low = mid;
      } else {
        high = mid;
      }
    }

    return (low + high) / 2;
  };

  const handleCalculate = () => {
    // Convertir los flujos de caja a números
    const cashFlowValues = cashFlows.map((cf) => parseFloat(cf.amount) || 0);

    // Verificar que haya al menos un flujo negativo (inversión inicial)
    const hasNegative = cashFlowValues.some((value) => value < 0);
    if (!hasNegative) {
      setResult(
        "Error: Debe haber al menos un flujo de caja negativo (inversión inicial)"
      );
      return;
    }

    // Verificar que haya al menos un flujo positivo
    const hasPositive = cashFlowValues.some((value) => value > 0);
    if (!hasPositive) {
      setResult("Error: Debe haber al menos un flujo de caja positivo");
      return;
    }

    try {
      const irr = calculateIRR(cashFlowValues);
      const irrPercent = (irr * 100).toFixed(2);

      // Interpretación de la TIR
      let interpretation = "";
      if (irr > 0.1) {
        interpretation = "Excelente inversión (TIR > 10%)";
      } else if (irr > 0.05) {
        interpretation = "Buena inversión (TIR > 5%)";
      } else if (irr > 0) {
        interpretation = "Inversión aceptable (TIR > 0%)";
      } else {
        interpretation = "Mala inversión (TIR < 0%)";
      }

      setResult(`TIR: ${irrPercent}% - ${interpretation}`);
    } catch (error) {
      setResult(
        "Error: No se pudo calcular la TIR. Verifique los flujos de caja."
      );
    }
  };

  const handleReset = () => {
    setCashFlows([{ period: 0, amount: "" }]);
    setResult(null);
  };

  return (
    <div className="irr-container">
      <div className="irr-wrapper">
        {/* Main Card */}
        <div className="irr-card">
          <h1 className="irr-title">Tasa Interna de Retorno (TIR)</h1>

          {/* Calculation Type */}
          <div className="form-section">
            <label className="form-label">Tipo de cálculo:</label>
            <select
              value={calculationType}
              onChange={(e) => setCalculationType(e.target.value)}
              className="form-select"
            >
              <option value="irr">Calcular TIR</option>
              <option value="comparison" disabled>
                Comparación de Proyectos (Próximamente)
              </option>
            </select>
          </div>

          {/* Cash Flows */}
          <div className="cash-flows-section">
            <h2 className="cash-flows-title">Flujos de Caja</h2>

            <div className="cash-flows-list">
              {cashFlows.map((cashFlow, index) => (
                <div key={index} className="cash-flow-item">
                  <div className="cash-flow-period">
                    <div className="cash-flow-period-label">Período</div>
                    <div className="cash-flow-period-text">{index}</div>
                  </div>
                  <div className="cash-flow-input-wrapper">
                    <span className="cash-flow-prefix">$</span>
                    <input
                      type="number"
                      value={cashFlow.amount}
                      onChange={(e) =>
                        handleCashFlowChange(index, e.target.value)
                      }
                      className="cash-flow-input"
                      placeholder={index === 0 ? "-1000000" : "500000"}
                    />
                  </div>
                  {cashFlows.length > 1 && (
                    <button
                      onClick={() => handleRemoveCashFlow(index)}
                      className="cash-flow-remove"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button onClick={handleAddCashFlow} className="add-period-btn">
              + Añadir Período
            </button>
          </div>

          {/* Buttons */}
          <div className="button-container">
            <button onClick={handleReset} className="btn btn-secondary">
              Limpiar
            </button>
            <button onClick={handleCalculate} className="btn btn-primary">
              Calcular TIR
            </button>
          </div>

          {/* Result */}
          {result && (
            <div
              className={`result-section ${
                result.includes("Error") ? "result-error" : "result-success"
              }`}
            >
              <h3 className="result-title">Resultado:</h3>
              <p className="result-text">{result}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IRR;
