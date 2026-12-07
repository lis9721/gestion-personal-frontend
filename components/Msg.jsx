import { View, Text } from 'react-native';
import { C } from '../src/theme/colors';

// Muestra un error (rojo) o un aviso (azul); no pinta nada si no hay texto
export default function Msg({ err, ok }) {
  if (!err && !ok) return null;
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        backgroundColor: err ? C.errorFondo : C.nieblaSuave,
        borderLeftWidth: 4,
        borderLeftColor: err ? C.cereza : C.mora,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 10,
      }}
    >
      <Text style={{ color: err ? C.cereza : C.ciruela, fontWeight: '600', fontSize: 14 }}>{err || ok}</Text>
    </View>
  );
}
