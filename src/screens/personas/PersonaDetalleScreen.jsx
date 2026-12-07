import { View } from 'react-native';
import { Page, H, T } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Btn from '../../../components/Btn';
import TelefonosSection from '../../../components/personas/TelefonosSection';
import PerfilesSection from '../../../components/personas/PerfilesSection';

export default function PersonaDetalleScreen({ persona, redes, error, run, recargar, volver }) {
  return (
    <Page>
      <H>{persona.nombreCompleto}</H>
      <T>{persona.edad} años · {persona.ciudadDomicilio} · nació el {String(persona.fechaNacimiento).slice(0, 10)}</T>
      <Msg err={error} />
      <TelefonosSection persona={persona} run={run} recargar={recargar} />
      <View style={{ height: 8 }} />
      <PerfilesSection persona={persona} redes={redes} run={run} recargar={recargar} />
      <Btn k="s" title="Volver a la lista" onPress={volver} />
    </Page>
  );
}
