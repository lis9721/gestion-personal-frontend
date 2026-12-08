import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { http, setOnUnauthorized, setToken } from '../services/http';

const SESSION_KEY = '@auth_session';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [cuenta, setCuenta] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setOnUnauthorized(() => { salir(); });

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          if (saved?.token && saved?.cuenta) {
            setToken(saved.token);
            setCuenta(saved.cuenta);
            // Si venció, el 401 ejecuta salir(); sin red se conserva la sesión local.
            http('auth', '/auth/perfil').catch(() => {});
          }
        }
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  const entrar = async ({ token, cuenta: c }) => {
    setToken(token);
    setCuenta(c);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({ token, cuenta: c }));
  };

  const salir = async () => {
    setToken(null);
    setCuenta(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ cuenta, cargando, entrar, salir }}>
      {children}
    </AuthContext.Provider>
  );
}
