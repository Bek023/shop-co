import { useId } from 'react';
import type { ReactNode } from 'react';
import styles from './FormField.module.css';

export interface FieldProps {
  id: string;
  required: boolean;
  invalid: boolean;
  'aria-describedby': string | undefined;
}

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: (field: FieldProps) => ReactNode;
}

export function FormField({ label, error, required = false, children }: FormFieldProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;

  const field: FieldProps = {
    id,
    required,
    invalid: Boolean(error),
    'aria-describedby': errorId,
  };

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required ? (
          <span className={styles.required} aria-hidden="true">
            {' '}
            *
          </span>
        ) : null}
      </label>
      {children(field)}
      {error ? (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
