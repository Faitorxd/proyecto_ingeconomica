// components/AmortizationTable.js
import React from "react";

const AmortizationTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500">
        No hay datos para mostrar
      </div>
    );
  }

  return (
    <div className="table-page">
      <div className="table-wrapper-page">
        <h1 className="table-title">Tabla de Amortización</h1>

        <div className="table-container">
          <div className="table-wrapper">
            <table className="amortization-table">
              <thead className="table-head">
                <tr className="table-head-row">
                  <th scope="col" className="table-header-cell">
                    Período
                  </th>
                  <th scope="col" className="table-header-cell">
                    Cuota
                  </th>
                  <th scope="col" className="table-header-cell">
                    Interés
                  </th>
                  <th scope="col" className="table-header-cell">
                    Capital
                  </th>
                  <th scope="col" className="table-header-cell">
                    Saldo
                  </th>
                </tr>
              </thead>
              <tbody className="table-body">
                {tableData.map((row, index) => (
                  <tr key={index} className="table-body-row">
                    <td className="table-body-cell table-body-cell-period">
                      {row.period}
                    </td>
                    <td className="table-body-cell table-body-cell-amount">
                      $
                      {row.payment.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="table-body-cell">
                      $
                      {row.interest.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="table-body-cell">
                      $
                      {row.principal.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td className="table-body-cell">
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
      </div>
    </div>
  );
};

export default AmortizationTable;
