import React, { useState } from "react";

const ArithmeticGradient = () => {
  const [initialPayment, setInitialPayment] = useState("");
  const [gradientAmount, setGradientAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [periods, setPeriods] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const calculateGradient = () => {
    if (!initialPayment || !gradientAmount || !interestRate || !periods) return;

    const A = parseFloat(initialPayment);
    const G = parseFloat(gradientAmount);
    const i = parseFloat(interestRate) / 100;
    const n = parseInt(periods);

    const calculatedResults = [];
    let totalPresentValue = 0;

    for (let year = 1; year <= n; year++) {
      const payment = A + G * (year - 1);
      const presentValue = payment / Math.pow(1 + i, year);
      totalPresentValue += presentValue;

      calculatedResults.push({
        year,
        payment: payment.toFixed(2),
        presentValue: presentValue.toFixed(2),
        cumulativeValue: totalPresentValue.toFixed(2),
      });
    }

    setResults(calculatedResults);
    setShowResults(true);
  };

  const resetForm = () => {
    setInitialPayment("");
    setGradientAmount("");
    setInterestRate("");
    setPeriods("");
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="arithmetic-container">
      <div className="arithmetic-wrapper">
        {/* Header */}
        <div className="arithmetic-header">
          <h1 className="arithmetic-title">Gradiente Aritmético</h1>
          <p className="arithmetic-subtitle">
            Calcula el valor presente y futuro de una serie de pagos que
            aumentan en una cantidad constante
          </p>
        </div>

        {/* Main Grid */}
        <div className="arithmetic-grid">
          {/* Calculator Card */}
          <div className="arithmetic-card">
            <h2 className="card-title">Calculadora</h2>

            <div className="form-space">
              <div className="form-group">
                <label className="form-label">Pago inicial ($)</label>
                <input
                  type="number"
                  value={initialPayment}
                  onChange={(e) => setInitialPayment(e.target.value)}
                  className="form-input"
                  placeholder="Ej: 1000"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Monto del gradiente ($)</label>
                <input
                  type="number"
                  value={gradientAmount}
                  onChange={(e) => setGradientAmount(e.target.value)}
                  className="form-input"
                  placeholder="Ej: 100"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tasa de interés (%)</label>
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="form-input"
                  placeholder="Ej: 5"
                  step="0.1"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Número de períodos</label>
                <input
                  type="number"
                  value={periods}
                  onChange={(e) => setPeriods(e.target.value)}
                  className="form-input"
                  placeholder="Ej: 10"
                />
              </div>

              <div className="button-container">
                <button onClick={calculateGradient} className="btn btn-primary">
                  Calcular
                </button>
                <button onClick={resetForm} className="btn btn-secondary">
                  Limpiar
                </button>
              </div>
            </div>
          </div>

          {/* Information Card */}
          <div className="arithmetic-card">
            <h2 className="card-title">Información</h2>

            <div className="info-section">
              <p className="info-text">
                Un gradiente aritmético es una serie de flujos de efectivo que
                aumenta o disminuye en una cantidad constante cada período.
              </p>

              <div className="info-box formula-box">
                <div className="info-box-title">Fórmula</div>
                <div className="formula-code">
                  P = A(P/A, i%, n) + G(P/G, i%, n)
                </div>
                <div className="formula-note">
                  Donde P es el valor presente, A es el pago inicial, G es el
                  gradiente, i es la tasa de interés y n es el número de
                  períodos.
                </div>
              </div>

              <div className="info-box applications-box">
                <div className="info-box-title">Aplicaciones</div>
                <ul className="applications-list">
                  <li>Planificación de gastos crecientes</li>
                  <li>Proyección de ingresos con aumentos constantes</li>
                  <li>Análisis de costos de mantenimiento</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {showResults && (
          <div className="results-section">
            <h2 className="results-title">Resultados</h2>

            <div className="table-wrapper">
              <table className="results-table">
                <thead className="table-header">
                  <tr>
                    <th>Período</th>
                    <th>Pago</th>
                    <th>Valor Presente</th>
                    <th>Valor Acumulado</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {results.map((result, index) => (
                    <tr key={index}>
                      <td>{result.year}</td>
                      <td>${result.payment}</td>
                      <td>${result.presentValue}</td>
                      <td>${result.cumulativeValue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="total-box">
              <p className="total-text">
                <strong>Valor presente total:</strong> $
                {results.length > 0
                  ? results[results.length - 1].cumulativeValue
                  : "0.00"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default ArithmeticGradient;
