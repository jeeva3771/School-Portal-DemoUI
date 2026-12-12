import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { USERS } from '../data';
import { authenticate } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const signIn = useCallback((credentials) => {
    const result = authenticate(credentials);
    if (result.ok) setUser(USERS[credentials.role]);
    return result;
  }, []);

  // Demo helpers: jump straight into a role (used by "Switch role" and demo credentials).
  const switchRole = useCallback((role) => setUser(USERS[role]), []);
  const signOut = useCallback(() => setUser(null), []);

  const value = useMemo(() => ({ user, signIn, switchRole, signOut }), [user, signIn, switchRole, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
