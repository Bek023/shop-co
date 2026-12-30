import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import checkIcon from '../../../assets/icons/check.svg';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
> {
  label: ReactNode;
  error?: string;
}

export function Checkbox({
  label,
  error,
  className,
  id: providedId,
  disabled,
  ...rest
}: CheckboxProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const errorId = `${id}-error`;
  const classes = [
    styles.wrapper,
    error ? styles.invalid : '',
    disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <label className={styles.label}>
        <input
          className={styles.input}
          type="checkbox"
          id={id}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
        <span className={styles.box} aria-hidden="true">
          <img className={styles.check} src={checkIcon} alt="" />
        </span>
        <span className={styles.text}>{label}</span>
      </label>
      {error ? (
        <p className={styles.error} id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
