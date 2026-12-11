import Ionicons from '@expo/vector-icons/Ionicons';
import { C } from '../../src/theme/colors';

export const IconPersonas = ({ color = C.mora, size = 22 }) => (
  <Ionicons name="people-outline" size={size} color={color} />
);

export const IconRedes = ({ color = C.mora, size = 22 }) => (
  <Ionicons name="share-social-outline" size={size} color={color} />
);

export const IconReportes = ({ color = C.mora, size = 22 }) => (
  <Ionicons name="document-text-outline" size={size} color={color} />
);

export const IconCatalogo = ({ color = C.mora, size = 22 }) => (
  <Ionicons name="storefront-outline" size={size} color={color} />
);

export const IconLogout = ({ color = C.rosa, size = 18 }) => (
  <Ionicons name="log-out-outline" size={size} color={color} />
);
