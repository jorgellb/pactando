import assert from 'node:assert/strict';
import test from 'node:test';
import { FORMAS_CARA } from '../test-cara.ts';
import {
  ESCOTES,
  escoteSvg,
  gafasSvg,
  pendienteSvg,
  TIPOS_ESCOTE,
  TIPOS_GAFAS,
  TIPOS_PENDIENTE,
} from './prendas.ts';

test('cada escote es un trazado relleno con la tela', () => {
  assert.deepEqual(Object.keys(ESCOTES).toSorted(), [...TIPOS_ESCOTE].toSorted());
  for (const t of TIPOS_ESCOTE) {
    const s = escoteSvg(t);
    assert.match(s, /^<path d="M[^"]+Z"/, t);
    assert.match(s, /var\(--tela/, t);
  }
});

test('pendientes: dos, uno por oreja, en todas las formas de cara', () => {
  for (const f of FORMAS_CARA) {
    for (const t of TIPOS_PENDIENTE) {
      const s = pendienteSvg(t, f);
      assert.equal(s.match(/class="pendiente"/g)?.length, 2, `${t} ${f}`);
      assert.doesNotMatch(s, /NaN|undefined/, `${t} ${f}`);
    }
  }
});

test('gafas: dos cristales y un puente, dentro de la cara', () => {
  for (const f of FORMAS_CARA) {
    for (const t of TIPOS_GAFAS) {
      const s = gafasSvg(t, f);
      assert.equal(s.match(/class="cristal"/g)?.length, 2, `${t} ${f}`);
      assert.match(s, /class="puente"/, `${t} ${f}`);
      assert.doesNotMatch(s, /NaN|undefined/, `${t} ${f}`);
    }
  }
});

/** La y más baja de los círculos del dibujo (la pieza que cuelga más). */
const fondo = (s: string) =>
  Math.max(...[...s.matchAll(/cy="([\d.]+)"/g)].map((m) => Number(m[1])));

test('los pendientes cuelgan más abajo cuanto más largos son', () => {
  assert.ok(fondo(pendienteSvg('largo', 'ovalada')) > fondo(pendienteSvg('boton', 'ovalada')));
});

test('figurín de conjunto: tres zonas 60/30/10 pintadas con --c1, --c2 y --c3', async () => {
  const { figurinSvg } = await import('./prendas.ts');
  const s = figurinSvg({ titulo: 'Conjunto', id: 'f' });
  for (const [n, p] of [
    [1, 60],
    [2, 30],
    [3, 10],
  ] as const) {
    assert.match(s, new RegExp(`data-proporcion="${p}"[^>]*var\\(--c${n}\\)`));
  }
  assert.match(s, /role="img"/);
  assert.doesNotMatch(s, /NaN|undefined/);
});
