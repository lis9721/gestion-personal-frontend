import { View, Text, ScrollView } from 'react-native';
import { C } from '../src/theme/colors';

// centrar: coloca el contenido en el centro de la pantalla (vertical y horizontal), con ancho de tarjeta
export const Page = ({ children, centrar }) => (
  <ScrollView
    style={{ flex: 1, backgroundColor: C.fondo }}
    contentContainerStyle={[
      { padding: 20, gap: 14, maxWidth: 780, width: '100%', alignSelf: 'center' },
      centrar && { flexGrow: 1, justifyContent: 'center', maxWidth: 440 },
    ]}
  >
    {children}
  </ScrollView>
);

export const H = ({ children, centro }) => (
  <Text style={{ fontSize: 24, fontWeight: '800', letterSpacing: -0.3, color: C.ciruela, textAlign: centro ? 'center' : 'left' }}>
    {children}
  </Text>
);

export const T = ({ children, b, centro, suave }) => (
  <Text style={[{ fontSize: 15, lineHeight: 21, color: suave ? C.sutil : C.ciruela }, b && { fontWeight: '700' }, centro && { textAlign: 'center' }]}>
    {children}
  </Text>
);

export const Row = ({ children, centro }) => (
  <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap', alignItems: 'center', justifyContent: centro ? 'center' : 'flex-start' }}>
    {children}
  </View>
);
