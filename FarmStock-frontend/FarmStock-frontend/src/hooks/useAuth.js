// import { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }
//   return context;
// };



/**
 * useAuth.js
 *
 * Custom hook to consume the AuthContext.
 * Imports AuthContext from AuthContextDef.jsx (not AuthContext.jsx) so that
 * the import graph stays clean — AuthContext.jsx only exports a component.
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContextDef';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
