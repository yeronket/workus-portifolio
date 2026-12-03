import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const authTime = localStorage.getItem('authTime');
  
  // Check if authentication is still valid (24 hours)
  const isAuthValid = authTime && (Date.now() - parseInt(authTime)) < 24 * 60 * 60 * 1000;
  
  if (!isAuthenticated || !isAuthValid) {
    // Clear invalid auth
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authTime');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
