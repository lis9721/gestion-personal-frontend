import { useEffect } from 'react';
import { Linking, Platform } from 'react-native';
import { authService } from '../services/authService';

// Google/Facebook regresan a la app con ?codigo=... (un solo uso) o ?error=...
export function useOAuthReturn(onToken, onError) {
  useEffect(() => {
    const leer = async (url) => {
      const c = /[?&]codigo=([^&#]+)/.exec(url || ''), e = /[?&]error=([^&#]+)/.exec(url || '');
      if (e) onError(decodeURIComponent(e[1].replace(/\+/g, ' ')));
      if (c) { try { onToken(await authService.canjear(decodeURIComponent(c[1]))); } catch (x) { onError(x.message); } }
      if ((c || e) && Platform.OS === 'web') window.history.replaceState(null, '', window.location.pathname);
    };
    Linking.getInitialURL().then(leer);
    const s = Linking.addEventListener('url', ({ url }) => leer(url));
    return () => s.remove();
  }, []);
}
