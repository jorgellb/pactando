import assert from 'node:assert/strict';
import test from 'node:test';
import { contornoCara } from '../figurin/cabeza.ts';
import { CORTE_IDS } from '../pelo.ts';
import { FORMAS_CARA } from '../test-cara.ts';
import { retratoSvg } from './retrato.ts';

test('cada forma de cara con cada corte da un retrato sin valores rotos', () => {
  for (const forma of FORMAS_CARA) {
    for (const corte of CORTE_IDS) {
      const s = retratoSvg({ forma, corte, id: 'r', titulo: 'Retrato' });
      assert.doesNotMatch(s, /NaN|undefined|Infinity/, `${forma} ${corte}`);
      assert.equal(s.match(/<svg/g)?.length, 1);
      assert.match(s, /^<svg[^>]+viewBox="[-\d. ]+"/);
    }
  }
});

test('los identificadores llevan el prefijo y toda referencia existe', () => {
  const s = retratoSvg({ forma: 'corazon', corte: 'capas-largas', id: 'uno', titulo: 'x' });
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1] ?? '');
  assert.ok(ids.length > 5);
  assert.equal(new Set(ids).size, ids.length, 'ids repetidos');
  for (const i of ids) assert.ok(i.startsWith('uno-'), i);
  for (const [, ref] of s.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref ?? ''), ref);
});

test('el contorno de la cara es el mismo que el del resto de la guía', () => {
  for (const forma of FORMAS_CARA) {
    const s = retratoSvg({ forma, corte: 'mono-alto', id: 'r', titulo: 'x' });
    assert.ok(s.includes(`d="${contornoCara(forma)}"`), forma);
  }
});

test('es accesible: título propio y el color sale de las variables', () => {
  const s = retratoSvg({
    forma: 'ovalada',
    corte: 'pixie',
    id: 'r',
    titulo: 'Retrato <de> prueba',
  });
  assert.match(s, /role="img"/);
  assert.match(s, /<title>Retrato &lt;de&gt; prueba<\/title>/);
  for (const v of ['--piel', '--pelo', '--tela', '--labios', '--metal-luz', '--ojos']) {
    assert.ok(s.includes(`var(${v})`), v);
  }
  assert.doesNotMatch(s, /var\(--pelo, #/, 'el pelo usa el degradado del retrato');
});

test('el moño deja ver las orejas y los pendientes; una melena los tapa', () => {
  const mono = retratoSvg({ forma: 'ovalada', corte: 'mono-alto', id: 'r', titulo: 'x' });
  const melena = retratoSvg({ forma: 'ovalada', corte: 'bob-corto', id: 'r', titulo: 'x' });
  assert.match(mono, /data-capa="pendientes"/);
  assert.doesNotMatch(melena, /data-capa="pendientes"/);
  for (const s of [mono, melena]) assert.match(s, /data-capa="collar"/);
});
