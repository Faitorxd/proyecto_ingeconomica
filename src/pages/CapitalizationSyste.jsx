import { useState } from 'react';

export default function CapitalizationSystem() {
  const [capitalAmount, setCapitalAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [periods, setPeriods] = useState('');
  const [capitalizationType, setCapitalizationType] = useState('annual');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const calculateCapitalization = () => {
    setError('');
    setResults(null);

    const C = parseFloat(capitalAmount);
    const r = parseFloat(interestRate) / 100;
    const n = parseInt(periods);

    if (!C || !r || !n) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (C <= 0 || r < 0 || n <= 0) {
      setError('Los valores deben ser positivos');
      return;
    }

    let m;
    switch (capitalizationType) {
      case 'annual':
        m = 1;
        break;
      case 'semiannual':
        m = 2;
        break;
      case 'quarterly':
        m = 4;
        break;
      case 'monthly':
        m = 12;
        break;
      case 'daily':
        m = 365;
        break;
      default:
        m = 1;
    }

    const futureValue = C * Math.pow(1 + r / m, m * n);
    const interest = futureValue - C;

    setResults({
      capital: C.toFixed(2),
      rate: interestRate,
      periods: n,
      capitalization: capitalizationType,
      futureValue: futureValue.toFixed(2),
      interest: interest.toFixed(2),
      frequency: m,
    });
  };

  const resetForm = () => {
    setCapitalAmount('');
    setInterestRate('');
    setPeriods('');
    setCapitalizationType('annual');
    setResults(null);
    setError('');
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background-color: #f3f4f6;
        }

        .capitalization-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #f0f9ff 100%);
          padding: 32px 16px;
        }

        .capitalization-wrapper {
          max-width: 1280px;
          margin: 0 auto;
        }

        .capitalization-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .capitalization-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: #0c4a6e;
          margin-bottom: 16px;
        }

        .capitalization-subtitle {
          font-size: 1.125rem;
          color: #4b5563;
          max-width: 48rem;
          margin: 0 auto;
        }

        .capitalization-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          margin-bottom: 32px;
        }

        @media (min-width: 1024px) {
          .capitalization-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .capitalization-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          padding: 24px;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .form-space {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 8px;
        }

        .form-input,
        .form-select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          background: white;
          color: #111827;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .form-input:focus,
        .form-select:focus {
          outline: none;
          border-color: #0284c7;
          box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.1);
        }

        .form-input:hover,
        .form-select:hover {
          border-color: #9ca3af;
        }

        .form-select {
          cursor: pointer;
        }

        .button-container {
          display: flex;
          gap: 16px;
          padding-top: 16px;
        }

        .btn {
          flex: 1;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn:active {
          transform: scale(0.98);
        }

        .btn-primary {
          background: #0284c7;
          color: white;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .btn-primary:hover {
          background: #0369a1;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .btn-secondary {
          background: #e5e7eb;
          color: #1f2937;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .btn-secondary:hover {
          background: #d1d5db;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .info-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .info-text {
          color: #4b5563;
          line-height: 1.6;
        }

        .info-box {
          padding: 16px;
          border-radius: 8px;
          border-left: 4px solid;
        }

        .info-box-title {
          font-weight: 600;
          margin-bottom: 8px;
        }

        .info-types {
          background: #f0f9ff;
          border-color: #0284c7;
        }

        .info-types .info-box-title {
          color: #0c4a6e;
        }

        .types-list {
          list-style: disc;
          padding-left: 20px;
          font-size: 0.875rem;
          color: #4b5563;
        }

        .types-list li {
          margin-bottom: 8px;
        }

        .error-message {
          padding: 12px 16px;
          background: #fee2e2;
          border-left: 4px solid #dc2626;
          color: #dc2626;
          border-radius: 8px;
          font-size: 0.875rem;
          margin-bottom: 16px;
        }

        .results-section {
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          padding: 24px;
          margin-top: 32px;
        }

        .results-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .result-item {
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
          border-left: 4px solid #0284c7;
        }

        .result-label {
          font-size: 0.875rem;
          color: #6b7280;
          margin-bottom: 4px;
          font-weight: 500;
        }

        .result-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0284c7;
        }

        @media (max-width: 640px) {
          .capitalization-container {
            padding: 16px;
          }

          .capitalization-title {
            font-size: 1.5rem;
          }

          .capitalization-grid {
            gap: 16px;
          }

          .capitalization-card {
            padding: 16px;
          }

          .button-container {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }

          .results-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="capitalization-container">
        <div className="capitalization-wrapper">
          {/* Header */}
          <div className="capitalization-header">
            <h1 className="capitalization-title">Sistema de Capitalización</h1>
            <p className="capitalization-subtitle">
              Calcula el monto futuro considerando diferentes períodos de capitalización
            </p>
          </div>

          {/* Main Grid */}
          <div className="capitalization-grid">
            {/* Calculator Card */}
            <div className="capitalization-card">
              <h2 className="card-title">Calculadora</h2>

              {error && <div className="error-message">{error}</div>}

              <div className="form-space">
                <div className="form-group">
                  <label className="form-label">Capital inicial ($)</label>
                  <input
                    type="number"
                    value={capitalAmount}
                    onChange={(e) => setCapitalAmount(e.target.value)}
                    className="form-input"
                    placeholder="Ej: 10000"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Tasa de interés anual (%)</label>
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
                  <label className="form-label">Número de años</label>
                  <input
                    type="number"
                    value={periods}
                    onChange={(e) => setPeriods(e.target.value)}
                    className="form-input"
                    placeholder="Ej: 5"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Período de capitalización</label>
                  <select
                    value={capitalizationType}
                    onChange={(e) => setCapitalizationType(e.target.value)}
                    className="form-select"
                  >
                    <option value="annual">Anual</option>
                    <option value="semiannual">Semestral</option>
                    <option value="quarterly">Trimestral</option>
                    <option value="monthly">Mensual</option>
                    <option value="daily">Diario</option>
                  </select>
                </div>

                <div className="button-container">
                  <button onClick={calculateCapitalization} className="btn btn-primary">
                    Calcular
                  </button>
                  <button onClick={resetForm} className="btn btn-secondary">
                    Limpiar
                  </button>
                </div>
              </div>
            </div>

            {/* Information Card */}
            <div className="capitalization-card">
              <h2 className="card-title">Información</h2>

              <div className="info-section">
                <p className="info-text">
                  La capitalización es el proceso de acumulación de intereses, donde los intereses generados se suman al capital para producir nuevos intereses.
                </p>

                <div className="info-box info-types">
                  <div className="info-box-title">Tipos de Capitalización</div>
                  <ul className="types-list">
                    <li><strong>Anual:</strong> Intereses se capitalizan una vez al año</li>
                    <li><strong>Semestral:</strong> Intereses se capitalizan dos veces al año</li>
                    <li><strong>Trimestral:</strong> Intereses se capitalizan cuatro veces al año</li>
                    <li><strong>Mensual:</strong> Intereses se capitalizan doce veces al año</li>
                    <li><strong>Diaria:</strong> Intereses se capitalizan 365 veces al año</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          {results && (
            <div className="results-section">
              <h2 className="results-title">Resultados</h2>

              <div className="results-grid">
                <div className="result-item">
                  <div className="result-label">Capital Inicial</div>
                  <div className="result-value">${results.capital}</div>
                </div>

                <div className="result-item">
                  <div className="result-label">Tasa de Interés</div>
                  <div className="result-value">{results.rate}%</div>
                </div>

                <div className="result-item">
                  <div className="result-label">Período (años)</div>
                  <div className="result-value">{results.periods}</div>
                </div>

                <div className="result-item">
                  <div className="result-label">Capitalización</div>
                  <div className="result-value" style={{ fontSize: '1rem' }}>
                    {results.capitalization === 'annual' && 'Anual'}
                    {results.capitalization === 'semiannual' && 'Semestral'}
                    {results.capitalization === 'quarterly' && 'Trimestral'}
                    {results.capitalization === 'monthly' && 'Mensual'}
                    {results.capitalization === 'daily' && 'Diaria'}
                  </div>
                </div>

                <div className="result-item">
                  <div className="result-label">Interés Generado</div>
                  <div className="result-value">${results.interest}</div>
                </div>

                <div className="result-item">
                  <div className="result-label">Monto Futuro</div>
                  <div className="result-value">${results.futureValue}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}