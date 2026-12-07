import { View, Text, TextInput } from 'react-native';
import { C } from '../theme/colors';

export default function Field({ label, ...props }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ color: C.ciruela, fontWeight: '700' }}>{label}</Text>
      <TextInput placeholderTextColor="#7a6270" {...props} style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: C.mora, borderRadius: 8, padding: 10, color: C.ciruela }} />
    </View>
  );
}
