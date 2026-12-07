import { Pressable, Text } from 'react-native';
import { C } from '../src/theme/colors';

const K = {
  p: [C.mora, '#ffffff', C.mora], // principal
  s: [C.nieblaSuave, C.ciruela, C.niebla], // secundario
  d: [C.cereza, '#ffffff', C.cereza], // peligro
};

export default function Btn({ title, onPress, k = 'p', off }) {
  const [bg, fg, border] = K[k];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={off}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: bg,
        paddingVertical: 11,
        paddingHorizontal: 16,
        borderRadius: 10,
        borderWidth: k === 's' ? 1 : 0,
        borderColor: border,
        alignItems: 'center',
        opacity: off ? 0.5 : pressed ? 0.85 : 1,
        transform: [{ scale: pressed && !off ? 0.985 : 1 }],
      })}
    >
      <Text style={{ color: fg, fontWeight: '700', fontSize: 14 }}>{title}</Text>
    </Pressable>
  );
}
