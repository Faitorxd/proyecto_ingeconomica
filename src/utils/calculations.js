// utils/calculations.js
export const calculateSimpleInterest = (type, values) => {
  const { capital, rate, time, futureValue } = values;
  
  switch (type) {
    case 'futureValue':
      const future = capital * (1 + (rate / 100) * time);
      return `Monto futuro: $${future.toFixed(2)}`;
    
    case 'rate':
      const calculatedRate = ((futureValue / capital - 1) / time) * 100;
      return `Tasa de interés: ${calculatedRate.toFixed(2)}%`;
    
    case 'time':
      const calculatedTime = (futureValue / capital - 1) / (rate / 100);
      return `Tiempo necesario: ${calculatedTime.toFixed(2)} períodos`;
    
    default:
      return 'Cálculo no válido';
  }
};

// utils/calculations.js - Añadir estas funciones

export const calculateCompoundInterest = (type, values) => {
  const { capital, rate, time, futureValue, compounding = 1 } = values;
  
  switch (type) {
    case 'futureValue':
      const principal = parseFloat(capital);
      const annualRate = parseFloat(rate) / 100;
      const years = parseFloat(time);
      const n = parseInt(compounding);
      
      const amount = principal * Math.pow(1 + annualRate / n, n * years);
      return `Monto futuro: $${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    case 'rate':
      const pRate = parseFloat(capital);
      const fvRate = parseFloat(futureValue);
      const tRate = parseFloat(time);
      const nRate = parseInt(compounding);
      
      const calculatedRate = nRate * (Math.pow(fvRate / pRate, 1 / (nRate * tRate)) - 1) * 100;
      return `Tasa de interés anual: ${calculatedRate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 3 })}%`;
    
    case 'time':
      const pTime = parseFloat(capital);
      const fvTime = parseFloat(futureValue);
      const rTime = parseFloat(rate) / 100;
      const nTime = parseInt(compounding);
      
      const calculatedTime = Math.log(fvTime / pTime) / (nTime * Math.log(1 + rTime / nTime));
      return `Tiempo necesario: ${calculatedTime.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} años`;
    
    default:
      return 'Cálculo no válido';
  }
};

// Implementaciones para gradientes, amortización, TIR, etc.