import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { useOAuthReturn } from '../src/hooks/useOAuthReturn';
import { C } from '../src/theme/colors';

function RootNavigator() {
  const { cuenta, cargando, entrar } = useAuth();
  const [errorOAuth, setErrorOAuth] = useState(null);
  const segments = useSegments();
  const router = useRouter();

  useOAuthReturn(
    (sesion) => {
      setErrorOAuth(null);
      entrar(sesion);
    },
    (msg) => setErrorOAuth(msg)
  );

  useEffect(() => {
    if (cargando) return;
    const enAuth = segments[0] === '(auth)';
    if (!cuenta && !enAuth) {
      router.replace(errorOAuth ? { pathname: '/(auth)/login', params: { errorInicial: errorOAuth } } : '/(auth)/login');
    } else if (cuenta && enAuth) {
      router.replace('/(tabs)');
    }
  }, [cuenta, cargando, segments, errorOAuth]);

  if (cargando) {
    return (
      <View style={{ flex: 1, backgroundColor: C.fondo, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={C.mora} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
