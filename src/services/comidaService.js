import { http } from './http.js';

// La API Food Delivery responde { success, message, total, data }: aquí se devuelve solo "data".
const datos = (r) => r.data;
const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // la API busca con una expresión regular
const consulta = (o) => {
  const p = Object.entries(o).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  return p ? `?${p}` : '';
};

export const comidaService = {
  paises: async () => datos(await http('comida', '/countries')),
  categoriasDePais: async (paisId) => datos(await http('comida', `/countries/${paisId}/categories`)),
  platos: async ({ pais, categoria, buscar } = {}) =>
    datos(await http('comida', `/products${consulta({ country: pais, category: categoria, search: buscar && escapar(buscar.trim()) })}`)),
  plato: async (id) => datos(await http('comida', `/products/${id}`))
};
