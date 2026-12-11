import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, Platform, ScrollView, Switch, Text, View } from 'react-native';
import { catalogoService } from '../../services/catalogoService';
import { C } from '../../theme/colors';
import { Page, H, T, Row } from '../../../components/Layout';
import Card from '../../../components/Card';
import Field from '../../../components/Field';
import Btn from '../../../components/Btn';
import Msg from '../../../components/Msg';

const nuevoPais = () => ({ name: '', flag: '' });
const nuevoPlato = () => ({ name: '', category: '', description: '', price: '', image: '', available: true, countryId: '' });

export default function CatalogoScreen() {
  const [paises, setPaises] = useState([]);
  const [platos, setPlatos] = useState([]);
  const [seccion, setSeccion] = useState('paises');
  const [modal, setModal] = useState(null);
  const [paisForm, setPaisForm] = useState(nuevoPais());
  const [platoForm, setPlatoForm] = useState(nuevoPlato());
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [err, setErr] = useState('');

  const cargar = useCallback(async () => {
    setCargando(true);
    setErr('');
    try {
      const [listaPaises, listaPlatos] = await Promise.all([catalogoService.paises(), catalogoService.platos()]);
      setPaises(listaPaises);
      setPlatos(listaPlatos);
    } catch (error) {
      setErr(error.message || 'No se pudo cargar el catálogo');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const abrirPais = (pais = null) => {
    setErr('');
    setPaisForm(pais ? { name: pais.name, flag: pais.flag || '' } : nuevoPais());
    setModal({ tipo: 'pais', id: pais?._id || null });
  };

  const abrirPlato = (plato = null) => {
    setErr('');
    setPlatoForm(plato ? {
      name: plato.name, category: plato.category?.name || '', description: plato.description || '',
      price: String(plato.price), image: plato.image || '', available: plato.available !== false,
      countryId: plato.country?._id || ''
    } : { ...nuevoPlato(), countryId: paises[0]?._id || '' });
    setModal({ tipo: 'plato', id: plato?._id || null });
  };

  const guardar = async () => {
    setGuardando(true);
    setErr('');
    try {
      if (modal?.tipo === 'pais') {
        await (modal.id ? catalogoService.actualizarPais(modal.id, paisForm) : catalogoService.crearPais(paisForm));
      } else {
        const payload = { ...platoForm, price: Number(platoForm.price.replace(',', '.')), countryId: Number(platoForm.countryId) };
        await (modal.id ? catalogoService.actualizarPlato(modal.id, payload) : catalogoService.crearPlato(payload));
      }
      setModal(null);
      await cargar();
    } catch (error) {
      setErr(error.message || 'No se pudo guardar el registro');
    } finally {
      setGuardando(false);
    }
  };

  const confirmarBorrado = (tipo, item) => {
    const esPais = tipo === 'pais';
    const titulo = esPais ? 'Eliminar país' : 'Eliminar plato';
    const mensaje = esPais ? `Se eliminará ${item.name} y también sus platos del catálogo propio.` : `¿Eliminar ${item.name}?`;
    const eliminar = async () => {
      setErr('');
      try {
        await (esPais ? catalogoService.eliminarPais(item._id) : catalogoService.eliminarPlato(item._id));
        await cargar();
      } catch (error) {
        setErr(error.message || 'No se pudo eliminar el registro');
      }
    };
    if (Platform.OS === 'web') {
      if (globalThis.confirm(mensaje)) eliminar();
      return;
    }
    Alert.alert(titulo, mensaje, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: eliminar }
    ]);
  };

  return (
    <Page>
      <H>Mi catálogo</H>
      <T suave>Estos datos se guardan en la base de tu proyecto. El menú de la API del profesor sigue disponible en la pestaña Menú.</T>
      <Row>
        <Btn k={seccion === 'paises' ? 'p' : 's'} title="Países" onPress={() => setSeccion('paises')} />
        <Btn k={seccion === 'platos' ? 'p' : 's'} title="Platos" onPress={() => setSeccion('platos')} />
        {seccion === 'paises' ? <Btn title="+ Agregar país" onPress={() => abrirPais()} /> :
          <Btn title="+ Agregar plato" onPress={() => abrirPlato()} off={!paises.length} />}
      </Row>
      <Msg err={err} />
      {cargando ? (
        <View style={{ padding: 28, alignItems: 'center' }}><ActivityIndicator size="large" color={C.mora} /></View>
      ) : seccion === 'paises' ? (
        paises.length ? paises.map((pais) => (
          <Card key={pais._id}>
            <T b>{pais.flag || '🌍'} {pais.name}</T>
            <Row>
              <Btn k="s" title="Editar" onPress={() => abrirPais(pais)} />
              <Btn k="d" title="Eliminar" onPress={() => confirmarBorrado('pais', pais)} />
            </Row>
          </Card>
        )) : <T suave>Aún no hay países en tu catálogo. Agrega uno para empezar.</T>
      ) : platos.length ? platos.map((plato) => (
        <Card key={plato._id}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <T b>{plato.name}</T>
              <T suave>{plato.country?.flag} {plato.country?.name} · {plato.category?.name}</T>
              {plato.description ? <T>{plato.description}</T> : null}
              <T b>${Number(plato.price).toLocaleString('es-CO')} · {plato.available ? 'Disponible' : 'No disponible'}</T>
            </View>
          </View>
          <Row>
            <Btn k="s" title="Editar" onPress={() => abrirPlato(plato)} />
            <Btn k="d" title="Eliminar" onPress={() => confirmarBorrado('plato', plato)} />
          </Row>
        </Card>
      )) : <T suave>Aún no hay platos. Agrega un plato y asígnalo a uno de tus países.</T>}

      <Modal visible={!!modal} animationType="slide" onRequestClose={() => setModal(null)}>
        <ScrollView style={{ flex: 1, backgroundColor: C.fondo }} contentContainerStyle={{ padding: 20, gap: 14, maxWidth: 700, width: '100%', alignSelf: 'center' }}>
          <H>{modal?.tipo === 'pais' ? (modal.id ? 'Editar país' : 'Nuevo país') : (modal?.id ? 'Editar plato' : 'Nuevo plato')}</H>
          {modal?.tipo === 'pais' ? (
            <>
              <Field label="Nombre del país" placeholder="Ej. Colombia" value={paisForm.name} onChangeText={(name) => setPaisForm((f) => ({ ...f, name }))} />
              <Field label="Bandera (emoji, opcional)" placeholder="🇨🇴" value={paisForm.flag} onChangeText={(flag) => setPaisForm((f) => ({ ...f, flag }))} />
            </>
          ) : (
            <>
              <Field label="Nombre del plato" value={platoForm.name} onChangeText={(name) => setPlatoForm((f) => ({ ...f, name }))} />
              <Text style={{ color: C.mora, fontWeight: '700', fontSize: 13 }}>País</Text>
              <Row>
                {paises.map((pais) => <Btn key={pais._id} k={platoForm.countryId === pais._id ? 'p' : 's'} title={`${pais.flag || ''} ${pais.name}`} onPress={() => setPlatoForm((f) => ({ ...f, countryId: pais._id }))} />)}
              </Row>
              <Field label="Categoría" placeholder="Ej. Desayuno" value={platoForm.category} onChangeText={(category) => setPlatoForm((f) => ({ ...f, category }))} />
              <Field label="Descripción (opcional)" value={platoForm.description} onChangeText={(description) => setPlatoForm((f) => ({ ...f, description }))} multiline />
              <Field label="Precio" value={platoForm.price} onChangeText={(price) => setPlatoForm((f) => ({ ...f, price }))} keyboardType="decimal-pad" />
              <Field label="URL de imagen (opcional)" value={platoForm.image} onChangeText={(image) => setPlatoForm((f) => ({ ...f, image }))} autoCapitalize="none" keyboardType="url" />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <T b>Disponible</T>
                <Switch value={platoForm.available} onValueChange={(available) => setPlatoForm((f) => ({ ...f, available }))} />
              </View>
            </>
          )}
          <Msg err={err} />
          <Btn title={guardando ? 'Guardando…' : 'Guardar'} onPress={guardar} off={guardando} />
          <Btn k="s" title="Cancelar" onPress={() => setModal(null)} />
        </ScrollView>
      </Modal>
    </Page>
  );
}
