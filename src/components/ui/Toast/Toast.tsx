import { useEffect, useRef } from 'react';
import styles from './Toast.module.css';

interface ToastProps {
  message: string;
  variant?: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export function Toast({
  message,
  variant = 'success',
  onClose,
  duration = 4000,
}: ToastProps) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      onCloseRef.current();
    }, duration);
    return () => {
      clearTimeout(timer);
    };
  }, [message, duration]);

  const classes = [
    styles.toast,
    variant === 'error' ? styles.error : styles.success,
  ].join(' ');

  return (
    <div className={classes} role={variant === 'error' ? 'alert' : 'status'}>
      <span className={styles.message}>{message}</span>
      <button type="button" aria-label="Close" className={styles.close} onClick={onClose}>
        ×
      </button>
    </div>
  );
}
