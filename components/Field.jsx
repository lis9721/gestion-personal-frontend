import { View, Text, TextInput } from 'react-native';
import { C } from '../src/theme/colors';

export default function Field({ label, ...props }) {
  return (
    <View style={{ gap: 6 }}>
      {label ? <Text style={{ color: C.mora, fontWeight: '700', fontSize: 13 }}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#98828f"
        {...props}
        style={{
          backgroundColor: '#ffffff',
          borderWidth: 1.5,
          borderColor: C.borde,
          borderRadius: 10,
          paddingHorizontal: 14,
          paddingVertical: 11,
          fontSize: 15,
          color: C.ciruela,
        }}
      />
    </View>
  );
}
