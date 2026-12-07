import { View, Text, ScrollView } from 'react-native';
import { C } from '../theme/colors';

// centrar: coloca el contenido en el centro de la pantalla (vertical y horizontal), con ancho de tarjeta
export const Page = ({ children, centrar }) => (
  <ScrollView style={{ flex: 1, backgroundColor: C.rosa }}
    contentContainerStyle={[{ padding: 16, gap: 12, maxWidth: 720, width: '100%', alignSelf: 'center' }, centrar && { flexGrow: 1, justifyContent: 'center', maxWidth: 440 }]}>
    {children}
  </ScrollView>
);
export const H = ({ children, centro }) => <Text style={{ fontSize: 22, fontWeight: '700', color: C.mora, textAlign: centro ? 'center' : 'left' }}>{children}</Text>;
export const T = ({ children, b, centro }) => <Text style={[{ color: C.ciruela }, b && { fontWeight: '700' }, centro && { textAlign: 'center' }]}>{children}</Text>;
export const Row = ({ children, centro }) => <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: centro ? 'center' : 'flex-start' }}>{children}</View>;