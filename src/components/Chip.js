import { Pressable, Text } from 'react-native';
import { C } from '../theme/colors';

export default function Chip({ title, on, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ backgroundColor: on ? C.mora : C.antiguo, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: C.mora }}>
      <Text style={{ color: on ? C.rosa : C.ciruela }}>{title}</Text>
    </Pressable>
  );
}
