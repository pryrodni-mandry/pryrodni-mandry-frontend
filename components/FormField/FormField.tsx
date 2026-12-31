'use client';

import { useField } from 'formik';
import type { InputHTMLAttributes } from 'react';
import css from './FormField.module.css';

type FormFieldProps = {
  name: string;
  label: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'name'>;

export default function FormField({
  name,
  label,
  ...inputProps
}: FormFieldProps) {
  const [field, meta] = useField(name);

  const hasError = Boolean(meta.touched && meta.error);
  const inputId = `field-${name}`;
  const errorId = `${inputId}-error`;

  return (
    <div className={css.field}>
      <label htmlFor={inputId} className={css.label}>
        {label}
      </label>

      <input
        {...field}
        {...inputProps}
        id={inputId}
        className={`${css.input} ${hasError ? css.inputError : ''}`}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
      />

      {hasError && (
        <p id={errorId} className={css.error}>
          {meta.error}
        </p>
      )}
    </div>
  );
}
