import { useState } from 'react';
import Card from '../Card';
import Btn from '../Btn';
import Field from '../Field';
import Chip from '../Chip';
import { T, Row } from '../Layout';
import { perfilService } from '../../src/services/perfilService';

export default function PerfilesSection({ persona, redes, run, recargar }) {
  const [red, setRed] = useState(null), [url, setUrl] = useState('');
  const agregar = () => run(async () => { await perfilService.crear({ redSocialId: red, usuarioId: persona.id, urlPerfil: url }); setUrl(''); await recargar(); });
  const quitar = (x) => run(async () => { await perfilService.eliminar(x.redSocialId, persona.id); await recargar(); });
  return (
    <>
      <T b>Perfiles en redes sociales</T>
      {persona.perfilesSociales.length === 0 && <T>Sin perfiles.</T>}
      {persona.perfilesSociales.map((x) => (
        <Card key={x.redSocialId}><T>{x.nombreRed}: {x.urlPerfil}</T><Row><Btn k="d" title="Quitar" onPress={() => quitar(x)} /></Row></Card>
      ))}
      {redes.length === 0 ? <T>Primero crea una red social en la pestaña «Redes».</T> : <>
        <Row>{redes.map((r) => <Chip key={r.id} title={r.nombre} on={red === r.id} onPress={() => setRed(r.id)} />)}</Row>
        <Field label="URL del perfil (http:// o https://)" value={url} onChangeText={setUrl} autoCapitalize="none" />
        <Btn title="Agregar perfil" off={!red} onPress={agregar} />
      </>}
    </>
  );
}
