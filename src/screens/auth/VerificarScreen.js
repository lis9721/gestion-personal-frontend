import { useState } from 'react';
import { authService } from '../../services/authService';
import { useRun } from '../../hooks/useRun';
import { Page, H } from '../../components/Layout';
import Msg from '../../components/Msg';
import Field from '../../components/Field';
import Btn from '../../components/Btn';

export default function VerificarScreen({ ir, aviso }) {
  const [correo, setCorreo] = useState(''), [codigo, setCodigo] = useState('');
  const [ok, setOk] = useState(aviso);
  const [err, run] = useRun();
  const verificar = () => run(async () => { const r = await authService.verificar({ correo, codigo }); ir('login', r.mensaje); });
  const reenviar = () => run(async () => { const r = await authService.reenviar(correo); setOk(r.mensaje); });

  return (
    <Page>
      <H>Verificar correo</H>
      <Msg err={err} ok={ok} />
      <Field label="Correo" value={correo} onChangeText={setCorreo} autoCapitalize="none" keyboardType="email-address" />
      <Field label="Código de 6 dígitos" value={codigo} onChangeText={setCodigo} keyboardType="numeric" maxLength={6} />
      <Btn title="Verificar" onPress={verificar} />
      <Btn k="s" title="Reenviar código" onPress={reenviar} />
      <Btn k="s" title="Volver a iniciar sesión" onPress={() => ir('login')} />
    </Page>
  );
}
