import * as Crypto from 'expo-crypto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const PKCE_KEY = '@auth_pkce_verifier';

const toBase64Url = (bytes) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

// Genera par PKCE (code_verifier + code_challenge S256) y guarda el verifier de forma local (nunca en la URL)
export async function createPkcePair() {
  const randomBytes = await Crypto.getRandomBytesAsync(48);
  const codeVerifier = toBase64Url(randomBytes);
  const digest = await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new TextEncoder().encode(codeVerifier));
  const codeChallenge = toBase64Url(new Uint8Array(digest));

  await AsyncStorage.setItem(PKCE_KEY, codeVerifier);
  if (Platform.OS === 'web' && typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(PKCE_KEY, codeVerifier);
  }
  return { codeVerifier, codeChallenge, codeChallengeMethod: 'S256' };
}

export async function consumePkceVerifier() {
  let verifier = null;
  if (Platform.OS === 'web' && typeof sessionStorage !== 'undefined') {
    verifier = sessionStorage.getItem(PKCE_KEY);
    sessionStorage.removeItem(PKCE_KEY);
  }
  if (!verifier) {
    verifier = await AsyncStorage.getItem(PKCE_KEY);
  }
  await AsyncStorage.removeItem(PKCE_KEY);
  return verifier;
}
