import { useState } from 'react';
import type { InputProps } from '../Input/Input';
import { Input } from '../Input/Input';
import styles from './PasswordInput.module.css';

type PasswordInputProps = Omit<InputProps, 'type' | 'rightElement'>;

export function PasswordInput({ disabled = false, ...rest }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...rest}
      disabled={disabled}
      type={visible ? 'text' : 'password'}
      rightElement={
        <button
          type="button"
          className={styles.toggle}
          aria-label={visible ? 'Hide password' : 'Show password'}
          disabled={disabled}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      }
    />
  );
}
