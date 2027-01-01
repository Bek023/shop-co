import { useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useSession } from '../../store/session/useSession';

interface RequireAuthProps {
  children: ReactNode;
}

export function RequireAuth({ children }: RequireAuthProps) {
  const { user } = useSession();
  const location = useLocation();
  const [wasSignedIn] = useState(user !== null);

  if (user === null) {
    if (wasSignedIn) {
      return <Navigate to="/" replace />;
    }
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  return <>{children}</>;
}
