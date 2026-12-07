import { View } from 'react-native';
import { C, S } from '../src/theme/colors';

export default function Card({ children, style }) {
  return (
    <View style={[{ backgroundColor: C.superficie, borderRadius: 14, padding: 16, gap: 8, borderWidth: 1, borderColor: C.borde }, S.card, style]}>
      {children}
    </View>
  );
}
