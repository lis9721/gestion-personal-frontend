import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { avisarSesionExpirada, baseDe, getToken, http } from './http';

export const reporteService = {
  personasPdf: () => http('reportes', '/reportes/personas', { blob: true }),

  descargarMovil: async () => {
    const nombre = `reporte_personas_${new Date().toISOString().slice(0, 10)}.pdf`;
    const destino = `${FileSystem.cacheDirectory}${nombre}`;
    const res = await FileSystem.downloadAsync(
      `${baseDe('reportes')}/api/reportes/personas`,
      destino,
      { headers: { Authorization: `Bearer ${getToken()}` } }
    );
    if (res.status === 401) {
      avisarSesionExpirada();
      throw new Error('Su sesión expiró. Inicie sesión de nuevo');
    }
    if (res.status !== 200) {
      throw new Error(`No se pudo generar el PDF (código ${res.status})`);
    }
    if (!(await Sharing.isAvailableAsync())) {
      throw new Error('No se puede abrir/compartir el archivo en este dispositivo.');
    }
    await Sharing.shareAsync(res.uri, { mimeType: 'application/pdf', dialogTitle: 'Reporte de personas (PDF)' });
  },
};

export const esWeb = Platform.OS === 'web';
