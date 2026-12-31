import { useCallback, useMemo, useState, type ReactNode } from 'react';
import * as authService from '../../services/authService';
import type { AuthResult, LoginInput, RegisterInput } from '../../services/authService';
import type { PublicUser } from '../../types/user';
import { SessionContext, type SessionContextValue } from './useSession';

interface SessionProviderProps {
  children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [user, setUser] = useState<PublicUser | null>(authService.getCurrentUser);

  const register = useCallback(async (input: RegisterInput): Promise<AuthResult> => {
    const result = await authService.register(input);
    if (result.ok) {
      setUser(result.user);
    }
    return result;
  }, []);

  const login = useCallback(async (input: LoginInput): Promise<AuthResult> => {
    const result = await authService.login(input);
    if (result.ok) {
      setUser(result.user);
    }
    return result;
  }, []);

  const logout = useCallback((): void => {
    authService.logout();
    setUser(null);
  }, []);

  const refresh = useCallback((): void => {
    setUser(authService.getCurrentUser());
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({ user, register, login, logout, refresh }),
    [user, register, login, logout, refresh],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
