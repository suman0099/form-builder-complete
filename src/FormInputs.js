import { useFormContext } from "./FormContext";
import { useState } from "react"

const fieldsType = [
    "text",
    "number",
    "email",
    "textarea",
    "radio",
    "checkbox",
    "select"
]

const fieldTypeInitialOpenState = fieldsType.reduce((a, b) => {
    return { ...a, [b]: false }
}, {})

const FieldConfiguration = ({ type, onSubmit }) => {
    const showOptions = ["radio", "checkbox", "select"].includes(type);

    const handleSubmit = e => {
        e.preventDefault();
        e.stopPropagation();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        onSubmit(data);
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="fieldLabel">Field label: </label>
                <input type="text" name="fieldLabel" required />
            </div>
            <div>
                <label htmlFor="fieldName">Field name: </label>
                <input type="text" name="fieldName" required />
            </div>
            {showOptions && (
                <div>
                    <label htmlFor="fieldOptions">Options (,) separated: </label>
                    <input type="text" name="fieldOptions" required />
                </div>
            )}

            <button type="submit">Add</button>
        </form>
    )
}

export const FormInputs = () => {
    const { formFields, addFormField } = useFormContext()
    const [fieldTypeOpen, setFieldTypeOpen] = useState(fieldTypeInitialOpenState)

    const toggleFieldAccordion = type => {
        const fieldTypeOpenClone = { ...fieldTypeOpen }
        for (let e in fieldTypeOpenClone) {
            if (e === type) {
                fieldTypeOpenClone[e] = !fieldTypeOpenClone[e]
            } else {
                fieldTypeOpenClone[e] = false;
            }
        }
        setFieldTypeOpen(fieldTypeOpenClone)
    }

    const onFieldAdd = (fieldDetails, type) => {
        addFormField({ ...fieldDetails, type })
    }

    return (
        <div className="form-inputs">
            {fieldsType.map(e => (<div key={e}>
                <div className="acc-header" onClick={() => {
                    toggleFieldAccordion(e)
                }}>
                    <span>{e}</span>
                    <span> {fieldTypeOpen[e] ? "--" : "+"}</span>
                </div>
                {fieldTypeOpen[e] && (
                    <div className="field-config">
                        <FieldConfiguration type={e} onSubmit={fieldDetails => onFieldAdd(fieldDetails, e)} />
                    </div>
                )}
            </div>))}
        </div>
    )
}