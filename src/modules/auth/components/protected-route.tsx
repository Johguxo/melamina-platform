import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import {
  useIsAuthenticated,
  useAuthUser,
  useTenantAccountType,
} from '../store/auth-store';
import type { UserRole } from '../types';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  requireBusiness?: boolean;
}

export default function ProtectedRoute({
  children,
  allowedRoles,
  requireBusiness,
}: ProtectedRouteProps) {
  const isAuthenticated = useIsAuthenticated();
  const user = useAuthUser();
  const accountType = useTenantAccountType();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  if (requireBusiness && accountType !== 'BUSINESS') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
