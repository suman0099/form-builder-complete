import { useState } from "react";
import { useFormContext } from "./FormContext";
import {
  FIELD_TYPES,
  FIELD_TYPES_WITH_OPTIONS,
  FIELD_TYPE_LABELS,
} from "./fieldTypes";

const initialOpenState = FIELD_TYPES.reduce((acc, type) => {
  acc[type] = false;
  return acc;
}, {});

function FieldConfiguration({ type, onSubmit }) {
  const showOptions = FIELD_TYPES_WITH_OPTIONS.includes(type);
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    onSubmit(data);
    setFormKey((k) => k + 1);
  };

  return (
    <form key={formKey} className="field-config-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor={`${type}-fieldLabel`}>Field label</label>
        <input
          id={`${type}-fieldLabel`}
          type="text"
          name="fieldLabel"
          placeholder="e.g. Full Name"
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor={`${type}-fieldName`}>Field name</label>
        <input
          id={`${type}-fieldName`}
          type="text"
          name="fieldName"
          placeholder="e.g. fullName"
          required
        />
      </div>
      {showOptions && (
        <div className="form-row">
          <label htmlFor={`${type}-fieldOptions`}>Options</label>
          <input
            id={`${type}-fieldOptions`}
            type="text"
            name="fieldOptions"
            placeholder="Option 1, Option 2, Option 3"
            required
          />
          <span className="form-hint">Comma-separated values</span>
        </div>
      )}
      <button type="submit" className="btn btn-primary btn-sm">
        Add field
      </button>
    </form>
  );
}

function AddedFieldItem({ field, index, total, onRemove, onMove }) {
  return (
    <li className="added-field-item">
      <div className="added-field-info">
        <span className="added-field-label">{field.fieldLabel}</span>
        <span className="added-field-meta">
          {FIELD_TYPE_LABELS[field.type] || field.type} · {field.fieldName}
        </span>
      </div>
      <div className="added-field-actions">
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={() => onMove(index, -1)}
          disabled={index === 0}
          aria-label={`Move ${field.fieldLabel} up`}
        >
          ↑
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={() => onMove(index, 1)}
          disabled={index === total - 1}
          aria-label={`Move ${field.fieldLabel} down`}
        >
          ↓
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-icon btn-danger"
          onClick={() => onRemove(index)}
          aria-label={`Remove ${field.fieldLabel}`}
        >
          ×
        </button>
      </div>
    </li>
  );
}

export function FormInputs() {
  const { formFields, addFormField, removeFormField, moveFormField } =
    useFormContext();
  const [openType, setOpenType] = useState(initialOpenState);

  const toggleAccordion = (type) => {
    setOpenType((prev) => {
      const isOpen = prev[type];
      const next = { ...initialOpenState };
      next[type] = !isOpen;
      return next;
    });
  };

  const onFieldAdd = (fieldDetails, type) => {
    addFormField({ ...fieldDetails, type });
    setOpenType(initialOpenState);
  };

  return (
    <div className="panel form-inputs-panel">
      <header className="panel-header">
        <h2>Build</h2>
        <p>Add and arrange fields for your form</p>
      </header>

      {formFields.length > 0 && (
        <section className="added-fields-section" aria-label="Added fields">
          <h3 className="section-title">
            Added fields
            <span className="badge">{formFields.length}</span>
          </h3>
          <ul className="added-fields-list">
            {formFields.map((field, index) => (
              <AddedFieldItem
                key={`${field.fieldName}-${index}`}
                field={field}
                index={index}
                total={formFields.length}
                onRemove={removeFormField}
                onMove={moveFormField}
              />
            ))}
          </ul>
        </section>
      )}

      <section className="field-types-section" aria-label="Field types">
        <h3 className="section-title">Field types</h3>
        <div className="accordion">
          {FIELD_TYPES.map((type) => {
            const isOpen = openType[type];
            const panelId = `accordion-panel-${type}`;

            return (
              <div
                key={type}
                className={`accordion-item${isOpen ? " accordion-item--open" : ""}`}
              >
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleAccordion(type)}
                >
                  <span className="accordion-label">
                    {FIELD_TYPE_LABELS[type]}
                  </span>
                  <span className="accordion-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div id={panelId} className="accordion-panel">
                    <FieldConfiguration
                      type={type}
                      onSubmit={(details) => onFieldAdd(details, type)}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
