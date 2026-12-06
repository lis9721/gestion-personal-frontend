import { http } from './http';

export const telefonoService = {
  crear: (d) => http('gestion', '/telefonos', { method: 'POST', body: d }),
  eliminar: (id) => http('gestion', `/telefonos/${id}`, { method: 'DELETE' })
};
