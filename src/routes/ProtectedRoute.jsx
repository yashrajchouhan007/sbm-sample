// components/ProtectedRoute.js
import React, { useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ element, requiredRole, access }) => {
  const token = localStorage.getItem('token');
  const { role } = useTokenInfo();
  const permissions = useSelector((state) => state.auth?.permissions);

  // Redirect to login if no token is present
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Redirect to dashboard if the user's role does not match the required role
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }

  // Redirect to dashboard if the user has "hide" access for the specific module
  const hasHideAccess = permissions?.some((permission) => permission.access === 'hide' && permission.module === access);

  if (hasHideAccess) {
    return <Navigate to="/dashboard" />;
  }

  // Render the requested route if all checks pass
  return element;
};

export default ProtectedRoute;

export const useTokenInfo = () => {
  const token = localStorage.getItem('token');

  const userInfo = useMemo(() => {
    if (!token) {
      return { userId: null, email: null, name: null, role_name: null, role: null };
    }

    const decodedToken = jwtDecode(token);
    const expirationTime = decodedToken.exp * 1000;
    const currentTime = Date.now();
    const isValid = currentTime < expirationTime;

    // Clear local storage if token is expired
    if (!isValid) {
      localStorage.removeItem('token');
    }

    return {
      userId: decodedToken.id,
      roleName: decodedToken.role_name,
      role: decodedToken.role_id,
      email: decodedToken.email,
      name: decodedToken.name
    };
  }, [token]);

  return userInfo;
};
