import { View } from 'react-native';
import { C } from '../theme/colors';

export default function Card({ children }) {
  return <View style={{ backgroundColor: C.antiguo, borderRadius: 10, padding: 12, gap: 6 }}>{children}</View>;
}
