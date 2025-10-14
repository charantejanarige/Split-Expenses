// src/components/ProtectedRoute.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAuth from './useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    toast.info("🔐 Please login or sign up to access this page", {
      position: "top-center",
      autoClose: 3000,
    });

    navigate("/login");
    return null;
  }

  return children;
};

export default ProtectedRoute;
