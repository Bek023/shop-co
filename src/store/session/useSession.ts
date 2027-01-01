import { createContext, useContext } from 'react';
import type { AuthResult, LoginInput, RegisterInput } from '../../services/authService';
import type { PublicUser } from '../../types/user';

export interface SessionContextValue {
  user: PublicUser | null;
  register: (input: RegisterInput) => Promise<AuthResult>;
  login: (input: LoginInput) => Promise<AuthResult>;
  logout: () => void;
  refresh: () => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (context === null) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}
