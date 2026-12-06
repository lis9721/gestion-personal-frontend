import { http, baseDe } from './http';

export const authService = {
  registro: (d) => http('auth', '/auth/registro', { method: 'POST', body: d }),
  verificar: (d) => http('auth', '/auth/verificar', { method: 'POST', body: d }),
  reenviar: (correo) => http('auth', '/auth/reenviar-verificacion', { method: 'POST', body: { correo } }),
  login: (d) => http('auth', '/auth/login', { method: 'POST', body: d }),
  canjear: (codigo) => http('auth', '/auth/oauth/token', { method: 'POST', body: { codigo } }),
  urlOAuth: (proveedor) => `${baseDe('auth')}/api/auth/${proveedor}` // 'google' | 'facebook'
};
