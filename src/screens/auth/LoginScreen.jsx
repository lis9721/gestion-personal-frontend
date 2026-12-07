import { useState } from 'react';
import { Linking, Platform } from 'react-native';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { useRun } from '../../hooks/useRun';
import { Page, H, Row } from '../../components/Layout';
import Msg from '../../components/Msg';
import Field from '../../components/Field';
import Btn from '../../components/Btn';

export default function LoginScreen({ ir, aviso, errorInicial }) {
  const { entrar } = useAuth();
  const [correo, setCorreo] = useState(''), [password, setPassword] = useState('');
  const [err, run] = useRun();
  const social = (p) => { const u = authService.urlOAuth(p); return Platform.OS === 'web' ? window.location.assign(u) : Linking.openURL(u); };

  return (
    <Page centrar>
      <H centro>Iniciar sesión</H>
      <Msg err={err || errorInicial} ok={aviso} />
      <Field label="Correo" value={correo} onChangeText={setCorreo} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <Btn title="Entrar" onPress={() => run(async () => entrar(await authService.login({ correo, password })))} />
      <Row centro><Btn k="s" title="Entrar con Google" onPress={() => social('google')} /><Btn k="s" title="Entrar con Facebook" onPress={() => social('facebook')} /></Row>
      <Row centro><Btn k="s" title="Crear cuenta" onPress={() => ir('registro')} /><Btn k="s" title="Verificar mi correo" onPress={() => ir('verificar')} /></Row>
    </Page>
  );
}