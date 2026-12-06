import { http } from './http';

export const personaService = {
  detalle: () => http('gestion', '/usuarios/detalle'), // personas con teléfonos y perfiles
  crear: (d) => http('gestion', '/usuarios', { method: 'POST', body: d }),
  actualizar: (id, d) => http('gestion', `/usuarios/${id}`, { method: 'PUT', body: d }),
  eliminar: (id) => http('gestion', `/usuarios/${id}`, { method: 'DELETE' })
};
