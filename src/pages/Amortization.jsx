import React, { useState } from "react";
import AmortizationTable from "../components/AmortizationTable";

const Amortization = () => {
  const [calculated, setCalculated] = useState(false);
  const [amortizationTable, setAmortizationTable] = useState([]);
  const [loanData, setLoanData] = useState({
    amount: "",
    interestRate: "",
    periods: "",
    method: "french",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoanData({
      ...loanData,
      [name]: value,
    });
  };

  const calculateAmortization = (e) => {
    e.preventDefault();

    const P = parseFloat(loanData.amount);
    const r = parseFloat(loanData.interestRate) / 100 / 12;
    const n = parseInt(loanData.periods);
    const method = loanData.method;

    let table = [];

    if (method === "french") {
      const monthlyPayment =
        (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      let balance = P;

      for (let i = 1; i <= n; i++) {
        const interest = balance * r;
        const principal = monthlyPayment - interest;
        balance -= principal;

        table.push({
          period: i,
          payment: monthlyPayment,
          principal: principal,
          interest: interest,
          balance: Math.max(0, balance),
        });
      }
    } else if (method === "german") {
      const principalPayment = P / n;
      let balance = P;

      for (let i = 1; i <= n; i++) {
        const interest = balance * r;
        const payment = principalPayment + interest;
        balance -= principalPayment;

        table.push({
          period: i,
          payment: payment,
          principal: principalPayment,
          interest: interest,
          balance: Math.max(0, balance),
        });
      }
    } else if (method === "american") {
      const monthlyInterest = P * r;

      for (let i = 1; i <= n; i++) {
        if (i < n) {
          table.push({
            period: i,
            payment: monthlyInterest,
            principal: 0,
            interest: monthlyInterest,
            balance: P,
          });
        } else {
          table.push({
            period: i,
            payment: P + monthlyInterest,
            principal: P,
            interest: monthlyInterest,
            balance: 0,
          });
        }
      }
    }

    setAmortizationTable(table);
    setCalculated(true);
  };

  const resetCalculation = () => {
    setCalculated(false);
    setAmortizationTable([]);
    setLoanData({
      amount: "",
      interestRate: "",
      periods: "",
      method: "french",
    });
  };

  const totalPayment =
    amortizationTable.reduce((acc, row) => acc + row.payment, 0) || 0;
  const totalInterest =
    amortizationTable.reduce((acc, row) => acc + row.interest, 0) || 0;

  return (
    <div className="amortization-container">
      <div className="amortization-wrapper">
        {/* Main Card */}
        <div className="amortization-card">
          <h1 className="amortization-title">Sistemas de Amortización</h1>

          {!calculated ? (
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Monto del Préstamo</label>
                <div className="input-wrapper">
                  <span className="input-prefix">$</span>
                  <input
                    type="number"
                    name="amount"
                    value={loanData.amount}
                    onChange={handleInputChange}
                    className="form-input form-input-with-prefix"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tasa de Interés Anual (%)</label>
                <div className="input-wrapper">
                  <span className="input-prefix">%</span>
                  <input
                    type="number"
                    name="interestRate"
                    value={loanData.interestRate}
                    onChange={handleInputChange}
                    step="0.01"
                    className="form-input form-input-with-prefix"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Plazo (Meses)</label>
                <input
                  type="number"
                  name="periods"
                  value={loanData.periods}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="12"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Método de Amortización</label>
                <select
                  name="method"
                  value={loanData.method}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="french">Francés (Cuota Constante)</option>
                  <option value="german">
                    Alemán (Amortización Constante)
                  </option>
                  <option value="american">Americano (Pago Final)</option>
                </select>
              </div>

              <div className="button-wrapper">
                <button
                  onClick={calculateAmortization}
                  className="btn btn-primary"
                >
                  Calcular Amortización
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="results-header">
                <h2 className="results-title">
                  Tabla de Amortización - Método{" "}
                  {loanData.method === "french"
                    ? "Francés"
                    : loanData.method === "german"
                    ? "Alemán"
                    : "Americano"}
                </h2>
                <button onClick={resetCalculation} className="btn-secondary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="btn-icon"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Nueva Simulación
                </button>
              </div>

              <div className="summary-section">
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Monto del préstamo</span>
                    <span className="summary-value">
                      ${parseFloat(loanData.amount).toLocaleString()}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Tasa de interés anual</span>
                    <span className="summary-value">
                      {loanData.interestRate}%
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Plazo</span>
                    <span className="summary-value">
                      {loanData.periods} meses
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Pago total</span>
                    <span className="summary-value">
                      $
                      {totalPayment.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Interés total</span>
                    <span className="summary-value">
                      $
                      {totalInterest.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="table-wrapper">
                <table className="amortization-table">
                  <thead className="table-header">
                    <tr>
                      <th>Período</th>
                      <th>Cuota</th>
                      <th>Capital</th>
                      <th>Interés</th>
                      <th>Saldo</th>
                    </tr>
                  </thead>
                  <tbody className="table-body">
                    {amortizationTable.map((row, index) => (
                      <tr key={index}>
                        <td>{row.period}</td>
                        <td>
                          $
                          {row.payment.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td>
                          $
                          {row.principal.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td>
                          $
                          {row.interest.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td>
                          $
                          {row.balance.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Info Card */}
        <div className="amortization-card">
          <h2 className="info-title">
            Información sobre los métodos de amortización
          </h2>

          <div className="info-grid">
            <div className="info-card">
              <h3 className="info-card-title">Método Francés</h3>
              <p className="info-card-text">
                También conocido como cuota constante. La cuota se mantiene
                igual durante todo el plazo, pero la composición entre intereses
                y capital varía.
              </p>
            </div>

            <div className="info-card">
              <h3 className="info-card-title">Método Alemán</h3>
              <p className="info-card-text">
                La amortización de capital es constante en cada período, por lo
                que las cuotas son decrecientes ya que los intereses se calculan
                sobre saldos.
              </p>
            </div>

            <div className="info-card">
              <h3 className="info-card-title">Método Americano</h3>
              <p className="info-card-text">
                Se pagan solo intereses durante el plazo del préstamo y el
                capital se paga íntegramente al vencimiento en una sola cuota.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Amortization;
