import { useState } from 'react';
import { Platform, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { C } from '../theme/colors';
import Btn from '../components/Btn';
import Chip from '../components/Chip';
import { Row } from '../components/Layout';
import PersonasScreen from '../screens/personas/PersonasScreen';
import RedesScreen from '../screens/redes/RedesScreen';
import ReporteScreen from '../screens/reportes/ReporteScreen';

const TABS = [['personas', 'Personas', PersonasScreen], ['redes', 'Redes', RedesScreen], ['reporte', 'Reporte', ReporteScreen]];

// Pantallas con sesión: cabecera + pestañas
export default function AppTabs() {
  const { cuenta, salir } = useAuth();
  const [tab, setTab] = useState('personas');
  const Pantalla = TABS.find(([k]) => k === tab)[2];
  return (
    <View style={{ flex: 1, backgroundColor: C.rosa }}>
      <View style={{ backgroundColor: C.ciruela, padding: 12, paddingTop: Platform.OS === 'web' ? 12 : 40, gap: 8 }}>
        <Row><Chip title={`Sesión: ${cuenta.nombre || cuenta.correo}`} on /><Btn k="s" title="Cerrar sesión" onPress={salir} /></Row>
        <Row>{TABS.map(([k, t]) => <Chip key={k} title={t} on={tab === k} onPress={() => setTab(k)} />)}</Row>
      </View>
      <Pantalla />
    </View>
  );
}
