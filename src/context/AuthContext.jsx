import { createContext, useContext, useState } from 'react';
import { setToken } from '../services/http';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [cuenta, setCuenta] = useState(null);
  const entrar = ({ token, cuenta: c }) => { setToken(token); setCuenta(c); };
  const salir = () => { setToken(null); setCuenta(null); };
  return <AuthContext.Provider value={{ cuenta, entrar, salir }}>{children}</AuthContext.Provider>;
}
