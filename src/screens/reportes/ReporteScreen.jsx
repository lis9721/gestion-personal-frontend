import { useState } from 'react';
import { Platform } from 'react-native';
import { reporteService } from '../../services/reporteService';
import { useRun } from '../../hooks/useRun';
import { Page, H, T } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Btn from '../../../components/Btn';

export default function ReporteScreen() {
  const [err, run] = useRun();
  const [ok, setOk] = useState('');
  const descargar = () => run(async () => {
    setOk('');
    if (Platform.OS === 'web') {
      const blob = await reporteService.personasPdf();
      const u = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = u; a.download = `reporte_personas_${new Date().toISOString().slice(0, 10)}.pdf`; a.click();
      URL.revokeObjectURL(u);
      setOk('Reporte descargado.');
      return;
    }
    await reporteService.descargarMovil();
    setOk('Reporte generado.');
  });
  return (
    <Page>
      <H>Reporte de personas</H>
      <T>Genera un PDF con todas las personas activas, sus teléfonos y perfiles.</T>
      <Msg err={err} ok={ok} />
      <Btn title="Descargar PDF" onPress={descargar} />
    </Page>
  );
}
