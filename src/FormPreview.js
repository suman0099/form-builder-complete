import { useState, useCallback } from "react";
import { useFormContext } from "./FormContext";
import { parseFieldOptions } from "./fieldTypes";

function FieldRenderer({ field, index }) {
  const { fieldName, fieldLabel, fieldOptions, type } = field;
  const inputId = `${fieldName}-${index}`;

  switch (type) {
    case "text":
      return (
        <div className="preview-field">
          <label htmlFor={inputId}>{fieldLabel}</label>
          <input id={inputId} type="text" name={fieldName} />
        </div>
      );
    case "number":
      return (
        <div className="preview-field">
          <label htmlFor={inputId}>{fieldLabel}</label>
          <input id={inputId} type="number" name={fieldName} />
        </div>
      );
    case "email":
      return (
        <div className="preview-field">
          <label htmlFor={inputId}>{fieldLabel}</label>
          <input id={inputId} type="email" name={fieldName} />
        </div>
      );
    case "textarea":
      return (
        <div className="preview-field">
          <label htmlFor={inputId}>{fieldLabel}</label>
          <textarea id={inputId} name={fieldName} rows={3} />
        </div>
      );
    case "checkbox": {
      const options = parseFieldOptions(fieldOptions);
      return (
        <fieldset className="preview-field preview-field--group">
          <legend>{fieldLabel}</legend>
          {options.map((option) => {
            const optionId = `${inputId}-${option}`;
            return (
              <label key={optionId} className="option-label">
                <input
                  id={optionId}
                  type="checkbox"
                  name={fieldName}
                  value={option}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </fieldset>
      );
    }
    case "radio": {
      const options = parseFieldOptions(fieldOptions);
      return (
        <fieldset className="preview-field preview-field--group">
          <legend>{fieldLabel}</legend>
          {options.map((option) => {
            const optionId = `${inputId}-${option}`;
            return (
              <label key={optionId} className="option-label">
                <input
                  id={optionId}
                  type="radio"
                  name={fieldName}
                  value={option}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </fieldset>
      );
    }
    case "select": {
      const options = parseFieldOptions(fieldOptions);
      return (
        <div className="preview-field">
          <label htmlFor={inputId}>{fieldLabel}</label>
          <select id={inputId} name={fieldName} defaultValue="">
            <option value="" disabled>
              Select an option
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      );
    }
    default:
      return null;
  }
}

export function FormPreview() {
  const { formFields } = useFormContext();
  const [submitResult, setSubmitResult] = useState(null);

  const onSubmit = useCallback((e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {};

    for (const [key, value] of formData.entries()) {
      if (data[key]) {
        data[key] = Array.isArray(data[key])
          ? [...data[key], value]
          : [data[key], value];
      } else {
        data[key] = value;
      }
    }

    setSubmitResult(data);
  }, []);

  const clearResult = () => setSubmitResult(null);

  return (
    <div className="panel form-preview-panel">
      <header className="panel-header">
        <h2>Preview</h2>
        <p>See how your form looks and test submission</p>
      </header>

      {formFields.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            ⬚
          </div>
          <p>No fields yet</p>
          <span>Add fields from the builder to see them here</span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="form-preview">
          {formFields.map((field, index) => (
            <FieldRenderer
              key={`${field.fieldName}-${index}`}
              field={field}
              index={index}
            />
          ))}
          <div className="submit-area">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      )}

      {submitResult && (
        <div className="submit-result" role="status">
          <div className="submit-result-header">
            <h3>Submission data</h3>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={clearResult}
            >
              Dismiss
            </button>
          </div>
          <pre>{JSON.stringify(submitResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
