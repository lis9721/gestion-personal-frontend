import { Text } from 'react-native';
import { C } from '../theme/colors';

// Muestra un error (rojo) o un aviso (azul); no pinta nada si no hay texto
export default function Msg({ err, ok }) {
  if (!err && !ok) return null;
  return <Text accessibilityLiveRegion="polite" style={{ backgroundColor: err ? C.cereza : C.niebla, color: err ? C.rosa : C.ciruela, padding: 10, borderRadius: 8 }}>{err || ok}</Text>;
}
