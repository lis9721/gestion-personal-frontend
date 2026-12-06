import { useState } from 'react';
import { authService } from '../../services/authService';
import { useRun } from '../../hooks/useRun';
import { Page, H, T } from '../../components/Layout';
import Msg from '../../components/Msg';
import Field from '../../components/Field';
import Btn from '../../components/Btn';

export default function RegistroScreen({ ir }) {
  const [nombre, setNombre] = useState(''), [correo, setCorreo] = useState(''), [password, setPassword] = useState('');
  const [err, run] = useRun();
  const crear = () => run(async () => { const r = await authService.registro({ correo, password, nombre }); ir('verificar', r.mensaje); });

  return (
    <Page>
      <H>Crear cuenta</H>
      <Msg err={err} />
      <Field label="Nombre" value={nombre} onChangeText={setNombre} autoCapitalize="words" />
      <Field label="Correo" value={correo} onChangeText={setCorreo} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <T>Mínimo 8 caracteres, con mayúscula, minúscula y número.</T>
      <Btn title="Crear cuenta" onPress={crear} />
      <Btn k="s" title="Ya tengo cuenta" onPress={() => ir('login')} />
    </Page>
  );
}
