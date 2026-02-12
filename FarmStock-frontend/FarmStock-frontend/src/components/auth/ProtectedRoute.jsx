import { useAuth } from '../../hooks/useAuth';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute guards routes based on authentication and role.
 * FIX: Previously used `role` (single string), now uses `allowedRoles` (array).
 * This matches App.jsx which passes allowedRoles={['farmer']} etc.
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  // Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role mismatch → redirect to their own dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute;
