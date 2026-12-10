import assert from 'node:assert/strict';
import test from 'node:test';
import { FORMAS_CARA } from '../test-cara.ts';
import { caraSvg, contornoCara } from './cara.ts';

const numeros = (d: string) => (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
const caja = (d: string) => {
  const n = numeros(d);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  return { ancho: Math.max(...xs) - Math.min(...xs), alto: Math.max(...ys) - Math.min(...ys) };
};

test('cada contorno es M + 24 curvas C + Z, para poder transformarse entre formas', () => {
  for (const f of FORMAS_CARA) {
    const d = contornoCara(f);
    assert.match(d, /^M/, f);
    assert.match(d, /Z$/, f);
    assert.equal(d.match(/C/g)?.length, 24, f);
    assert.equal(d.match(/[A-Za-z]/g)?.join(''), `M${'C'.repeat(24)}Z`, f);
    assert.doesNotMatch(d, /NaN|Infinity/, f);
  }
});

test('las siete formas son distintas', () => {
  const contornos = new Set(FORMAS_CARA.map(contornoCara));
  assert.equal(contornos.size, 7);
});

test('caben en la caja de 100 × 130', () => {
  for (const f of FORMAS_CARA) {
    for (const [i, v] of numeros(contornoCara(f)).entries()) {
      assert.ok(v >= 0 && v <= (i % 2 === 0 ? 100 : 130), `${f}: ${v}`);
    }
  }
});

test('la alargada es alargada y la redonda, redonda', () => {
  const alargada = caja(contornoCara('alargada'));
  const redonda = caja(contornoCara('redonda'));
  assert.ok(alargada.alto / alargada.ancho >= 1.5, `alargada ${alargada.alto / alargada.ancho}`);
  assert.ok(redonda.alto / redonda.ancho < 1.25, `redonda ${redonda.alto / redonda.ancho}`);
});

test('caraSvg pinta piel y tela con variables CSS y lleva título accesible', () => {
  const svg = caraSvg({ forma: 'ovalada', titulo: 'Cara <ovalada> & tela' });
  assert.match(svg, /^<svg[^>]*role="img"/);
  assert.match(svg, /<title>Cara &lt;ovalada&gt; &amp; tela<\/title>/);
  assert.match(svg, /var\(--piel/);
  assert.match(svg, /var\(--tela/);
  assert.doesNotMatch(svg, /NaN|undefined/);
});

test('caraSvg cambia el escote y puede llevar el gorro de las pruebas de color', () => {
  const pico = caraSvg({ forma: 'ovalada', escote: 'pico', titulo: 't' });
  const redondo = caraSvg({ forma: 'ovalada', escote: 'redondo', titulo: 't' });
  assert.notEqual(pico, redondo);
  assert.match(caraSvg({ forma: 'redonda', gorro: true, titulo: 't' }), /class="gorro"/);
  assert.doesNotMatch(caraSvg({ forma: 'redonda', titulo: 't' }), /class="gorro"/);
});
