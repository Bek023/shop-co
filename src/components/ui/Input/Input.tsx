import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  invalid?: boolean;
  tone?: 'gray' | 'white';
}

export function Input({
  leftIcon,
  rightElement,
  invalid = false,
  tone = 'gray',
  className,
  ...rest
}: InputProps) {
  const classes = [
    styles.input,
    styles[tone],
    invalid ? styles.invalid : '',
    rest.disabled ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {leftIcon ? (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <input className={styles.field} aria-invalid={invalid || undefined} {...rest} />
      {rightElement}
    </div>
  );
}
