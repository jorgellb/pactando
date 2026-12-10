import assert from 'node:assert/strict';
import test from 'node:test';
import { aOklab } from '../color.ts';
import {
  COLORES_INTENSIDAD,
  PARES_TEMPERATURA,
  suavizar,
  svgClaridad,
  svgContraste,
  svgIntensidad,
  svgMetales,
  svgRueda,
  svgSubtonos,
} from './graficos-color.ts';

const croma = (h: string) => {
  const [, a, b] = aOklab(h);
  return Math.hypot(a, b);
};

test('cada gráfico es un SVG accesible sin valores rotos', () => {
  for (const g of [svgSubtonos, svgClaridad, svgIntensidad, svgContraste, svgMetales, svgRueda]) {
    const s = g();
    assert.match(s, /^<svg[^>]*role="img"[^>]*aria-label="[^"]{20,}"/, g.name);
    assert.doesNotMatch(s, /NaN|undefined|Infinity/, g.name);
  }
});

test('suavizar conserva la claridad y rebaja la saturación', () => {
  for (const h of COLORES_INTENSIDAD) {
    const suave = suavizar(h, 0.35);
    assert.ok(Math.abs(aOklab(suave)[0] - aOklab(h)[0]) < 0.02);
    assert.ok(croma(suave) < croma(h) * 0.5);
  }
});

test('en cada par, el color cálido es más amarillo que el frío', () => {
  for (const p of PARES_TEMPERATURA) {
    assert.ok(aOklab(p.calido.hex)[2] > aOklab(p.frio.hex)[2], p.color);
  }
});

test('la rueda tiene 24 sectores', () => {
  assert.equal(svgRueda().match(/<path d="M[^"]*A[^"]*Z" fill="#/g)?.length, 24);
});
