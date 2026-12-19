import { createContext, useCallback, useContext } from 'react';
import useLocalStorage from '../utils/useLocalStorage';

const AuthContext = createContext(null);

// Simulated session only: no credentials are ever stored.
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('lk_user', null); // { name, contact }
  const login = useCallback((profile) => setUser(profile), [setUser]);
  const logout = useCallback(() => setUser(null), [setUser]);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
