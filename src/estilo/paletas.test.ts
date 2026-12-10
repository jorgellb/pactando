import assert from 'node:assert/strict';
import test from 'node:test';
import { aOklab, hexValido, luminancia } from './color.ts';
import {
  colorDe,
  DEGRADADO_METAL,
  PALETAS,
  SUBTIPOS,
  esSubtipo,
  paleta,
  type Paleta,
} from './paletas.ts';

const esperado = (id: string) =>
  /-(clara|claro|profundo)$/.test(id)
    ? 'valor'
    : /-(calida|calido|frio)$/.test(id)
      ? 'temperatura'
      : 'intensidad';

const amarillo = (h: string) => aOklab(h)[2];

const media = (p: Paleta, f: (hex: string) => number) =>
  p.colores.reduce((s, c) => s + f(c.hex), 0) / p.colores.length;

const m = (ps: Paleta[]) => ps.reduce((s, p) => s + media(p, amarillo), 0) / ps.length;

test('hay 12 paletas en el orden de SUBTIPOS, tres por estación', () => {
  assert.equal(PALETAS.length, 12);
  assert.deepEqual(
    PALETAS.map((p) => p.id),
    [...SUBTIPOS],
  );
  for (const e of ['primavera', 'verano', 'otono', 'invierno']) {
    assert.equal(PALETAS.filter((p) => p.estacion === e).length, 3, e);
  }
});

test('cada paleta está completa y con hex válidos', () => {
  for (const p of PALETAS) {
    assert.ok(p.colores.length >= 12, `${p.id} colores`);
    assert.equal(p.neutros.length, 4, `${p.id} neutros`);
    assert.ok(p.evitar.length >= 3, `${p.id} evitar`);
    assert.ok(p.metales.length >= 1, `${p.id} metales`);
    for (const c of [...p.colores, ...p.neutros, ...p.evitar]) {
      assert.ok(hexValido(c.hex), `${p.id} ${c.nombre} ${c.hex}`);
      assert.ok(c.nombre.length > 2, `${p.id} nombre`);
    }
    const nombres = [...p.colores, ...p.neutros].map((c) => c.nombre);
    assert.equal(new Set(nombres).size, nombres.length, `${p.id} nombres repetidos`);
  }
});

test('el rasgo de cada subtipo sale de su nombre', () => {
  for (const p of PALETAS) assert.equal(p.rasgo, esperado(p.id), p.id);
});

test('las paletas cálidas tiran más a amarillo que las frías', () => {
  const calidas = PALETAS.filter((p) => p.estacion === 'primavera' || p.estacion === 'otono');
  const frias = PALETAS.filter((p) => p.estacion === 'verano' || p.estacion === 'invierno');
  assert.ok(m(calidas) > m(frias), `${m(calidas)} > ${m(frias)}`);
  for (const p of calidas)
    for (const q of frias) {
      assert.ok(media(p, amarillo) > media(q, amarillo), `${p.id} vs ${q.id}`);
    }
});

test('verano claro es más luminoso que invierno profundo', () => {
  assert.ok(
    media(paleta('verano-claro'), luminancia) > media(paleta('invierno-profundo'), luminancia),
  );
  assert.ok(
    media(paleta('primavera-clara'), luminancia) > media(paleta('otono-profundo'), luminancia),
  );
});

test('esSubtipo reconoce solo los doce ids', () => {
  assert.equal(esSubtipo('otono-calido'), true);
  assert.equal(esSubtipo('otoño-cálido'), false);
  assert.equal(esSubtipo(3), false);
});

test('colorDe encuentra un color por nombre dentro de su paleta y falla si no existe', () => {
  assert.equal(colorDe('otono-calido', 'Mostaza').hex, '#c9921e');
  assert.throws(() => colorDe('otono-calido', 'Fucsia'));
});

test('cada metal tiene un degradado de dos tonos', () => {
  for (const [metal, [a, b]] of Object.entries(DEGRADADO_METAL)) {
    assert.ok(hexValido(a) && hexValido(b), metal);
    assert.ok(luminancia(b) > luminancia(a), `${metal}: el brillo va de oscuro a claro`);
  }
});
