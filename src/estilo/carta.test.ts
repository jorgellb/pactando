import assert from 'node:assert/strict';
import test from 'node:test';
import { ALTO_CARTA, ANCHO_CARTA, bolsilloSvg, cartaSvg, envolver } from './carta.ts';
import { paleta, PALETAS } from './paletas.ts';
import { CORTES, CORTES_POR_FORMA } from './pelo.ts';
import { FORMAS_CARA } from './test-cara.ts';
import { SILUETAS } from './test-cuerpo.ts';

const sinRotos = (s: string) => assert.doesNotMatch(s, /NaN|undefined|null|\[object/);

test('envolver reparte el texto en líneas que no pasan del ancho y no pierde palabras', () => {
  const texto = 'Alargar y añadir algún ángulo con líneas verticales o diagonales que estiran.';
  const lineas = envolver(texto, 22);
  for (const l of lineas) assert.ok(l.length <= 22, l);
  assert.equal(lineas.join(' '), texto);
  assert.deepEqual(envolver('', 10), []);
  // Una palabra más larga que el ancho va sola en su línea, entera.
  assert.deepEqual(envolver('supercalifragilístico sí', 8), ['supercalifragilístico', 'sí']);
});

test('la carta completa lleva la paleta, la cara con sus cortes y la silueta', () => {
  const s = cartaSvg({ subtipo: 'otono-calido', forma: 'redonda', silueta: 'A' });
  sinRotos(s);
  assert.match(s, new RegExp(`viewBox="0 0 ${ANCHO_CARTA} ${ALTO_CARTA}"`));
  assert.match(s, /role="img"/);
  const p = paleta('otono-calido');
  for (const c of [...p.colores, ...p.neutros, ...p.evitar]) assert.ok(s.includes(c.hex), c.nombre);
  assert.ok(s.includes('Otoño cálido'));
  assert.ok(s.includes('Redonda'));
  assert.ok(s.includes('Silueta A'));
  for (const c of CORTES_POR_FORMA.redonda.si.slice(0, 3))
    assert.ok(s.includes(CORTES[c].nombre), c);
});

test('lo que falta en la ficha aparece como hueco con el test que lo completa', () => {
  const vacia = cartaSvg({});
  sinRotos(vacia);
  assert.equal(vacia.match(/data-hueco=/g)?.length, 3);
  const media = cartaSvg({ forma: 'ovalada' });
  assert.equal(media.match(/data-hueco=/g)?.length, 2);
  assert.ok(media.includes('Ovalada'));
});

test('todas las combinaciones dan una carta sana', () => {
  for (const p of PALETAS) {
    for (const f of FORMAS_CARA) sinRotos(cartaSvg({ subtipo: p.id, forma: f, silueta: 'X' }));
  }
  for (const si of SILUETAS) sinRotos(cartaSvg({ silueta: si }));
});

test('el texto que entra se escapa', () => {
  const s = cartaSvg({ subtipo: 'verano-suave' }, { titulo: 'Mi <carta> & yo' });
  assert.ok(s.includes('Mi &lt;carta&gt; &amp; yo'));
  assert.ok(!s.includes('<carta>'));
});

test('la carta de bolsillo tiene medida de tarjeta y todos los colores; sin paleta no hay', () => {
  const s = bolsilloSvg('invierno-frio');
  assert.ok(s);
  sinRotos(s ?? '');
  assert.match(s ?? '', /viewBox="0 0 856 540"/);
  const p = paleta('invierno-frio');
  for (const c of [...p.colores, ...p.neutros]) assert.ok(s?.includes(c.hex), c.nombre);
  assert.equal(bolsilloSvg(undefined), null);
});
