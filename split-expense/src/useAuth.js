// src/hooks/useAuth.js
import { useState } from 'react';

const useAuth = () => {
  // Fake login state (make it false by default)
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return { isAuthenticated, login, logout };
};

export default useAuth;
