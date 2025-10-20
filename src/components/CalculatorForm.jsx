// components/CalculatorForm.js - Añadir soporte para selects
import React, { useState } from "react";

const CalculatorForm = ({
  fields,
  onCalculate,
  initialValues = {},
  buttonText = "Calcular",
}) => {
  const [values, setValues] = useState(() => {
    // Inicializar valores con los valores iniciales o vacíos
    const initial = {};
    fields.forEach((field) => {
      if (field.type === "select") {
        initial[field.name] =
          initialValues[field.name] || field.defaultValue || "";
      } else {
        initial[field.name] = initialValues[field.name] || "";
      }
    });
    return initial;
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });

    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar campos
    const newErrors = {};
    let isValid = true;

    fields.forEach((field) => {
      if (field.required && !values[field.name]) {
        newErrors[field.name] = "Este campo es requerido";
        isValid = false;
      } else if (field.min && parseFloat(values[field.name]) < field.min) {
        newErrors[
          field.name
        ] = `El valor debe ser mayor o igual a ${field.min}`;
        isValid = false;
      } else if (field.max && parseFloat(values[field.name]) > field.max) {
        newErrors[
          field.name
        ] = `El valor debe ser menor o igual a ${field.max}`;
        isValid = false;
      }
    });

    setErrors(newErrors);

    if (isValid) {
      onCalculate(values);
    }
  };

  const handleReset = () => {
    const resetValues = {};
    fields.forEach((field) => {
      if (field.type === "select") {
        resetValues[field.name] = field.defaultValue || "";
      } else {
        resetValues[field.name] = "";
      }
    });
    setValues(resetValues);
    setErrors({});
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-grid">
          {fields.map((field) => (
            <div key={field.name} className="field-wrapper">
              <label htmlFor={field.name} className="field-label">
                {field.label}
                {field.required && <span className="required-mark"> *</span>}
              </label>

              {field.type === "select" ? (
                <select
                  id={field.name}
                  name={field.name}
                  value={values[field.name]}
                  onChange={handleInputChange}
                  className={`field-select ${
                    errors[field.name] ? "field-error" : ""
                  }`}
                >
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="input-wrapper">
                  {field.prefix && (
                    <span className="input-prefix">{field.prefix}</span>
                  )}
                  <input
                    type={field.type || "text"}
                    id={field.name}
                    name={field.name}
                    value={values[field.name]}
                    onChange={handleInputChange}
                    className={`field-input ${
                      field.prefix ? "input-with-prefix" : ""
                    } ${field.suffix ? "input-with-suffix" : ""} ${
                      errors[field.name] ? "field-error" : ""
                    }`}
                    placeholder={field.placeholder || ""}
                    step={field.step || "any"}
                    min={field.min}
                    max={field.max}
                  />
                  {field.suffix && (
                    <span className="input-suffix">{field.suffix}</span>
                  )}
                </div>
              )}

              {errors[field.name] && (
                <p className="error-message">{errors[field.name]}</p>
              )}
            </div>
          ))}
        </div>

        <div className="button-container">
          <button type="button" onClick={handleReset} className="btn btn-reset">
            Limpiar
          </button>
          <button type="submit" className="btn btn-submit">
            {buttonText}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CalculatorForm;
