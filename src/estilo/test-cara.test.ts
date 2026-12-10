import assert from 'node:assert/strict';
import test from 'node:test';
import {
  evaluarCara,
  FORMAS_CARA,
  leerCm,
  MEDIDAS_TIPO_CARA,
  type MedidasCara,
} from './test-cara.ts';

const m = (
  frente: number,
  pomulos: number,
  mandibula: number,
  largo: number,
  menton: MedidasCara['menton'],
): MedidasCara => ({ frente, pomulos, mandibula, largo, menton });

const forma = (x: MedidasCara) => {
  const r = evaluarCara(x);
  if ('error' in r) throw new Error('error inesperado');
  return r;
};

test('los dibujos y el clasificador coinciden: cada medida tipo da su forma', () => {
  for (const f of FORMAS_CARA) assert.equal(forma(MEDIDAS_TIPO_CARA[f]).forma, f, f);
});

test('regla 1: largo ≥ 1,5 veces los pómulos → alargada', () => {
  assert.equal(forma(m(14, 14, 13, 21.5, 'anguloso')).forma, 'alargada');
});

test('regla 2: pómulos 10 % más anchos que frente y mandíbula, sin mentón redondeado → diamante', () => {
  assert.equal(forma(m(12, 14, 12, 19, 'puntiagudo')).forma, 'diamante');
  assert.equal(forma(m(12, 14, 12, 19, 'redondeado')).forma, 'ovalada');
});

test('regla 3: frente 10 % más ancha que la mandíbula → corazón', () => {
  assert.equal(forma(m(15, 14, 12, 18.5, 'puntiagudo')).forma, 'corazon');
});

test('regla 4: mandíbula 10 % más ancha que la frente → triangular', () => {
  assert.equal(forma(m(12, 13, 14, 18, 'anguloso')).forma, 'triangular');
});

test('regla 5: anchos parecidos → redonda o cuadrada si es corta, ovalada o cuadrada si no', () => {
  assert.equal(forma(m(14, 14.5, 13.5, 17, 'redondeado')).forma, 'redonda');
  assert.equal(forma(m(14, 14.5, 14, 17.5, 'anguloso')).forma, 'cuadrada');
  assert.equal(forma(m(14, 14.5, 13.5, 19.5, 'redondeado')).forma, 'ovalada');
  assert.equal(forma(m(14, 14.5, 14, 20, 'anguloso')).forma, 'cuadrada');
});

test('propone alternativa cuando una proporción roza su umbral', () => {
  const r = forma(m(13.5, 14, 13, 20.6, 'redondeado'));
  assert.equal(r.forma, 'ovalada');
  assert.equal(r.alternativa, 'alargada');
  assert.equal(forma(MEDIDAS_TIPO_CARA.ovalada).alternativa, undefined);
});

test('los motivos explican la decisión', () => {
  const r = forma(m(14, 14, 13, 21.5, 'anguloso'));
  assert.ok(r.motivos.length > 0);
  assert.match(r.motivos.join(' '), /largo/i);
});

test('medidas absurdas → error, nunca una forma', () => {
  for (const malas of [
    m(0, 14, 13, 19, 'redondeado'),
    m(14, -3, 13, 19, 'redondeado'),
    m(14, 14, 13, 300, 'redondeado'),
    m(14, 14, Number.NaN, 19, 'redondeado'),
    m(61, 14, 13, 19, 'redondeado'),
    { ...m(14, 14, 13, 19, 'redondeado'), menton: 'cuadrado' as MedidasCara['menton'] },
  ]) {
    assert.deepEqual(evaluarCara(malas), { error: 'medidas' });
  }
});

test('leerCm acepta coma o punto decimal y nada más', () => {
  assert.equal(leerCm('35,5'), 35.5);
  assert.equal(leerCm(' 35.5 '), 35.5);
  assert.equal(leerCm('14'), 14);
  assert.ok(Number.isNaN(leerCm('abc')));
  assert.ok(Number.isNaN(leerCm('')));
  assert.ok(Number.isNaN(leerCm('3,5,1')));
  assert.ok(Number.isNaN(leerCm('-4')));
});

test('medidas que no encajan entre sí → error, nunca una forma', () => {
  for (const malas of [
    // el largo escrito en la casilla de los pómulos: la cara saldría más ancha que larga
    m(13, 19.5, 12.2, 14, 'redondeado'),
    // anchuras imposibles entre sí
    m(2, 50, 3, 55, 'puntiagudo'),
  ]) {
    assert.deepEqual(evaluarCara(malas), { error: 'medidas' });
  }
});
