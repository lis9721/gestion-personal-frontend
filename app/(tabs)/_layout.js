import { Pressable, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { C } from '../../src/theme/colors';
import { IconCatalogo, IconLogout, IconPersonas, IconRedes, IconReportes } from '../../components/ui/icons';

export default function TabsLayout() {
  const { cuenta, salir } = useAuth();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: C.ciruela },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: C.mora,
        tabBarInactiveTintColor: C.sutil,
        tabBarStyle: { backgroundColor: C.superficie, borderTopColor: C.borde },
        headerRight: () => (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginRight: 14 }}>
            <Text style={{ color: C.rosa, fontSize: 13, fontWeight: '600' }} numberOfLines={1}>
              {cuenta?.nombre || cuenta?.correo || ''}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={salir}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                backgroundColor: 'rgba(255,255,255,0.12)',
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 8,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <IconLogout />
              <Text style={{ color: C.rosa, fontWeight: '700', fontSize: 12 }}>Salir</Text>
            </Pressable>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Personas',
          tabBarIcon: ({ color, size }) => <IconPersonas color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="redes"
        options={{
          title: 'Redes',
          tabBarIcon: ({ color, size }) => <IconRedes color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="reportes"
        options={{
          title: 'Reporte',
          tabBarIcon: ({ color, size }) => <IconReportes color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="catalogo"
        options={{
          title: 'Mi catálogo',
          tabBarIcon: ({ color, size }) => <IconCatalogo color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
