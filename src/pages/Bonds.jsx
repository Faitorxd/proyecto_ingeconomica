import { useState } from "react";

const Bonds = () => {
  const [faceValue, setFaceValue] = useState('');
  const [couponRate, setCouponRate] = useState('');
  const [marketRate, setMarketRate] = useState('');
  const [yearsToMaturity, setYearsToMaturity] = useState('');
  const [couponFrequency, setCouponFrequency] = useState('1');
  const [results, setResults] = useState({});
  const [showResults, setShowResults] = useState(false);

  const calculateBond = () => {
    if (!faceValue || !couponRate || !marketRate || !yearsToMaturity) return;
    
    const F = parseFloat(faceValue);
    const c = parseFloat(couponRate) / 100;
    const r = parseFloat(marketRate) / 100;
    const n = parseInt(yearsToMaturity);
    const freq = parseInt(couponFrequency);
    
    const totalPeriods = n * freq;
    const couponPayment = (F * c) / freq;
    const periodicRate = r / freq;
    
    // Calculate present value of coupon payments
    let pvCoupons = 0;
    for (let i = 1; i <= totalPeriods; i++) {
      pvCoupons += couponPayment / Math.pow(1 + periodicRate, i);
    }
    
    // Calculate present value of face value
    const pvFaceValue = F / Math.pow(1 + periodicRate, totalPeriods);
    
    const bondPrice = pvCoupons + pvFaceValue;
    const currentYield = (couponPayment * freq) / bondPrice * 100;
    const ytm = r * 100;
    
    setResults({
      bondPrice: bondPrice.toFixed(2),
      currentYield: currentYield.toFixed(2),
      ytm: ytm.toFixed(2),
      couponPayment: couponPayment.toFixed(2),
      totalCouponPayments: (couponPayment * totalPeriods).toFixed(2)
    });
    
    setShowResults(true);
  };

  const resetForm = () => {
    setFaceValue('');
    setCouponRate('');
    setMarketRate('');
    setYearsToMaturity('');
    setCouponFrequency('1');
    setResults({});
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-teal-800 mb-4">Calculadora de Bonos</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calcula el precio, rendimiento y características de los bonos de inversión.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Calculadora</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor nominal ($)
                </label>
                <input
                  type="number"
                  value={faceValue}
                  onChange={(e) => setFaceValue(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Ej: 1000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tasa de cupón (%)
                </label>
                <input
                  type="number"
                  value={couponRate}
                  onChange={(e) => setCouponRate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Ej: 5"
                  step="0.1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tasa de mercado (%)
                </label>
                <input
                  type="number"
                  value={marketRate}
                  onChange={(e) => setMarketRate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Ej: 4.5"
                  step="0.1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Años hasta vencimiento
                </label>
                <input
                  type="number"
                  value={yearsToMaturity}
                  onChange={(e) => setYearsToMaturity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Ej: 10"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Frecuencia de pago de cupón
                </label>
                <select
                  value={couponFrequency}
                  onChange={(e) => setCouponFrequency(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="1">Anual</option>
                  <option value="2">Semestral</option>
                  <option value="4">Trimestral</option>
                </select>
              </div>
              
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={calculateBond}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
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

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Información sobre Bonos</h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                Un bono es un instrumento de deuda que representa un préstamo hecho por un inversionista a un prestatario (generalmente corporativo o gubernamental).
              </p>
              
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h3 className="font-medium text-blue-800 mb-2">Términos clave</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li><span className="font-medium">Valor nominal:</span> Monto que el emisor paga al tenedor al vencimiento</li>
                  <li><span className="font-medium">Tasa de cupón:</span> Tasa de interés que paga el emisor sobre el valor nominal</li>
                  <li><span className="font-medium">Rendimiento al vencimiento:</span> Tasa de retorno total anticipado si se mantiene hasta el vencimiento</li>
                </ul>
              </div>
              
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-100">
                <h3 className="font-medium text-teal-800 mb-2">Fórmula de precio del bono</h3>
                <p className="text-sm font-mono bg-white p-2 rounded mt-2">
                  Precio = ∑ [C / (1+r)^t] + [F / (1+r)^T]
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Donde C es el pago del cupón, r es la tasa de descuento, t es el período, F es el valor nominal y T es el total de períodos.
                </p>
              </div>
            </div>
          </div>
        </div>

        {showResults && (
          <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Resultados</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                <h3 className="text-lg font-medium text-blue-800 mb-4">Precio y Rendimiento</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Precio del bono:</span>
                    <span className="font-medium text-gray-900">${results.bondPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Rendimiento actual:</span>
                    <span className="font-medium text-gray-900">{results.currentYield}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Rendimiento al vencimiento:</span>
                    <span className="font-medium text-gray-900">{results.ytm}%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-teal-50 p-6 rounded-lg border border-teal-100">
                <h3 className="text-lg font-medium text-teal-800 mb-4">Detalles de Pagos</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Pago de cupón por período:</span>
                    <span className="font-medium text-gray-900">${results.couponPayment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Total de pagos de cupón:</span>
                    <span className="font-medium text-gray-900">${results.totalCouponPayments}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Pago final (valor nominal):</span>
                    <span className="font-medium text-gray-900">${faceValue}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Bonds