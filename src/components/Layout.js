import { View, Text, ScrollView } from 'react-native';
import { C } from '../theme/colors';

export const Page = ({ children }) => (
  <ScrollView style={{ flex: 1, backgroundColor: C.rosa }} contentContainerStyle={{ padding: 16, gap: 12, maxWidth: 720, width: '100%', alignSelf: 'center' }}>{children}</ScrollView>
);
export const H = ({ children }) => <Text style={{ fontSize: 22, fontWeight: '700', color: C.mora }}>{children}</Text>;
export const T = ({ children, b }) => <Text style={[{ color: C.ciruela }, b && { fontWeight: '700' }]}>{children}</Text>;
export const Row = ({ children }) => <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>{children}</View>;
