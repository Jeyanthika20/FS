/**
 * AuthContextDef.jsx
 *
 * Exports ONLY the AuthContext object (not a component).
 * Kept in a separate file so that AuthContext.jsx can export only the
 * AuthProvider component, satisfying React Fast Refresh which requires
 * each file to export only components OR only non-component values.
 *
 * Both useAuth.js and AuthContext.jsx import from here.
 */

import { createContext } from 'react';

export const AuthContext = createContext(null);
