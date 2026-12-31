import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { Toast } from '../../components/ui/Toast/Toast';
import { ToastContext, type ToastContextValue } from './useToast';

interface ToastState {
  id: number;
  message: string;
  variant: 'success' | 'error';
}

interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const nextId = useRef(0);

  const showToast = useCallback<ToastContextValue['showToast']>(
    (message, variant = 'success') => {
      nextId.current += 1;
      setToast({ id: nextId.current, message, variant });
    },
    [],
  );

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast ? (
        <Toast
          key={toast.id}
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      ) : null}
    </ToastContext.Provider>
  );
}
