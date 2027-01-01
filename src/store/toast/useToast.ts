import { createContext, useContext } from 'react';

export interface ToastContextValue {
  showToast: (message: string, variant?: 'success' | 'error') => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (context === null) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
