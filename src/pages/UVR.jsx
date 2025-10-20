import React, { useState, useEffect } from 'react';
import CalculatorForm from '../components/CalculatorForm';

const UVR = () => {
  const [result, setResult] = useState(null);
  const [currentUVR, setCurrentUVR] = useState(null);
  const [calculationType, setCalculationType] = useState('convertToUVR');
  const [historicalData, setHistoricalData] = useState([]);

  // Simular datos históricos de UVR (en una aplicación real, esto vendría de una API)
  useEffect(() => {
    // Simular valor actual de UVR (ejemplo)
    setCurrentUVR(3500.75);
    
    // Simular datos históricos
    const simulatedData = [
      { date: '2024-01-01', value: 3400.50 },
      { date: '2024-02-01', value: 3420.25 },
      { date: '2024-03-01', value: 3450.00 },
      { date: '2024-04-01', value: 3475.30 },
      { date: '2024-05-01', value: 3490.45 },
      { date: '2024-06-01', value: 3500.75 },
    ];
    setHistoricalData(simulatedData);
  }, []);

  const fieldsConfig = {
    convertToUVR: [
      { 
        name: 'amount', 
        label: 'Monto en Pesos', 
        type: 'number', 
        required: true, 
        min: 0,
        prefix: '$',
        placeholder: '1000000'
      },
      { 
        name: 'uvrValue', 
        label: 'Valor UVR', 
        type: 'number', 
        required: true, 
        min: 0,
        placeholder: '3500.75',
        defaultValue: currentUVR
      }
    ],
    convertToPesos: [
      { 
        name: 'uvrAmount', 
        label: 'Monto en UVR', 
        type: 'number', 
        required: true, 
        min: 0,
        placeholder: '100'
      },
      { 
        name: 'uvrValue', 
        label: 'Valor UVR', 
        type: 'number', 
        required: true, 
        min: 0,
        placeholder: '3500.75',
        defaultValue: currentUVR
      }
    ],
    projection: [
      { 
        name: 'amount', 
        label: 'Monto Inicial', 
        type: 'number', 
        required: true, 
        min: 0,
        prefix: '$',
        placeholder: '1000000'
      },
      { 
        name: 'inflationRate', 
        label: 'Tasa de Inflación Anual Estimada', 
        type: 'number', 
        required: true, 
        min: 0,
        max: 100,
        suffix: '%',
        placeholder: '4.5'
      },
      { 
        name: 'periods', 
        label: 'Períodos (meses)', 
        type: 'number', 
        required: true, 
        min: 1,
        placeholder: '12'
      }
    ]
  };

  const handleCalculate = (values) => {
    let resultText = '';
    
    switch (calculationType) {
      case 'convertToUVR':
        const uvrAmount = parseFloat(values.amount) / parseFloat(values.uvrValue);
        resultText = `$${parseFloat(values.amount).toLocaleString()} COP = ${uvrAmount.toFixed(4)} UVR`;
        break;
        
      case 'convertToPesos':
        const pesosAmount = parseFloat(values.uvrAmount) * parseFloat(values.uvrValue);
        resultText = `${parseFloat(values.uvrAmount).toFixed(4)} UVR = $${pesosAmount.toLocaleString()} COP`;
        break;
        
      case 'projection':
        const monthlyInflation = Math.pow(1 + (parseFloat(values.inflationRate) / 100), 1/12) - 1;
        const projectedValue = parseFloat(values.amount) * Math.pow(1 + monthlyInflation, parseInt(values.periods));
        resultText = `Proyección: $${projectedValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} COP después de ${values.periods} meses`;
        break;
        
      default:
        resultText = 'Cálculo no válido';
    }
    
    setResult(resultText);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-blue-900 mb-6">Unidad de Valor Real (UVR)</h1>
          
          {/* Valor actual de la UVR */}
          {currentUVR && (
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <h2 className="text-lg font-semibold text-blue-900 mb-2">Valor actual de la UVR</h2>
              <p className="text-2xl font-bold text-blue-800">${currentUVR.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} COP</p>
              <p className="text-sm text-gray-600 mt-1">Última actualización: {new Date().toLocaleDateString()}</p>
            </div>
          )}
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de cálculo:
            </label>
            <select 
              value={calculationType} 
              onChange={(e) => {
                setCalculationType(e.target.value);
                setResult(null);
              }}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="convertToUVR">Convertir Pesos a UVR</option>
              <option value="convertToPesos">Convertir UVR a Pesos</option>
              <option value="projection">Proyección por Inflación</option>
            </select>
          </div>
          
          <CalculatorForm 
            fields={fieldsConfig[calculationType]} 
            onCalculate={handleCalculate}
            buttonText="Calcular"
            initialValues={{ uvrValue: currentUVR }}
          />
          
          {result && (
            <div className="mt-6 bg-green-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900 mb-2">Resultado:</h3>
              <p className="text-green-800 font-medium">{result}</p>
            </div>
          )}
        </div>
        
        {/* Datos históricos */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">Evolución Histórica de la UVR</h2>
          
          {historicalData.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Valor UVR (COP)
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Variación Mensual
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {historicalData.map((data, index) => {
                    const previousValue = index > 0 ? historicalData[index - 1].value : null;
                    const variation = previousValue 
                      ? ((data.value - previousValue) / previousValue * 100).toFixed(2)
                      : '-';
                    
                    return (
                      <tr key={data.date} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(data.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${data.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {variation !== '-' ? `${variation}%` : '-'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600">Cargando datos históricos...</p>
          )}
        </div>
        
        {/* Información sobre UVR */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">Información sobre la UVR</h2>
          
          <div className="prose prose-blue max-w-none">
            <p className="text-gray-600 mb-3">
              La Unidad de Valor Real (UVR) es una unidad de cuenta indexada que refleja 
              el poder adquisitivo de la moneda, con base en la variación del Índice de 
              Precios al Consumidor (IPC). Es utilizada principalmente en Colombia para 
              créditos de vivienda.
            </p>
            
            <h3 className="font-semibold text-blue-800 mt-4">Características principales:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>Su valor es determinado por el Banco de la República de Colombia</li>
              <li>Se actualiza diariamente basándose en la inflación</li>
              <li>Protege el valor real del dinero en operaciones de crédito a largo plazo</li>
              <li>Es ampliamente utilizada en el sistema de crédito hipotecario</li>
            </ul>
            
            <h3 className="font-semibold text-blue-800 mt-4">¿Cómo se calcula la UVR?</h3>
            <p className="text-gray-600 mb-3">
              La UVR se calcula mediante la siguiente fórmula:
            </p>
            <div className="bg-gray-100 p-4 rounded-md my-3">
              <code className="text-sm font-mono">
                UVR<sub>t</sub> = UVR<sub>t-1</sub> × (1 + IPC<sub>mes anterior</sub>)<sup>1/30</sup>
              </code>
            </div>
            <p className="text-gray-600">
              Donde IPC es la variación mensual del Índice de Precios al Consumidor.
            </p>
            
            <h3 className="font-semibold text-blue-800 mt-4">Aplicaciones prácticas:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Cálculo de cuotas de créditos hipotecarios en UVR</li>
              <li>Conversión entre pesos colombianos y UVR</li>
              <li>Proyección del valor del dinero considerando la inflación</li>
              <li>Análisis de inversiones a largo plazo</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UVR;