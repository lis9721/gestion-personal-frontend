import { useState } from 'react';
import { personaService } from '../../services/personaService';
import { Page, H } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Field from '../../../components/Field';
import Btn from '../../../components/Btn';

const desde = (p) => ({
  primerNombre: p?.primerNombre || '', segundoNombre: p?.segundoNombre || '',
  primerApellido: p?.primerApellido || '', segundoApellido: p?.segundoApellido || '',
  fechaNacimiento: p ? String(p.fechaNacimiento).slice(0, 10) : '', ciudadDomicilio: p?.ciudadDomicilio || ''
});

// persona = null → crear; persona con datos → editar
export default function PersonaFormScreen({ persona, error, run, onGuardado, onCancelar }) {
  const [f, setF] = useState(desde(persona));
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const guardar = () => run(async () => {
    if (persona) await personaService.actualizar(persona.id, f); else await personaService.crear(f);
    await onGuardado();
  });
  return (
    <Page>
      <H>{persona ? 'Editar persona' : 'Nueva persona'}</H>
      <Msg err={error} />
      <Field label="Primer nombre" value={f.primerNombre} onChangeText={set('primerNombre')} autoCapitalize="words" />
      <Field label="Segundo nombre (opcional)" value={f.segundoNombre} onChangeText={set('segundoNombre')} autoCapitalize="words" />
      <Field label="Primer apellido" value={f.primerApellido} onChangeText={set('primerApellido')} autoCapitalize="words" />
      <Field label="Segundo apellido (opcional)" value={f.segundoApellido} onChangeText={set('segundoApellido')} autoCapitalize="words" />
      <Field label="Fecha de nacimiento (aaaa-mm-dd)" value={f.fechaNacimiento} onChangeText={set('fechaNacimiento')} placeholder="1995-04-23" />
      <Field label="Ciudad de domicilio" value={f.ciudadDomicilio} onChangeText={set('ciudadDomicilio')} autoCapitalize="words" />
      <Btn title="Guardar persona" onPress={guardar} />
      <Btn k="s" title="Cancelar" onPress={onCancelar} />
    </Page>
  );
}
