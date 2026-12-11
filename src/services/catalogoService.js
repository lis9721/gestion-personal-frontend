import { http } from './http';

const datos = (r) => r.data;

export const catalogoService = {
  paises: async () => datos(await http('gestion', '/comida/paises')),
  crearPais: async (pais) => datos(await http('gestion', '/comida/paises', { method: 'POST', body: pais })),
  actualizarPais: async (id, pais) => datos(await http('gestion', `/comida/paises/${id}`, { method: 'PUT', body: pais })),
  eliminarPais: (id) => http('gestion', `/comida/paises/${id}`, { method: 'DELETE' }),
  platos: async () => datos(await http('gestion', '/comida/platos')),
  crearPlato: async (plato) => datos(await http('gestion', '/comida/platos', { method: 'POST', body: plato })),
  actualizarPlato: async (id, plato) => datos(await http('gestion', `/comida/platos/${id}`, { method: 'PUT', body: plato })),
  eliminarPlato: (id) => http('gestion', `/comida/platos/${id}`, { method: 'DELETE' })
};
