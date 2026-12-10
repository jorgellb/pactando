import assert from 'node:assert/strict';
import test from 'node:test';
import { paleta, SUBTIPOS } from './paletas.ts';
import {
  evaluarColor,
  MINIMO_RESPUESTAS,
  puedeEvaluar,
  PREGUNTAS_COLOR,
  VECINO_NEUTRO,
  type PreguntaColorId,
  type RespuestasColor,
} from './test-color.ts';

const ORDEN: PreguntaColorId[] = [
  'venas',
  'metal',
  'blanco',
  'sol',
  'pelo',
  'piel',
  'contraste',
  'ojos',
];
const respuestas = (...ids: string[]): RespuestasColor =>
  Object.fromEntries(ORDEN.map((p, i) => [p, ids[i]]));

test('hay 8 preguntas en el orden de la tabla y el mínimo es 5', () => {
  assert.deepEqual(
    PREGUNTAS_COLOR.map((p) => p.id),
    ORDEN,
  );
  assert.equal(MINIMO_RESPUESTAS, 5);
});

test('cálida, clara y viva → primavera cálida, alternativa primavera brillante', () => {
  const r = evaluarColor(
    respuestas('verdes', 'oro', 'crudo', 'dorado', 'muy-claro', 'clara', 'alto', 'nitidos'),
  );
  assert.deepEqual(r.ejes, { temperatura: 1, valor: 0.75, intensidad: 1 });
  assert.equal(r.principal, 'primavera-calida');
  assert.equal(r.alternativa, 'primavera-brillante');
});

test('cálida con claridad e intensidad medias → otoño cálido sin alternativa', () => {
  const r = evaluarColor(
    respuestas('verdes', 'oro', 'crudo', 'dorado', 'medio', 'media', 'medio', 'intermedios'),
  );
  assert.equal(r.principal, 'otono-calido');
  assert.equal(r.alternativa, undefined);
});

// Empate claro/suave: desempata la intensidad, que es la que separa las estaciones.
test('fría, muy clara y suave → verano frío, alternativa verano suave', () => {
  const r = evaluarColor(
    respuestas('azules', 'plata', 'puro', 'rosado', 'muy-claro', 'muy-clara', 'bajo', 'suaves'),
  );
  assert.equal(r.principal, 'verano-frio');
  assert.equal(r.alternativa, 'verano-suave');
});

test('fría, muy oscura y nítida → invierno brillante, alternativa invierno profundo', () => {
  const r = evaluarColor(
    respuestas(
      'azules',
      'plata',
      'puro',
      'oscurece',
      'muy-oscuro',
      'muy-oscura',
      'alto',
      'nitidos',
    ),
  );
  assert.deepEqual(r.ejes, { temperatura: -0.75, valor: -1, intensidad: 1 });
  assert.equal(r.principal, 'invierno-brillante');
  assert.equal(r.alternativa, 'invierno-profundo');
});

test('temperatura neutra cuenta como cálida y propone su vecina fría', () => {
  const r = evaluarColor(
    respuestas('mezcla', 'ambos', 'igual', 'oscurece', 'oscuro', 'oscura', 'bajo', 'suaves'),
  );
  assert.deepEqual(r.ejes, { temperatura: 0, valor: -0.5, intensidad: -1 });
  assert.equal(r.principal, 'otono-suave');
  assert.equal(r.alternativa, 'verano-suave');
  assert.equal(VECINO_NEUTRO['otono-suave'], 'verano-suave');
  assert.equal(VECINO_NEUTRO['verano-suave'], 'otono-suave');
});

test('con respuestas parciales da un resultado estable (los ejes sin respuesta valen 0)', () => {
  const parcial: RespuestasColor = { venas: 'azules', metal: 'plata', blanco: 'puro' };
  const a = evaluarColor(parcial);
  assert.equal(a.ejes.valor, 0);
  assert.equal(a.ejes.intensidad, 0);
  assert.deepEqual(evaluarColor(parcial), a);
});

test('ignora respuestas desconocidas en lugar de romperse', () => {
  const r = evaluarColor({ venas: 'moradas', metal: 'plata' } as RespuestasColor);
  assert.equal(r.ejes.temperatura, -1);
});

test('los motivos explican el eje que decidió, el más fuerte primero', () => {
  const r = evaluarColor(
    respuestas('verdes', 'oro', 'crudo', 'dorado', 'medio', 'media', 'medio', 'intermedios'),
  );
  assert.ok(r.motivos.length > 0);
  assert.match(r.motivos[0] ?? '', /temperatura/i);
  for (const m of r.motivos) assert.match(m, /temperatura|claridad|intensidad/i);
});

test('las 12 paletas se pueden alcanzar', () => {
  const alcanzadas = new Set<string>();
  const recorrer = (i: number, r: RespuestasColor) => {
    if (i === PREGUNTAS_COLOR.length) {
      alcanzadas.add(evaluarColor(r).principal);
      return;
    }
    const p = PREGUNTAS_COLOR[i];
    if (!p) return;
    for (const o of p.opciones) recorrer(i + 1, { ...r, [p.id]: o.id });
  };
  recorrer(0, {});
  assert.deepEqual([...alcanzadas].toSorted(), [...SUBTIPOS].toSorted());
});

test('con piel y pelo muy oscuros se alcanzan las cuatro estaciones y las dos paletas brillantes', () => {
  const alcanzadas = new Set<string>();
  const libres = PREGUNTAS_COLOR.filter((p) => p.id !== 'piel' && p.id !== 'pelo');
  const recorrer = (i: number, r: RespuestasColor) => {
    const p = libres[i];
    if (!p) {
      alcanzadas.add(evaluarColor(r).principal);
      return;
    }
    for (const o of p.opciones) recorrer(i + 1, { ...r, [p.id]: o.id });
  };
  recorrer(0, { piel: 'muy-oscura', pelo: 'muy-oscuro' });
  const estaciones = new Set([...alcanzadas].map((id) => paleta(id as never).estacion));
  assert.deepEqual([...estaciones].toSorted(), ['invierno', 'otono', 'primavera', 'verano']);
  assert.ok(alcanzadas.has('primavera-brillante'));
  assert.ok(alcanzadas.has('invierno-brillante'));
});

test('cálida, piel muy oscura y rasgos nítidos → primavera brillante', () => {
  const r = evaluarColor(
    respuestas('verdes', 'oro', 'crudo', 'oscurece', 'muy-oscuro', 'muy-oscura', 'alto', 'nitidos'),
  );
  assert.equal(r.principal, 'primavera-brillante');
});

test('sin respuestas de un eje no se puede evaluar ni se inventa su motivo', () => {
  const r: RespuestasColor = {
    venas: 'verdes',
    metal: 'oro',
    blanco: 'crudo',
    sol: 'dorado',
    contraste: 'alto',
  };
  assert.equal(Object.keys(r).length, MINIMO_RESPUESTAS);
  assert.equal(puedeEvaluar(r), false);
  for (const m of evaluarColor(r).motivos) assert.doesNotMatch(m, /claridad/i);
  assert.equal(puedeEvaluar({ ...r, piel: 'media' }), true);
  assert.equal(puedeEvaluar({ venas: 'verdes', piel: 'media', contraste: 'alto' }), false);
});
