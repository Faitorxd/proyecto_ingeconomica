import React, { useState, useEffect } from 'react';

const Inflation = () => {
  const [initialAmount, setInitialAmount] = useState('');
  const [inflationRate, setInflationRate] = useState('');
  const [years, setYears] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState('calculator');

  // Datos de ejemplo para la inflación histórica
  const historicalData = [
    { year: 2018, inflation: 3.18 },
    { year: 2019, inflation: 3.64 },
    { year: 2020, inflation: 1.94 },
    { year: 2021, inflation: 4.69 },
    { year: 2022, inflation: 8.00 },
    { year: 2023, inflation: 6.50 },
    { year: 2024, inflation: 4.20 },
  ];

  const calculateInflation = () => {
    if (!initialAmount || !inflationRate || !years) return;
    
    const amount = parseFloat(initialAmount);
    const rate = parseFloat(inflationRate) / 100;
    const numYears = parseInt(years);
    
    const calculatedResults = [];
    
    for (let i = 1; i <= numYears; i++) {
      const futureValue = amount * Math.pow(1 + rate, i);
      const purchasingPower = amount / Math.pow(1 + rate, i);
      const valueLost = futureValue - amount;
      const cumulativeInflation = (Math.pow(1 + rate, i) - 1) * 100;
      
      calculatedResults.push({
        year: i,
        futureValue: futureValue.toFixed(2),
        purchasingPower: purchasingPower.toFixed(2),
        valueLost: valueLost.toFixed(2),
        cumulativeInflation: cumulativeInflation.toFixed(2)
      });
    }
    
    setResults(calculatedResults);
    setShowResults(true);
  };

  const resetForm = () => {
    setInitialAmount('');
    setInflationRate('');
    setYears('');
    setResults([]);
    setShowResults(false);
  };

  // Efecto para inicializar datos de ejemplo
  useEffect(() => {
    // Establecer valores por defecto para demostración
    if (!initialAmount && !inflationRate && !years) {
      setInitialAmount('10000');
      setInflationRate('3.5');
      setYears('5');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-indigo-800 mb-4">Calculadora de Inflación</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calcula cómo la inflación afecta el poder adquisitivo de tu dinero a lo largo del tiempo.
          </p>
        </div>

        {/* Tabs de navegación */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            className={`py-3 px-6 font-medium text-lg ${activeTab === 'calculator' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('calculator')}
          >
            Calculadora
          </button>
          <button
            className={`py-3 px-6 font-medium text-lg ${activeTab === 'historical' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('historical')}
          >
            Datos Históricos
          </button>
          <button
            className={`py-3 px-6 font-medium text-lg ${activeTab === 'information' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('information')}
          >
            Información
          </button>
        </div>

        {activeTab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Panel de cálculo */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Calculadora de Inflación</h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Monto inicial ($)
                  </label>
                  <input
                    type="number"
                    value={initialAmount}
                    onChange={(e) => setInitialAmount(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Ej: 10000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tasa de inflación anual (%)
                  </label>
                  <input
                    type="number"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Ej: 3.5"
                    step="0.1"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Período (años)
                  </label>
                  <input
                    type="number"
                    value={years}
                    onChange={(e) => setYears(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Ej: 10"
                  />
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={calculateInflation}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                  >
                    Calcular
                  </button>
                  <button
                    onClick={resetForm}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition duration-200"
                  >
                    Limpiar
                  </button>
                </div>
              </div>
            </div>

            {/* Panel de información */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">¿Qué es la inflación?</h2>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  La inflación es el aumento generalizado y sostenido de los precios de bienes y servicios en una economía durante un período de tiempo.
                </p>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h3 className="font-medium text-blue-800 mb-2">Efectos de la inflación</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Reduce el poder adquisitivo del dinero</li>
                    <li>Aumenta el costo de vida</li>
                    <li>Impacta en el ahorro y la inversión</li>
                    <li>Puede afectar los tipos de interés</li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                  <h3 className="font-medium text-purple-800 mb-2">Cómo se calcula</h3>
                  <p className="text-sm">
                    La fórmula para calcular el valor futuro considerando la inflación es:
                  </p>
                  <p className="text-sm font-mono bg-white p-2 rounded mt-2">
                    Valor futuro = Valor actual × (1 + tasa de inflación)^número de años
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'historical' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Datos Históricos de Inflación</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium text-gray-700 mb-4">Inflación Anual (%)</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-3">
                    {historicalData.map((data, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-16 font-medium text-gray-700">{data.year}</div>
                        <div className="flex-1 h-6 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${Math.min(data.inflation * 10, 100)}%` }}
                          ></div>
                        </div>
                        <div className="w-16 text-right font-medium text-gray-700">{data.inflation}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-medium text-gray-700 mb-4">Proyección de Inflación</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-600 mb-4">
                    La inflación futura se proyecta en base a tendencias económicas y políticas monetarias.
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-700">2025</span>
                      <span className="font-medium text-gray-700">3.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">2026</span>
                      <span className="font-medium text-gray-700">3.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">2027</span>
                      <span className="font-medium text-gray-700">3.2%</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                  <h4 className="font-medium text-yellow-800 mb-2">Nota importante</h4>
                  <p className="text-sm text-yellow-700">
                    Las proyecciones de inflación son estimaciones y pueden variar significativamente según las condiciones económicas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'information' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Información sobre la Inflación</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium text-gray-700 mb-4">Causas de la Inflación</h3>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                    <h4 className="font-medium text-red-800 mb-2">Inflación por demanda</h4>
                    <p className="text-sm text-red-700">
                      Ocurre cuando la demanda de bienes y servicios supera la capacidad de producción.
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h4 className="font-medium text-blue-800 mb-2">Inflación por costos</h4>
                    <p className="text-sm text-blue-700">
                      Resulta del aumento en los costos de producción, que se transfiere a los precios.
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                    <h4 className="font-medium text-purple-800 mb-2">Inflación estructural</h4>
                    <p className="text-sm text-purple-700">
                      Causada por ineficiencias en la estructura económica de un país.
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-medium text-gray-700 mb-4">Cómo protegerse de la Inflación</h3>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                    <h4 className="font-medium text-green-800 mb-2">Inversiones</h4>
                    <p className="text-sm text-green-700">
                      Invertir en activos que suelen apreciarse con la inflación como bienes raíces o acciones.
                    </p>
                  </div>
                  
                  <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                    <h4 className="font-medium text-indigo-800 mb-2">Ahorro indexado</h4>
                    <p className="text-sm text-indigo-700">
                      Utilizar instrumentos de ahorro que se ajustan por inflación como los bonos indexados.
                    </p>
                  </div>
                  
                  <div className="bg-teal-50 p-4 rounded-lg border border-teal-100">
                    <h4 className="font-medium text-teal-800 mb-2">Diversificación</h4>
                    <p className="text-sm text-teal-700">
                      Diversificar las inversiones en diferentes activos y monedas para reducir el riesgo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resultados */}
        {showResults && activeTab === 'calculator' && (
          <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Resultados</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Año</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor futuro</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poder adquisitivo</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor perdido</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inflación acumulada</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {results.map((result, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{result.year}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${result.futureValue}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">${result.purchasingPower}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600">${result.valueLost}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600">{result.cumulativeInflation}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
              <p className="text-yellow-800 text-sm">
                <span className="font-medium">Nota:</span> El valor futuro muestra cuánto necesitarías en el futuro para tener el mismo poder adquisitivo que tu monto inicial hoy.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inflation;