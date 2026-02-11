import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();

  // Wait until auth check completes
  if (loading) {
    return null; // or a spinner if you have one
  }

  // Not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If no role restriction, allow any authenticated user
  if (!allowedRoles || allowedRoles.length === 0) {
    return children;
  }

  const userRole = user?.role?.toLowerCase();

  // If user has no role, treat as unauthorized
  if (!userRole) {
    return <Navigate to="/" replace />;
  }

  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  const hasAccess = rolesArray.some(
    (role) => role.toLowerCase() === userRole
  );

  if (!hasAccess) {
    // Redirect to user's own dashboard if role exists
    return <Navigate to={`/${userRole}/dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute;
