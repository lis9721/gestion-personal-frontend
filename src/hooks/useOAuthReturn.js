import { useEffect } from 'react';
import { Linking, Platform } from 'react-native';
import { authService } from '../services/authService';
import { consumePkceVerifier } from '../utils/pkce';

// Google/Facebook regresan a la app con ?codigo=... (un solo uso, sin token en la URL)
export function useOAuthReturn(onToken, onError) {
  useEffect(() => {
    const leer = async (url) => {
      const c = /[?&]codigo=([^&#]+)/.exec(url || '');
      const e = /[?&]error=([^&#]+)/.exec(url || '');
      if ((c || e) && Platform.OS === 'web') {
        window.history.replaceState(null, '', window.location.pathname);
      }
      if (e) onError(decodeURIComponent(e[1].replace(/\+/g, ' ')));
      if (c) {
        try {
          const verifier = await consumePkceVerifier();
          onToken(await authService.canjear(decodeURIComponent(c[1]), verifier));
        } catch (x) {
          onError(x.message);
        }
      }
    };
    Linking.getInitialURL().then(leer);
    const s = Linking.addEventListener('url', ({ url }) => leer(url));
    return () => s.remove();
  }, []);
}
