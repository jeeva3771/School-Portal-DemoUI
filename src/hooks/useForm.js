import { useCallback, useRef, useState } from 'react';

export const fieldId = (name) => `field-${name}`;

function focusField(name) {
  requestAnimationFrame(() => document.getElementById(fieldId(name))?.focus());
}

/**
 * Minimal controlled-form helper.
 * - Values are preserved when validation fails.
 * - After the first submit attempt, errors re-validate live as the user types.
 * - Focus moves to the first invalid field.
 * `validate(values)` must return an object of { fieldName: 'message' } (empty when valid),
 * listing fields in on-screen order.
 */
export function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const valuesRef = useRef(initialValues);
  const submittedRef = useRef(false);
  const validateRef = useRef(validate);
  validateRef.current = validate;

  const setValue = useCallback((name, value) => {
    const next = { ...valuesRef.current, [name]: value };
    valuesRef.current = next;
    setValues(next);
    if (submittedRef.current) setErrors(validateRef.current(next));
  }, []);

  /** Props for text-like fields: { name, value, error, onChange }. */
  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValue(name, event.target.value),
  });

  const handleSubmit = (onValid) => (event) => {
    event?.preventDefault();
    submittedRef.current = true;
    const found = validateRef.current(valuesRef.current);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      focusField(first);
      return;
    }
    onValid(valuesRef.current);
  };

  const reset = useCallback(
    (next = initialValues) => {
      valuesRef.current = next;
      submittedRef.current = false;
      setValues(next);
      setErrors({});
    },
    [initialValues],
  );

  return { values, errors, setValue, bind, handleSubmit, reset };
}
