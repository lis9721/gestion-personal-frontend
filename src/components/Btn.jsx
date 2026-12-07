import { Pressable, Text } from 'react-native';
import { C } from '../theme/colors';

const K = { p: [C.mora, C.rosa], s: [C.niebla, C.ciruela], d: [C.cereza, C.rosa] }; // principal, secundario, peligro
export default function Btn({ title, onPress, k = 'p', off }) {
  const [bg, fg] = K[k];
  return (
    <Pressable accessibilityRole="button" disabled={off} onPress={onPress} style={{ backgroundColor: bg, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 8, alignItems: 'center', opacity: off ? 0.5 : 1 }}>
      <Text style={{ color: fg, fontWeight: '700' }}>{title}</Text>
    </Pressable>
  );
}
