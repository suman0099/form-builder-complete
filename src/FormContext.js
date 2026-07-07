import { createContext, useContext, useState, useCallback, useMemo } from "react";

const FormContext = createContext({})

export const FormProvider = ({ children }) => {
    const [formFields, setFormFields] = useState([])

    const addFormField = useCallback(newField => {
        setFormFields(prev => {
            return [...prev, newField]
        })
    }, [])

    const removeFormField = useCallback((index) => {
        setFormFields((prev) => {
            return prev.filter((_, i) => index !== i);
        });
    }, []);

    const value = useMemo(() => {
        return {
            formFields,
            addFormField,
            removeFormField
        }
    }, [formFields, addFormField, removeFormField])

    return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}


export const useFormContext = () => {
    const formContext = useContext(FormContext)
    if (!formContext) {
        throw new Error("useFormContext can be only used within FormProvider")
    }

    return formContext
}