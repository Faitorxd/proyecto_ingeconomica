import React, { useState } from 'react';
import CalculatorForm from '../components/CalculatorForm';

const InvestmentAlternatives = () => {
  const [results, setResults] = useState(null);
  const [comparisonMethod, setComparisonMethod] = useState('npv');
  const [projects, setProjects] = useState([
    { id: 1, name: 'Proyecto A', cashFlows: [{ period: 0, amount: '' }, { period: 1, amount: '' }] },
    { id: 2, name: 'Proyecto B', cashFlows: [{ period: 0, amount: '' }, { period: 1, amount: '' }] }
  ]);
  const [discountRate, setDiscountRate] = useState('10');

  // Agregar nuevo proyecto
  const addProject = () => {
    const newId = projects.length + 1;
    setProjects([
      ...projects,
      { 
        id: newId, 
        name: `Proyecto ${String.fromCharCode(64 + newId)}`, 
        cashFlows: [{ period: 0, amount: '' }, { period: 1, amount: '' }] 
      }
    ]);
  };

  // Eliminar proyecto
  const removeProject = (id) => {
    if (projects.length <= 2) return; // Mínimo 2 proyectos
    setProjects(projects.filter(project => project.id !== id));
  };

  // Actualizar nombre del proyecto
  const updateProjectName = (id, name) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, name } : project
    ));
  };

  // Agregar flujo de caja a un proyecto
  const addCashFlow = (projectId) => {
    setProjects(projects.map(project => {
      if (project.id === projectId) {
        const newPeriod = project.cashFlows.length;
        return {
          ...project,
          cashFlows: [...project.cashFlows, { period: newPeriod, amount: '' }]
        };
      }
      return project;
    }));
  };

  // Eliminar flujo de caja de un proyecto
  const removeCashFlow = (projectId, period) => {
    setProjects(projects.map(project => {
      if (project.id === projectId && project.cashFlows.length > 2) {
        return {
          ...project,
          cashFlows: project.cashFlows.filter(cf => cf.period !== period)
            .map((cf, idx) => ({ ...cf, period: idx }))
        };
      }
      return project;
    }));
  };

  // Actualizar valor de flujo de caja
  const updateCashFlow = (projectId, period, amount) => {
    setProjects(projects.map(project => {
      if (project.id === projectId) {
        return {
          ...project,
          cashFlows: project.cashFlows.map(cf => 
            cf.period === period ? { ...cf, amount } : cf
          )
        };
      }
      return project;
    }));
  };

  // Calcular VPN
  const calculateNPV = (cashFlows, rate) => {
    let npv = 0;
    for (let i = 0; i < cashFlows.length; i++) {
      const amount = parseFloat(cashFlows[i].amount) || 0;
      npv += amount / Math.pow(1 + rate / 100, i);
    }
    return npv;
  };

  // Calcular TIR (método simplificado)
  const calculateIRR = (cashFlows) => {
    // Implementación simplificada para ejemplo
    // En una aplicación real se usaría un método numérico como Newton-Raphson
    let low = -0.99;
    let high = 1;
    const maxIterations = 100;
    
    const npv = (rate) => {
      let result = 0;
      for (let i = 0; i < cashFlows.length; i++) {
        const amount = parseFloat(cashFlows[i].amount) || 0;
        result += amount / Math.pow(1 + rate, i);
      }
      return result;
    };
    
    for (let i = 0; i < maxIterations; i++) {
      const mid = (low + high) / 2;
      const npvMid = npv(mid);
      
      if (Math.abs(npvMid) < 0.0001) {
        return mid * 100;
      }
      
      if (npvMid > 0) {
        low = mid;
      } else {
        high = mid;
      }
    }
    
    return ((low + high) / 2) * 100;
  };

  // Calcular período de recuperación
  const calculatePaybackPeriod = (cashFlows) => {
    let cumulativeCashFlow = 0;
    let paybackPeriod = 0;
    let initialInvestment = Math.abs(parseFloat(cashFlows[0].amount) || 0);
    
    for (let i = 0; i < cashFlows.length; i++) {
      const amount = parseFloat(cashFlows[i].amount) || 0;
      cumulativeCashFlow += amount;
      
      if (cumulativeCashFlow >= 0 && i > 0) {
        // Interpolación para mayor precisión
        const prevCumulative = cumulativeCashFlow - amount;
        const fraction = (initialInvestment - prevCumulative) / amount;
        paybackPeriod = i - 1 + fraction;
        break;
      }
    }
    
    return paybackPeriod;
  };

  // Evaluar proyectos
  const evaluateProjects = () => {
    const rate = parseFloat(discountRate) / 100 || 0.1;
    
    const projectResults = projects.map(project => {
      const npv = calculateNPV(project.cashFlows, rate * 100);
      const irr = calculateIRR(project.cashFlows);
      const payback = calculatePaybackPeriod(project.cashFlows);
      
      return {
        id: project.id,
        name: project.name,
        npv,
        irr,
        payback,
        recommended: false
      };
    });
    
    // Determinar qué proyecto es recomendado según el método seleccionado
    if (projectResults.length > 0) {
      if (comparisonMethod === 'npv') {
        const bestNPV = Math.max(...projectResults.map(p => p.npv));
        projectResults.forEach(p => {
          p.recommended = p.npv === bestNPV && p.npv > 0;
        });
      } else if (comparisonMethod === 'irr') {
        const bestIRR = Math.max(...projectResults.map(p => p.irr));
        projectResults.forEach(p => {
          p.recommended = p.irr === bestIRR && p.irr > rate * 100;
        });
      } else if (comparisonMethod === 'payback') {
        const bestPayback = Math.min(...projectResults.map(p => p.payback));
        projectResults.forEach(p => {
          p.recommended = p.payback === bestPayback;
        });
      }
    }
    
    setResults(projectResults);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-blue-900 mb-6">Evaluación de Alternativas de Inversión</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tasa de Descuento:
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={discountRate}
                  onChange={(e) => setDiscountRate(e.target.value)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 pr-12"
                  placeholder="10"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
                  %
                </span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Método de Comparación:
              </label>
              <select
                value={comparisonMethod}
                onChange={(e) => setComparisonMethod(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="npv">Valor Presente Neto (VPN)</option>
                <option value="irr">Tasa Interna de Retorno (TIR)</option>
                <option value="payback">Período de Recuperación</option>
              </select>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Proyectos de Inversión</h2>
              <button
                onClick={addProject}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
              >
                + Añadir Proyecto
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <div key={project.id} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-3">
                    <input
                      type="text"
                      value={project.name}
                      onChange={(e) => updateProjectName(project.id, e.target.value)}
                      className="bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none font-medium"
                    />
                    {projects.length > 2 && (
                      <button
                        onClick={() => removeProject(project.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    {project.cashFlows.map(cashFlow => (
                      <div key={cashFlow.period} className="flex items-center space-x-2">
                        <span className="text-sm w-16">Año {cashFlow.period}</span>
                        <div className="relative flex-1">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                            $
                          </span>
                          <input
                            type="number"
                            value={cashFlow.amount}
                            onChange={(e) => updateCashFlow(project.id, cashFlow.period, e.target.value)}
                            className="pl-8 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            placeholder={cashFlow.period === 0 ? "Inversión inicial" : "Flujo de caja"}
                          />
                        </div>
                        {project.cashFlows.length > 2 && (
                          <button
                            onClick={() => removeCashFlow(project.id, cashFlow.period)}
                            className="text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    
                    <button
                      onClick={() => addCashFlow(project.id)}
                      className="text-sm text-blue-600 hover:text-blue-800 mt-2"
                    >
                      + Añadir año
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={evaluateProjects}
              className="px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Evaluar Proyectos
            </button>
          </div>
          
          {results && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-blue-900 mb-4">Resultados de la Evaluación</h2>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Proyecto
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        VPN
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        TIR
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Período de Recup. (años)
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Recomendación
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {results.map(project => (
                      <tr key={project.id} className={project.recommended ? 'bg-green-50' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {project.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${project.npv.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {project.irr.toFixed(2)}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {project.payback.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {project.recommended ? (
                            <span className="text-green-600">Recomendado</span>
                          ) : (
                            <span className="text-gray-500">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Interpretación de resultados:</h3>
                <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                  <li><strong>VPN &gt; 0:</strong> El proyecto genera valor</li>
                  <li><strong>TIR &gt; Tasa de descuento:</strong> El proyecto es rentable</li>
                  <li><strong>Período de recuperación más corto:</strong> Menor riesgo</li>
                  <li>El proyecto recomendado se selecciona según el método de comparación elegido</li>
                </ul>
              </div>
            </div>
          )}
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">Métodos de Evaluación de Inversiones</h2>
          
          <div className="prose prose-blue max-w-none">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Valor Presente Neto (VPN)</h3>
                <p className="text-sm text-gray-600">
                  Representa el valor actual de todos los flujos de caja futuros de una inversión, 
                  descontados a una tasa específica. Un VPN positivo indica que la inversión es rentable.
                </p>
                <div className="bg-white p-3 rounded-md mt-2">
                  <code className="text-xs font-mono">
                    VPN = Σ [FCₜ / (1 + i)ᵗ] - Inversión Inicial
                  </code>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Tasa Interna de Retorno (TIR)</h3>
                <p className="text-sm text-gray-600">
                  Es la tasa de descuento que hace que el VPN de una inversión sea igual a cero. 
                  Una TIR mayor que la tasa de descuento indica que el proyecto es rentable.
                </p>
                <div className="bg-white p-3 rounded-md mt-2">
                  <code className="text-xs font-mono">
                    0 = Σ [FCₜ / (1 + TIR)ᵗ] - Inversión Inicial
                  </code>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Período de Recuperación</h3>
                <p className="text-sm text-gray-600">
                  Es el tiempo requerido para recuperar la inversión inicial. 
                  Un período más corto indica menor riesgo, pero no considera los flujos de caja posteriores.
                </p>
                <div className="bg-white p-3 rounded-md mt-2">
                  <code className="text-xs font-mono">
                    Período cuando Σ FCₜ ≥ Inversión Inicial
                  </code>
                </div>
              </div>
            </div>
            
            <h3 className="font-semibold text-blue-800 mt-6">Recomendaciones para la evaluación:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Utilice múltiples métodos para una evaluación más completa</li>
              <li>Considere el VPN como el método más confiable para proyectos mutuamente excluyentes</li>
              <li>La TIR puede ser engañosa para proyectos con flujos de caja no convencionales</li>
              <li>El período de recuperación es útil para evaluar el riesgo de liquidez</li>
              <li>Considere factores cualitativos además de los cuantitativos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentAlternatives;