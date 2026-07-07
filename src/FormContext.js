import { createContext, useContext, useState, useCallback, useMemo } from "react";

const FormContext = createContext(null);

export const FormProvider = ({ children }) => {
  const [formFields, setFormFields] = useState([]);

  const addFormField = useCallback((newField) => {
    setFormFields((prev) => [...prev, newField]);
  }, []);

  const removeFormField = useCallback((index) => {
    setFormFields((prev) => prev.filter((_, i) => index !== i));
  }, []);

  const moveFormField = useCallback((index, direction) => {
    setFormFields((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;

      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(targetIndex, 0, item);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      formFields,
      addFormField,
      removeFormField,
      moveFormField,
    }),
    [formFields, addFormField, removeFormField, moveFormField]
  );

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};

export const useFormContext = () => {
  const formContext = useContext(FormContext);
  if (!formContext) {
    throw new Error("useFormContext can only be used within FormProvider");
  }
  return formContext;
};
