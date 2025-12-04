import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectIsAuthenticated, selectIsAdmin } from '../redux/slices/authSlice';
import LoginForm from '../Components/auth/LoginForm';

const Login = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAdmin = useSelector(selectIsAdmin);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ If already logged in, redirect based on role
    if (isAuthenticated) {
      if (isAdmin) {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, isAdmin, navigate]);

  // Don't render login form if already authenticated
  if (isAuthenticated) {
    return null;
  }

  return <LoginForm />;
};

export default Login;