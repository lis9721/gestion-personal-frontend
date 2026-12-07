import { http, baseDe } from './http.js';

export const authService = {
  registro: (d) => http('auth', '/auth/registro', { method: 'POST', body: d }),
  verificar: (d) => http('auth', '/auth/verificar', { method: 'POST', body: d }),
  reenviar: (correo) => http('auth', '/auth/reenviar-verificacion', { method: 'POST', body: { correo } }),
  login: (d) => http('auth', '/auth/login', { method: 'POST', body: d }),
  canjear: (codigo, code_verifier) =>
    http('auth', '/auth/oauth/token', {
      method: 'POST',
      body: { codigo, ...(code_verifier ? { code_verifier } : {}) },
    }),
  urlOAuth: (proveedor, pkce) => {
    const base = `${baseDe('auth')}/api/auth/${proveedor}`;
    if (!pkce) return base;
    const qs = new URLSearchParams({
      code_challenge: pkce.codeChallenge,
      code_challenge_method: pkce.codeChallengeMethod,
    });
    return `${base}?${qs.toString()}`;
  },
};
