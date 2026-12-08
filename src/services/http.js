// Cliente HTTP común. Las variables EXPO_PUBLIC_* se escriben literales para que Expo las incruste.
const COMIDA_API_PUBLICA = 'https://api-food-delivery-awug.onrender.com';
const BASES = {
  auth: process.env.EXPO_PUBLIC_AUTH_URL,
  gestion: process.env.EXPO_PUBLIC_GESTION_URL,
  reportes: process.env.EXPO_PUBLIC_REPORTES_URL,
  comida: process.env.EXPO_PUBLIC_COMIDA_URL || COMIDA_API_PUBLICA // API Food Delivery (Node + MongoDB): consulta pública
};
const SIN_TOKEN = ['comida']; // servicios ajenos al backend de personal: no reciben el JWT de la sesión
let token = null; // el JWT vive solo en memoria
let alExpirar = null;
export const setToken = (t) => { token = t; };
export const getToken = () => token;
export const baseDe = (servicio) => BASES[servicio];
export const setOnUnauthorized = (fn) => { alExpirar = fn; };
// Un 401 de login no cierra nada: solo se actúa si ya había una sesión activa.
export const avisarSesionExpirada = () => { if (token && alExpirar) alExpirar(); };

export async function http(servicio, ruta, { method = 'GET', body, blob } = {}) {
  if (!BASES[servicio]) throw new Error(`Falta la dirección del servicio "${servicio}". Configure EXPO_PUBLIC_${servicio.toUpperCase()}_URL en .env o en el entorno de despliegue y reconstruya.`);
  const res = await fetch(`${BASES[servicio]}/api${ruta}`, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token && !SIN_TOKEN.includes(servicio) ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    if (res.status === 401 && !SIN_TOKEN.includes(servicio)) avisarSesionExpirada();
    let e = {};
    try { e = await res.json(); } catch { /* sin cuerpo JSON */ }
    const det = (e.detalles || []).map((d) => d.mensaje).join('. ');
    throw new Error([e.error || e.message || `Error ${res.status}`, det].filter(Boolean).join(': '));
  }
  return blob ? res.blob() : res.json();
}
