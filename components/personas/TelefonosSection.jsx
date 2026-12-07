import { useState } from 'react';
import Card from '../Card';
import Btn from '../Btn';
import Field from '../Field';
import Chip from '../Chip';
import { T, Row } from '../Layout';
import { telefonoService } from '../../src/services/telefonoService';

const TIPOS = ['Celular', 'Fijo', 'Trabajo', 'Otro'];

export default function TelefonosSection({ persona, run, recargar }) {
  const [num, setNum] = useState(''), [tipo, setTipo] = useState('Celular');
  const agregar = () => run(async () => { await telefonoService.crear({ numeroTelefono: num, tipoTelefono: tipo, usuarioId: persona.id }); setNum(''); await recargar(); });
  const quitar = (t) => run(async () => { await telefonoService.eliminar(t.id); await recargar(); });
  return (
    <>
      <T b>Teléfonos</T>
      {persona.telefonos.length === 0 && <T>Sin teléfonos.</T>}
      {persona.telefonos.map((t) => (
        <Card key={t.id}><T>{t.tipoTelefono}: {t.numeroTelefono}</T><Row><Btn k="d" title="Quitar" onPress={() => quitar(t)} /></Row></Card>
      ))}
      <Field label="Número (7 a 15 dígitos, admite +)" value={num} onChangeText={setNum} keyboardType="phone-pad" />
      <Row>{TIPOS.map((t) => <Chip key={t} title={t} on={tipo === t} onPress={() => setTipo(t)} />)}</Row>
      <Btn title="Agregar teléfono" onPress={agregar} />
    </>
  );
}
