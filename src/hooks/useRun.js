import { useState } from 'react';

// Ejecuta una acción async y guarda el mensaje de error para mostrarlo en pantalla
export function useRun() {
  const [err, setErr] = useState('');
  const run = async (fn) => { setErr(''); try { return await fn(); } catch (e) { setErr(e.message || 'No se pudo conectar con el servicio'); } };
  return [err, run, setErr];
}
