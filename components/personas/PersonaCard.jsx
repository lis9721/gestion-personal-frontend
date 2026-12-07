import Card from '../Card';
import Btn from '../Btn';
import { T, Row } from '../Layout';

export default function PersonaCard({ p, confirmando, onDetalle, onEditar, onPedirEliminar, onEliminar, onCancelar }) {
  return (
    <Card>
      <T b>{p.nombreCompleto}</T>
      <T>{p.edad} años · {p.ciudadDomicilio}</T>
      <T>Teléfonos: {p.telefonos.length} · Redes: {p.perfilesSociales.length}</T>
      <Row>
        <Btn k="s" title="Ver detalle" onPress={onDetalle} />
        <Btn k="s" title="Editar" onPress={onEditar} />
        {confirmando
          ? <><Btn k="d" title="Confirmar eliminación" onPress={onEliminar} /><Btn k="s" title="Cancelar" onPress={onCancelar} /></>
          : <Btn k="d" title="Eliminar" onPress={onPedirEliminar} />}
      </Row>
    </Card>
  );
}
