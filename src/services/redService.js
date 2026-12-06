import { http } from './http';

export const redService = {
  listar: () => http('gestion', '/redes-sociales'),
  crear: (d) => http('gestion', '/redes-sociales', { method: 'POST', body: d }),
  actualizar: (id, d) => http('gestion', `/redes-sociales/${id}`, { method: 'PUT', body: d }),
  eliminar: (id) => http('gestion', `/redes-sociales/${id}`, { method: 'DELETE' })
};
