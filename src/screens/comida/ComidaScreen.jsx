import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, Text, View } from 'react-native';
import { comidaService } from '../../services/comidaService';
import { useRun } from '../../hooks/useRun';
import { C } from '../../theme/colors';
import { Page, H, T, Row } from '../../../components/Layout';
import Msg from '../../../components/Msg';
import Card from '../../../components/Card';
import Field from '../../../components/Field';
import Btn from '../../../components/Btn';

const precio = (n) => `$ ${Number(n).toLocaleString('es-CO')}`;
const sinFiltro = { _id: null, name: 'Todos los platos' };

const PriceBadge = ({ amount }) => (
  <View style={{ backgroundColor: C.rosa, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, alignSelf: 'flex-start' }}>
    <Text style={{ color: C.mora, fontWeight: '800', fontSize: 13 }}>{precio(amount)}</Text>
  </View>
);

// Flujo: países -> categorías del país -> platos -> detalle del plato
export default function ComidaScreen() {
  const [pais, setPais] = useState(null), [cat, setCat] = useState(null), [plato, setPlato] = useState(null);
  const [lista, setLista] = useState(null); // null = cargando
  const [texto, setTexto] = useState(''), [buscar, setBuscar] = useState('');
  const [err, run] = useRun();

  useEffect(() => {
    let vigente = true; // evita que una respuesta vieja pise a una más reciente
    (async () => {
      const r = await run(() => (!pais ? comidaService.paises()
        : !cat ? comidaService.categoriasDePais(pais._id)
        : comidaService.platos({ pais: pais._id, categoria: cat._id, buscar })));
      if (vigente) setLista(r || []);
    })();
    return () => { vigente = false; };
  }, [pais, cat, buscar]);

  const limpiarBusqueda = () => { setTexto(''); setBuscar(''); };
  const elegirPais = (p) => { setLista(null); setPais(p); };
  const elegirCat = (c) => { setLista(null); limpiarBusqueda(); setCat(c); };
  const verPlato = (p) => run(async () => setPlato(await comidaService.plato(p._id)));
  const volver = () => {
    if (plato) return setPlato(null);
    setLista(null);
    if (cat) { limpiarBusqueda(); return setCat(null); }
    setPais(null);
  };

  const titulo = plato ? plato.name : cat ? `${pais.name} · ${cat.name}` : pais ? `${pais.flag || ''} ${pais.name}`.trim() : 'Menú por países';

  return (
    <Page>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <View style={{ flex: 1 }}>
          <H>{titulo}</H>
        </View>
        {pais && <Btn k="s" title="← Volver" onPress={volver} />}
      </View>
      <Msg err={err} />

      {plato ? (
        <Card style={{ gap: 12 }}>
          {plato.image ? (
            <Image source={{ uri: plato.image }} style={{ width: '100%', height: 230, borderRadius: 12, backgroundColor: C.fondo }} resizeMode="cover" />
          ) : null}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <PriceBadge amount={plato.price} />
            <Text style={{ color: C.sutil, fontWeight: '600', fontSize: 13 }}>
              {plato.country?.flag} {plato.country?.name} · {plato.category?.name}
            </Text>
          </View>
          {plato.description ? <T>{plato.description}</T> : null}
          {plato.available === false && (
            <View style={{ backgroundColor: C.errorFondo, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, alignSelf: 'flex-start' }}>
              <Text style={{ color: C.cereza, fontWeight: '700', fontSize: 13 }}>No disponible por ahora</Text>
            </View>
          )}
        </Card>
      ) : lista === null ? (
        <View style={{ paddingVertical: 32, alignItems: 'center', gap: 10 }}>
          <ActivityIndicator size="large" color={C.mora} />
          <T suave>Cargando…</T>
        </View>
      ) : !pais ? (
        <>
          {lista.length === 0 && !err && <T suave>Todavía no hay países registrados.</T>}
          {lista.map((p) => (
            <Pressable key={p._id} accessibilityRole="button" onPress={() => elegirPais(p)} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
              <Card>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Text style={{ fontSize: 28 }}>{p.flag || '🌍'}</Text>
                    <View>
                      <T b>{p.name}</T>
                      <T suave>Explorar categorías y platos</T>
                    </View>
                  </View>
                  <Text style={{ fontSize: 20, color: C.mora, fontWeight: '700' }}>›</Text>
                </View>
              </Card>
            </Pressable>
          ))}
        </>
      ) : !cat ? (
        <>
          <Btn title="Ver todos los platos del país" onPress={() => elegirCat(sinFiltro)} />
          {lista.length === 0 && !err && <T suave>Este país aún no tiene platos.</T>}
          {lista.map((c) => (
            <Pressable key={c._id} accessibilityRole="button" onPress={() => elegirCat(c)} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
              <Card>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <View style={{ flex: 1, gap: 2 }}>
                    <T b>{c.name}</T>
                    {c.description ? <T suave>{c.description}</T> : null}
                  </View>
                  <Text style={{ fontSize: 20, color: C.mora, fontWeight: '700' }}>›</Text>
                </View>
              </Card>
            </Pressable>
          ))}
        </>
      ) : (
        <>
          <Card style={{ gap: 10 }}>
            <Field
              label="Buscar plato"
              placeholder="Ej. pizza, bandeja, tacos..."
              value={texto}
              onChangeText={setTexto}
              onSubmitEditing={() => { setLista(null); setBuscar(texto); }}
              returnKeyType="search"
            />
            <Row>
              <Btn k="s" title="Buscar" onPress={() => { setLista(null); setBuscar(texto); }} />
              {buscar ? <Btn k="s" title="Quitar búsqueda" onPress={() => { setLista(null); limpiarBusqueda(); }} /> : null}
            </Row>
          </Card>
          {lista.length === 0 && !err && <T suave>No se encontraron platos con ese filtro.</T>}
          {lista.map((p) => (
            <Pressable key={p._id} accessibilityRole="button" onPress={() => verPlato(p)} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
              <Card>
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                  {p.image ? (
                    <Image source={{ uri: p.image }} style={{ width: 76, height: 76, borderRadius: 10, backgroundColor: C.fondo }} resizeMode="cover" />
                  ) : null}
                  <View style={{ flex: 1, gap: 4 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <View style={{ flex: 1 }}><T b>{p.name}</T></View>
                      <PriceBadge amount={p.price} />
                    </View>
                    {p.description ? <T suave>{p.description}</T> : null}
                    {p.available === false && (
                      <Text style={{ color: C.cereza, fontWeight: '700', fontSize: 12 }}>No disponible por ahora</Text>
                    )}
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
        </>
      )}
    </Page>
  );
}
