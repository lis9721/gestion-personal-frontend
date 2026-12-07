import { useState } from 'react';
import { Linking, Platform, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import { useRun } from '../../hooks/useRun';
import { createPkcePair } from '../../utils/pkce';
import { Page, H, T, Row } from '../../../components/Layout';
import Card from '../../../components/Card';
import Msg from '../../../components/Msg';
import Field from '../../../components/Field';
import Btn from '../../../components/Btn';

export default function LoginScreen({ errorInicial }) {
  const { entrar } = useAuth();
  const router = useRouter();
  const { aviso } = useLocalSearchParams();
  const [correo, setCorreo] = useState(''), [password, setPassword] = useState('');
  const [err, run] = useRun();

  const social = (proveedor) =>
    run(async () => {
      const pkce = await createPkcePair();
      const url = authService.urlOAuth(proveedor, pkce);
      if (Platform.OS === 'web') window.location.assign(url);
      else await Linking.openURL(url);
    });

  return (
    <Page centrar>
      <Card style={{ padding: 22, gap: 14 }}>
        <View style={{ gap: 4 }}>
          <H centro>Iniciar sesión</H>
          <T centro suave>Accede para gestionar personal y explorar el menú</T>
        </View>
        <Msg err={err || errorInicial} ok={typeof aviso === 'string' ? aviso : undefined} />
        <Field label="Correo" value={correo} onChangeText={setCorreo} autoCapitalize="none" keyboardType="email-address" placeholder="tucorreo@ejemplo.com" />
        <Field label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />
        <Btn title="Entrar" onPress={() => run(async () => entrar(await authService.login({ correo, password })))} />
        <Row centro>
          <Btn k="s" title="Entrar con Google" onPress={() => social('google')} />
          <Btn k="s" title="Entrar con Facebook" onPress={() => social('facebook')} />
        </Row>
        <Row centro>
          <Btn k="s" title="Crear cuenta" onPress={() => router.push('/(auth)/registro')} />
          <Btn k="s" title="Verificar mi correo" onPress={() => router.push('/(auth)/verificar')} />
        </Row>
      </Card>
    </Page>
  );
}
