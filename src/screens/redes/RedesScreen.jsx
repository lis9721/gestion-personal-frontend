import { useEffect, useState } from 'react';
import { redService } from '../../services/redService';
import { useRun } from '../../hooks/useRun';
import { Page, H, T, Row } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Card from '../../../components/Card';
import Field from '../../../components/Field';
import Btn from '../../../components/Btn';

export default function RedesScreen() {
  const [lista, setLista] = useState([]), [id, setId] = useState(null), [conf, setConf] = useState(null);
  const [nombre, setNombre] = useState(''), [url, setUrl] = useState('');
  const [err, run] = useRun();
  const cargar = () => run(async () => setLista(await redService.listar()));
  useEffect(() => { cargar(); }, []);
  const limpiar = () => { setId(null); setNombre(''); setUrl(''); };
  const guardar = () => run(async () => {
    if (id) await redService.actualizar(id, { nombre, url }); else await redService.crear({ nombre, url });
    limpiar(); await cargar();
  });
  const eliminar = (r) => run(async () => { await redService.eliminar(r.id); setConf(null); await cargar(); });

  return (
    <Page>
      <H>Redes sociales</H>
      <Msg err={err} />
      <Field label="Nombre" value={nombre} onChangeText={setNombre} autoCapitalize="words" />
      <Field label="URL (http:// o https://)" value={url} onChangeText={setUrl} autoCapitalize="none" />
      <Btn title={id ? 'Guardar cambios' : 'Agregar red social'} onPress={guardar} />
      {id && <Btn k="s" title="Cancelar edición" onPress={limpiar} />}
      {lista.length === 0 && <T>No hay redes sociales. Agrega la primera con el formulario.</T>}
      {lista.map((r) => (
        <Card key={r.id}>
          <T b>{r.nombre}</T><T>{r.url}</T>
          <Row>
            <Btn k="s" title="Editar" onPress={() => { setId(r.id); setNombre(r.nombre); setUrl(r.url); }} />
            {conf === r.id
              ? <><Btn k="d" title="Confirmar eliminación" onPress={() => eliminar(r)} /><Btn k="s" title="Cancelar" onPress={() => setConf(null)} /></>
              : <Btn k="d" title="Eliminar" onPress={() => setConf(r.id)} />}
          </Row>
        </Card>
      ))}
    </Page>
  );
}
