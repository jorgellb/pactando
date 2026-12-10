import assert from 'node:assert/strict';
import test from 'node:test';
import { hexValido } from '../color.ts';
import { paleta } from '../paletas.ts';
import { FORMAS_CARA } from '../test-cara.ts';
import { textosEstilo } from '../textos.ts';
import { TONOS_PIEL } from '../tonos-piel.ts';
import { VARIABLES_RETRATO } from './colores.ts';
import {
  aplicarFicha,
  complementos,
  conPaleta,
  describir,
  esCuello,
  esOpcionGafas,
  esOpcionPendientes,
  ESTADO_INICIAL,
  favorecedores,
  OJOS,
  PELOS,
  RECORRIDO,
  variablesDe,
} from './probador.ts';

const indiceTono = (id: string) => TONOS_PIEL.findIndex((t) => t.id === id);

test('el recorrido enseña pieles de toda la escala, las cuatro estaciones y pelo rizado', () => {
  const tonos = RECORRIDO.map((e) => indiceTono(e.tono));
  assert.ok(tonos.every((i) => i >= 0));
  assert.ok(Math.min(...tonos) <= 2 && Math.max(...tonos) >= 9, String(tonos));
  const estaciones = new Set(RECORRIDO.map((e) => paleta(e.paleta).estacion));
  assert.equal(estaciones.size, 4);
  assert.ok(RECORRIDO.some((e) => e.corte === 'afro-redondo' || e.corte === 'rizos-definidos'));
});

test('cada tela del recorrido es un color de su paleta', () => {
  for (const e of RECORRIDO) {
    const p = paleta(e.paleta);
    assert.ok(
      [...p.colores, ...p.neutros].some((c) => c.hex === e.tela),
      `${e.paleta} ${e.tela}`,
    );
  }
});

test('hay ojos y pelos de todo tipo, también negro y canas', () => {
  assert.ok(OJOS.length >= 5 && PELOS.length >= 10);
  const nombres = PELOS.map((p) => p.nombre.toLowerCase()).join(' ');
  assert.match(nombres, /negro/);
  assert.match(nombres, /can/);
  for (const c of [...OJOS, ...PELOS]) assert.ok(hexValido(c.hex), c.nombre);
});

test('las variables cubren el retrato y la tela de comparación', () => {
  const { a, b } = variablesDe(ESTADO_INICIAL);
  for (const k of VARIABLES_RETRATO) assert.ok(hexValido(a[k]), k);
  assert.equal(b['--tela'], ESTADO_INICIAL.telaB);
  assert.equal(a['--tela'], ESTADO_INICIAL.tela);
});

test('elegir paleta viste la tela con su primer color y compara con uno de «mejor lejos»', () => {
  const e = conPaleta(ESTADO_INICIAL, 'invierno-brillante');
  const p = paleta('invierno-brillante');
  assert.equal(e.tela, p.colores[0]?.hex);
  assert.equal(e.telaB, p.evitar[0]?.hex);
  assert.equal(e.metal, p.metales[0]);
});

test('la ficha guardada fija paleta y forma de cara', () => {
  const e = aplicarFicha(ESTADO_INICIAL, { subtipo: 'verano-suave', forma: 'corazon' });
  assert.equal(e.paleta, 'verano-suave');
  assert.equal(e.forma, 'corazon');
  assert.deepEqual(aplicarFicha(ESTADO_INICIAL, {}), ESTADO_INICIAL);
});

test('la descripción nombra piel, subtono y tela', () => {
  const t = describir(ESTADO_INICIAL);
  const tono = TONOS_PIEL.find((x) => x.id === ESTADO_INICIAL.tono);
  assert.ok(tono && t.includes(tono.nombre), t);
  assert.match(t, /subtono/);
  assert.ok(t.includes(paleta(ESTADO_INICIAL.paleta).nombre), t);
});

test('el retrato empieza con la tela drapeada, pendientes de lágrima y sin gafas', () => {
  for (const e of [ESTADO_INICIAL, ...RECORRIDO]) {
    assert.equal(e.cuello, 'drapeado');
    assert.equal(e.pendientes, 'lagrima');
    assert.equal(e.gafas, 'ninguna');
  }
});

test('«los que favorecen» viste el escote, los pendientes y las gafas que la guía da a esa cara', () => {
  const te = textosEstilo('es');
  for (const forma of FORMAS_CARA) {
    const e = favorecedores({ ...ESTADO_INICIAL, forma, gafas: 'ninguna' });
    const d = te.recomendacionesCara[forma].dibujo;
    assert.equal(e.cuello, d.escote, forma);
    assert.equal(e.pendientes, d.pendientes, forma);
    assert.equal(e.gafas, d.gafas, forma);
    assert.equal(e.forma, forma);
    assert.equal(e.tela, ESTADO_INICIAL.tela);
  }
});

test('cambiar de paleta conserva los complementos', () => {
  const e = conPaleta(
    { ...ESTADO_INICIAL, cuello: 'alto', pendientes: 'aro', gafas: 'aviador' },
    'invierno-frio',
  );
  assert.deepEqual([e.cuello, e.pendientes, e.gafas], ['alto', 'aro', 'aviador']);
});

test('los valores de los complementos se validan', () => {
  assert.ok(esCuello('pico') && esCuello('alto'));
  assert.ok(!esCuello('tortuga') && !esCuello(undefined));
  assert.ok(esOpcionPendientes('ninguno') && esOpcionPendientes('aro'));
  assert.ok(!esOpcionPendientes('pulsera'));
  assert.ok(esOpcionGafas('ninguna') && esOpcionGafas('ojo-de-gato'));
  assert.ok(!esOpcionGafas('monoculo'));
});

test('complementos traduce el estado a las opciones del retrato', () => {
  assert.deepEqual(
    complementos({ ...ESTADO_INICIAL, cuello: 'pico', pendientes: 'ninguno', gafas: 'ninguna' }),
    {
      cuello: 'pico',
      pendientes: null,
      gafas: null,
    },
  );
  assert.deepEqual(
    complementos({ ...ESTADO_INICIAL, cuello: 'alto', pendientes: 'aro', gafas: 'aviador' }),
    {
      cuello: 'alto',
      pendientes: 'aro',
      gafas: 'aviador',
    },
  );
});
