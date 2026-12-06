import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOAuthReturn } from '../hooks/useOAuthReturn';
import LoginScreen from '../screens/auth/LoginScreen';
import RegistroScreen from '../screens/auth/RegistroScreen';
import VerificarScreen from '../screens/auth/VerificarScreen';

// Pantallas sin sesión: login, registro y verificación
export default function AuthStack() {
  const { entrar } = useAuth();
  const [pantalla, setPantalla] = useState('login');
  const [aviso, setAviso] = useState('');   // mensaje de éxito que pasa de una pantalla a otra
  const [errorOAuth, setErrorOAuth] = useState('');
  useOAuthReturn(entrar, setErrorOAuth);

  const ir = (p, msg = '') => { setPantalla(p); setAviso(msg); setErrorOAuth(''); };
  if (pantalla === 'registro') return <RegistroScreen ir={ir} />;
  if (pantalla === 'verificar') return <VerificarScreen ir={ir} aviso={aviso} />;
  return <LoginScreen ir={ir} aviso={aviso} errorInicial={errorOAuth} />;
}
