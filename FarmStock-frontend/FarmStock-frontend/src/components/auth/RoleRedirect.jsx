import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const RoleRedirect = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();

  // Wait until auth check completes
  if (loading) {
    return null; // or a loader
  }

  if (isAuthenticated) {
    const userRole = user?.role?.toLowerCase();

    if (userRole) {
      return <Navigate to={`/${userRole}/dashboard`} replace />;
    }

    // Authenticated but no role? Send to landing.
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleRedirect;
