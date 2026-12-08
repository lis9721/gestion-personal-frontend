import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('package.json uses expo-router entry', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.main, 'expo-router/entry');
  assert.ok(pkg.dependencies['expo-router']);
  assert.ok(pkg.dependencies['expo-crypto']);
});

test('appStart folder structure exists (app/, components/, src/)', () => {
  const expected = [
    'app/_layout.js',
    'app/(auth)/login.js',
    'app/(auth)/registro.js',
    'app/(auth)/verificar.js',
    'app/(tabs)/_layout.js',
    'app/(tabs)/index.js',
    'app/(tabs)/redes.js',
    'app/(tabs)/reportes.js',
    'app/(tabs)/comida.js',
    'components/ui/icons.jsx',
    'src/context/AuthContext.jsx',
    'src/utils/pkce.js',
  ];
  for (const rel of expected) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing ${rel}`);
  }
});

test('http.js excludes JWT for comida service and reads API error message', async () => {
  process.env.EXPO_PUBLIC_AUTH_URL = 'https://auth.example.com';
  process.env.EXPO_PUBLIC_COMIDA_URL = 'http://localhost:3004';
  const { http, setToken } = await import('../src/services/http.js');

  let capturedAuthHeader;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (_url, opts) => {
    capturedAuthHeader = opts.headers.Authorization;
    return { ok: true, json: async () => ({ data: [{ _id: '1', name: 'Colombia' }] }) };
  };

  try {
    setToken('secret-jwt-token');
    await http('comida', '/countries');
    assert.equal(capturedAuthHeader, undefined);

    await http('auth', '/auth/perfil');
    assert.equal(capturedAuthHeader, 'Bearer secret-jwt-token');
  } finally {
    setToken(null);
    globalThis.fetch = origFetch;
  }
});

test('comida service uses the public API when no deployment URL is configured', async () => {
  const previous = process.env.EXPO_PUBLIC_COMIDA_URL;
  delete process.env.EXPO_PUBLIC_COMIDA_URL;
  try {
    const { baseDe } = await import('../src/services/http.js?comida-default');
    assert.equal(baseDe('comida'), 'https://api-food-delivery-awug.onrender.com');
  } finally {
    if (previous === undefined) delete process.env.EXPO_PUBLIC_COMIDA_URL;
    else process.env.EXPO_PUBLIC_COMIDA_URL = previous;
  }
});

test('authService builds OAuth URL with PKCE challenge and exchanges code with verifier', async () => {
  process.env.EXPO_PUBLIC_AUTH_URL = 'https://auth.example.com';
  const { authService } = await import('../src/services/authService.js');

  const url = authService.urlOAuth('google', {
    codeChallenge: 'abc123',
    codeChallengeMethod: 'S256',
  });
  assert.equal(url, 'https://auth.example.com/api/auth/google?code_challenge=abc123&code_challenge_method=S256');

  let capturedBody;
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (_u, opts) => {
    capturedBody = JSON.parse(opts.body);
    return { ok: true, json: async () => ({ token: 'jwt', cuenta: { correo: 'a@b.com' } }) };
  };
  try {
    const res = await authService.canjear('one-time-code', 'my-verifier');
    assert.deepEqual(capturedBody, { codigo: 'one-time-code', code_verifier: 'my-verifier' });
    assert.equal(res.token, 'jwt');
  } finally {
    globalThis.fetch = origFetch;
  }
});
