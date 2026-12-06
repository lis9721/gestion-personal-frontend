// Cliente HTTP común. Las variables EXPO_PUBLIC_* se escriben literales para que Expo las incruste.
const BASES = {
  auth: process.env.EXPO_PUBLIC_AUTH_URL,
  gestion: process.env.EXPO_PUBLIC_GESTION_URL,
  reportes: process.env.EXPO_PUBLIC_REPORTES_URL
};
let token = null; // el JWT vive solo en memoria
export const setToken = (t) => { token = t; };
export const getToken = () => token;
export const baseDe = (servicio) => BASES[servicio];

export async function http(servicio, ruta, { method = 'GET', body, blob } = {}) {
  const res = await fetch(`${BASES[servicio]}/api${ruta}`, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    let e = {};
    try { e = await res.json(); } catch { /* sin cuerpo JSON */ }
    const det = (e.detalles || []).map((d) => d.mensaje).join('. ');
    throw new Error([e.error || `Error ${res.status}`, det].filter(Boolean).join(': '));
  }
  return blob ? res.blob() : res.json();
}
