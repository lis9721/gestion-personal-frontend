import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { C } from './src/theme/colors';
import AuthStack from './src/navigation/AuthStack';
import AppTabs from './src/navigation/AppTabs';

function Raiz() {
  const { cuenta } = useAuth();
  return (
    <View style={{ flex: 1, backgroundColor: C.rosa }}>
      <StatusBar style={cuenta ? 'light' : 'dark'} />
      {cuenta ? <AppTabs /> : <AuthStack />}
    </View>
  );
}

export default function App() {
  return <AuthProvider><Raiz /></AuthProvider>;
}
