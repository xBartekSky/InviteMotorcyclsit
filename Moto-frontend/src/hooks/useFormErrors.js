import { useState } from "react";

export default function useFormErrors() {
  const [errors, setErrors] = useState({});

  const setFieldError = (field, message) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const clearError = (field) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  const clearAllErrors = () => setErrors({});

  return {
    errors,
    setFieldError,
    clearError,
    clearAllErrors,
  };
}
