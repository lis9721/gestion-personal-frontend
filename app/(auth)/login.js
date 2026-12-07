import { useLocalSearchParams } from 'expo-router';
import LoginScreen from '../../src/screens/auth/LoginScreen';

export default function LoginRoute() {
  const { errorInicial } = useLocalSearchParams();
  return <LoginScreen errorInicial={typeof errorInicial === 'string' ? errorInicial : undefined} />;
}
