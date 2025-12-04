import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectIsAuthenticated } from '../redux/slices/authSlice';
import RegisterForm from '../Components/auth/RegisterForm';

const Register = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    // If already logged in, redirect to home
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Don't render register form if already authenticated
  if (isAuthenticated) {
    return null;
  }

  return <RegisterForm />;
};

export default Register;