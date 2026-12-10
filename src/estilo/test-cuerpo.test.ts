import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALTURA_ALTA,
  ALTURA_BAJA,
  evaluarCuerpo,
  MEDIDAS_TIPO_CUERPO,
  notasAltura,
  RATIO_PIERNA_LARGA,
  RATIO_TORSO_LARGO,
  SILUETAS,
  esSilueta,
  type MedidasCuerpo,
} from './test-cuerpo.ts';

const m = (busto: number, cintura: number, cadera: number): MedidasCuerpo => ({
  busto,
  cintura,
  cadera,
});
const silueta = (x: MedidasCuerpo) => {
  const r = evaluarCuerpo(x);
  if ('error' in r) throw new Error('error inesperado');
  return r.silueta;
};

test('los dibujos y el clasificador coinciden: cada medida tipo da su silueta', () => {
  for (const s of SILUETAS) assert.equal(silueta(MEDIDAS_TIPO_CUERPO[s]), s, s);
});

test('esSilueta reconoce solo las cinco letras', () => {
  assert.ok(esSilueta('X'));
  assert.ok(!esSilueta('pera'));
  assert.ok(!esSilueta(undefined));
});

test('regla 1: cintura casi tan ancha como lo más ancho → O', () => {
  assert.equal(silueta(m(100, 96, 101)), 'O');
});

test('regla 2: pecho y cadera parecidos y cintura marcada → X', () => {
  assert.equal(silueta(m(96, 72, 99)), 'X');
  assert.equal(silueta(m(96, 73, 99)), 'H');
});

test('regla 3 y 4: cadera más ancha → A; pecho más ancho → V', () => {
  assert.equal(silueta(m(88, 70, 93)), 'A');
  assert.equal(silueta(m(93, 70, 88)), 'V');
});

test('regla 5: lo demás → H', () => {
  assert.equal(silueta(m(92, 80, 94)), 'H');
});

test('los motivos explican la decisión con las proporciones', () => {
  const r = evaluarCuerpo(m(88, 70, 102));
  assert.ok(!('error' in r));
  if (!('error' in r)) {
    assert.ok(r.motivos.length > 0);
    assert.match(r.motivos.join(' '), /cadera/i);
  }
});

test('medidas fuera de 40–200 cm o no numéricas → error', () => {
  for (const malas of [m(39, 70, 100), m(90, 70, 201), m(90, Number.NaN, 100), m(0, 0, 0)]) {
    assert.deepEqual(evaluarCuerpo(malas), { error: 'medidas' });
  }
});

test('altura: baja por debajo de 160, alta desde 175', () => {
  assert.equal(ALTURA_BAJA, 160);
  assert.equal(ALTURA_ALTA, 175);
  assert.deepEqual(notasAltura(158), { altura: 'baja' });
  assert.deepEqual(notasAltura(165), { altura: 'media' });
  assert.deepEqual(notasAltura(175), { altura: 'alta' });
});

test('proporción: entrepierna entre altura', () => {
  assert.equal(RATIO_PIERNA_LARGA, 0.47);
  assert.equal(RATIO_TORSO_LARGO, 0.44);
  assert.deepEqual(notasAltura(165, 78), { altura: 'media', proporcion: 'piernas-largas' });
  assert.deepEqual(notasAltura(165, 72), { altura: 'media', proporcion: 'torso-largo' });
  assert.deepEqual(notasAltura(165, 75), { altura: 'media', proporcion: 'equilibrada' });
});

test('altura fuera de 120–220 o entrepierna absurda → error', () => {
  for (const [a, e] of [
    [119],
    [221],
    [Number.NaN],
    [165, 0],
    [165, 170],
    [165, Number.NaN],
  ] as const) {
    assert.deepEqual(notasAltura(a, e), { error: 'medidas' }, `${a} ${e}`);
  }
});

test('contornos desproporcionados entre sí (más del doble) → error', () => {
  for (const malas of [m(80, 190, 85), m(150, 60, 62)]) {
    assert.deepEqual(evaluarCuerpo(malas), { error: 'medidas' });
  }
  // La cintura puede ser la medida mayor sin que sea un error.
  assert.ok(!('error' in evaluarCuerpo(m(104, 110, 106))));
});

test('silueta O con la cintura como medida mayor: el motivo no dice «casi lo mismo»', () => {
  const r = evaluarCuerpo(m(100, 121, 104));
  assert.ok(!('error' in r));
  if (!('error' in r)) {
    assert.equal(r.silueta, 'O');
    assert.doesNotMatch(r.motivos.join(' '), /casi lo mismo/);
    assert.match(r.motivos.join(' '), /cintura es (la medida )?mayor|más ancha/i);
  }
});
