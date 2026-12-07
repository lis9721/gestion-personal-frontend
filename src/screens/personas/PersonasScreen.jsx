import { useEffect, useState } from 'react';
import { personaService } from '../../services/personaService';
import { redService } from '../../services/redService';
import { useRun } from '../../hooks/useRun';
import { Page, H, T } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Btn from '../../../components/Btn';
import PersonaCard from '../../../components/personas/PersonaCard';
import PersonaFormScreen from './PersonaFormScreen';
import PersonaDetalleScreen from './PersonaDetalleScreen';

// Contenedor: carga los datos y decide qué vista mostrar (lista, formulario o detalle)
export default function PersonasScreen() {
  const [lista, setLista] = useState([]), [redes, setRedes] = useState([]);
  const [vista, setVista] = useState('lista'), [selId, setSelId] = useState(null), [conf, setConf] = useState(null);
  const [err, run] = useRun();
  const sel = lista.find((p) => p.id === selId) || null;

  const cargar = () => run(async () => {
    const [l, r] = await Promise.all([personaService.detalle(), redService.listar()]);
    setLista(l); setRedes(r);
  });
  useEffect(() => { cargar(); }, []);
  const abrir = (v, p) => { setSelId(p ? p.id : null); setVista(v); };
  const eliminar = (p) => run(async () => { await personaService.eliminar(p.id); setConf(null); await cargar(); });

  if (vista === 'form') return <PersonaFormScreen persona={sel} error={err} run={run} onGuardado={async () => { await cargar(); setVista('lista'); }} onCancelar={() => setVista('lista')} />;
  if (vista === 'detalle' && sel) return <PersonaDetalleScreen persona={sel} redes={redes} error={err} run={run} recargar={cargar} volver={() => setVista('lista')} />;

  return (
    <Page>
      <H>Personas</H>
      <Msg err={err} />
      <Btn title="Nueva persona" onPress={() => abrir('form', null)} />
      {lista.length === 0 && <T>No hay personas registradas. Crea la primera con «Nueva persona».</T>}
      {lista.map((p) => (
        <PersonaCard key={p.id} p={p} confirmando={conf === p.id}
          onDetalle={() => abrir('detalle', p)} onEditar={() => abrir('form', p)}
          onPedirEliminar={() => setConf(p.id)} onEliminar={() => eliminar(p)} onCancelar={() => setConf(null)} />
      ))}
    </Page>
  );
}
