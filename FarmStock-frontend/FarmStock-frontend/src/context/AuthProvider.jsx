import { useState, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }

      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      const response = await axios.get(`${API_URL}/auth/verify`);

      if (response.data?.success && response.data?.user) {
        const normalizedUser = {
          ...response.data.user,
          role: response.data.user.role?.toLowerCase(),
        };

        setUser(normalizedUser);
        setIsAuthenticated(true);
      } else {
        handleLogout();
      }
    } catch (error) {
      console.error('Auth verification failed:', error);
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, credentials);

      if (!response.data?.access_token || !response.data?.user) {
        return { success: false, error: 'Invalid login response from server' };
      }

      const { access_token, user: userData } = response.data;

      const normalizedUser = {
        ...userData,
        role: userData.role?.toLowerCase(),
      };

      localStorage.setItem('token', access_token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

      setUser(normalizedUser);
      setIsAuthenticated(true);

      return { success: true, user: normalizedUser };
    } catch (error) {
      console.error('Login error:', error);

      let errorMessage = 'Network error. Please try again.';
      if (error.response?.data?.detail) errorMessage = error.response.data.detail;
      if (error.response?.data?.message) errorMessage = error.response.data.message;

      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData) => {
    try {
      const normalizedData = {
        ...userData,
        role: userData.role?.toLowerCase(),
      };

      const response = await axios.post(`${API_URL}/auth/register`, normalizedData);

      if (response.data?.success) {
        return { success: true, data: response.data };
      }

      return { success: false, error: response.data?.message || 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);

      let errorMessage = 'Network error. Please try again.';
      if (error.response?.data?.message) errorMessage = error.response.data.message;

      return { success: false, error: errorMessage };
    }
  };

  const logout = () => handleLogout();

  const handleLogout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loading, login, register, logout, checkAuth }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
