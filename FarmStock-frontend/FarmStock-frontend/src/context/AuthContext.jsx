// /**
//  * AuthContext.jsx
//  *
//  * FIX 1 (Fast Refresh): This file now exports ONLY the AuthProvider component.
//  *        AuthContext itself is re-exported from a dedicated file so React's
//  *        fast-refresh plugin does not complain about mixed exports.
//  *
//  * FIX 2 (Login 401): login() now accepts a single `credentials` object
//  *        { email, password } instead of two separate arguments.
//  *        LoginPage was calling login(formData) which passed an object, but the
//  *        old signature was login(email, password) so `email` received the whole
//  *        object and `password` was undefined → FastAPI got username=undefined → 401.
//  *
//  * FIX 3 (result.success): login() and register() now return a consistent
//  *        { success: true, user } / { success: false, error: '...' } shape
//  *        instead of throwing, so LoginPage/RegisterPage .success checks work.
//  */

// import { useState, useEffect } from 'react';
// import api from '../services/api';
// import { AuthContext } from './AuthContextDef';

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Rehydrate from localStorage on mount
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const savedUser = localStorage.getItem('user');

//     if (token && savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//       } catch {
//         localStorage.removeItem('user');
//         localStorage.removeItem('token');
//       }
//     }
//     setLoading(false);
//   }, []);

//   /**
//    * LOGIN
//    * Accepts a credentials object: { email, password }
//    * Returns { success: true, user } or { success: false, error: string }
//    */
//   const login = async (credentials) => {
//     try {
//       // FastAPI OAuth2PasswordRequestForm requires form-urlencoded
//       const params = new URLSearchParams();
//       params.append('username', credentials.email);   // FastAPI key is 'username'
//       params.append('password', credentials.password);

//       const response = await api.post('/login', params, {
//         headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
//       });

//       const { access_token, user: userData } = response.data;

//       localStorage.setItem('token', access_token);
//       localStorage.setItem('user', JSON.stringify(userData));
//       setUser(userData);

//       return { success: true, user: userData };
//     } catch (err) {
//       const detail = err.response?.data?.detail || err.message || 'Login failed';
//       return { success: false, error: detail };
//     }
//   };

//   /**
//    * REGISTER
//    * Accepts a user data object: { name, email, password, role, phone, address }
//    * Returns { success: true } or { success: false, error: string }
//    */
//   const register = async (userData) => {
//     try {
//       const response = await api.post('/register', userData);
//       return { success: true, data: response.data };
//     } catch (err) {
//       const detail = err.response?.data?.detail || err.message || 'Registration failed';
//       return { success: false, error: detail };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//   };

//   const updateUser = (updatedUserData) => {
//     const newUser = { ...user, ...updatedUserData };
//     setUser(newUser);
//     localStorage.setItem('user', JSON.stringify(newUser));
//   };

//   const value = {
//     user,
//     login,
//     register,
//     logout,
//     updateUser,
//     loading,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };


/**
 * AuthContext.jsx
 *
 * FIX 1 (Fast Refresh): This file now exports ONLY the AuthProvider component.
 *        AuthContext itself is re-exported from a dedicated file so React's
 *        fast-refresh plugin does not complain about mixed exports.
 *
 * FIX 2 (Login 401): login() now accepts a single `credentials` object
 *        { email, password } instead of two separate arguments.
 *        LoginPage was calling login(formData) which passed an object, but the
 *        old signature was login(email, password) so `email` received the whole
 *        object and `password` was undefined → FastAPI got username=undefined → 401.
 *
 * FIX 3 (result.success): login() and register() now return a consistent
 *        { success: true, user } / { success: false, error: '...' } shape
 *        instead of throwing, so LoginPage/RegisterPage .success checks work.
 */

import { useState } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContextDef';

export const AuthProvider = ({ children }) => {
  // Initialize user state from localStorage BEFORE component mounts
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      return null;
    }
  });
  
  const [loading] = useState(false);

  // No need for useEffect to rehydrate since we initialize from localStorage above
  // This prevents the setState synchronous call warning

  /**
   * LOGIN
   * Accepts a credentials object: { email, password }
   * Returns { success: true, user } or { success: false, error: string }
   */
  const login = async (credentials) => {
    try {
      // FastAPI OAuth2PasswordRequestForm requires form-urlencoded
      const params = new URLSearchParams();
      params.append('username', credentials.email);   // FastAPI key is 'username'
      params.append('password', credentials.password);

      const response = await api.post('/login', params, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      const { access_token, user: userData } = response.data;

      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      return { success: true, user: userData };
    } catch (err) {
      const detail = err.response?.data?.detail || err.message || 'Login failed';
      return { success: false, error: detail };
    }
  };

  /**
   * REGISTER
   * Accepts a user data object: { name, email, password, role, phone, address }
   * Returns { success: true } or { success: false, error: string }
   */
  const register = async (userData) => {
    try {
      const response = await api.post('/register', userData);
      return { success: true, data: response.data };
    } catch (err) {
      const detail = err.response?.data?.detail || err.message || 'Registration failed';
      return { success: false, error: detail };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateUser = (updatedUserData) => {
    const newUser = { ...user, ...updatedUserData };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
