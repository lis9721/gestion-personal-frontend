import { http } from './http';

export const perfilService = {
  crear: (d) => http('gestion', '/perfiles-sociales', { method: 'POST', body: d }),
  eliminar: (redId, usuarioId) => http('gestion', `/perfiles-sociales/${redId}/${usuarioId}`, { method: 'DELETE' })
};
