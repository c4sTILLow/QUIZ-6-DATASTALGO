import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children, requiredRole = null }) => {
  const location = useLocation();
  const token = localStorage.getItem('token');
  const userData = JSON.parse(localStorage.getItem('userInfo') || '{}');
  
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  if (requiredRole && userData.role !== requiredRole) {
    console.warn(`Access Denied: User role ${userData.role} does not match required ${requiredRole}`);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;