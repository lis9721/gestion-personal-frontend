import { Pressable, Text } from 'react-native';
import { C } from '../src/theme/colors';

export default function Chip({ title, on, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: on ? C.mora : C.superficie,
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: on ? C.mora : C.borde,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <Text style={{ color: on ? '#ffffff' : C.ciruela, fontWeight: on ? '700' : '600', fontSize: 13 }}>{title}</Text>
    </Pressable>
  );
}
