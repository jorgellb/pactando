import assert from 'node:assert/strict';
import test from 'node:test';
import { ajustarAPaleta, armonia, ARMONIAS, HUES_CIRCULO } from './armonias.ts';
import { tonoDe } from './color.ts';
import { paleta, PALETAS } from './paletas.ts';

const difTono = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};

test('complementaria: el segundo color es el opuesto en el círculo', () => {
  assert.equal(armonia('#ff0000', 'complementaria')[1], '#00ffff');
});

test('tríada: tres tonos a 120°', () => {
  assert.deepEqual(armonia('#ff0000', 'triada'), ['#ff0000', '#00ff00', '#0000ff']);
});

test('análoga: los vecinos a ±30°', () => {
  const [base, a, b] = armonia('#c25a3a', 'analoga');
  const t = tonoDe(base);
  assert.ok(difTono(tonoDe(a), t - 30) <= 1, `${tonoDe(a)}`);
  assert.ok(difTono(tonoDe(b), t + 30) <= 1, `${tonoDe(b)}`);
});

test('monocromática: el mismo tono, más claro y más oscuro', () => {
  const [base, oscuro, claro] = armonia('#4e7a9c', 'monocromatica');
  for (const c of [oscuro, claro]) assert.ok(difTono(tonoDe(c), tonoDe(base)) <= 1, c);
  assert.notEqual(oscuro, claro);
});

test('todas las armonías dan tres colores válidos para los doce tonos del círculo', () => {
  for (const h of HUES_CIRCULO) {
    for (const tipo of ARMONIAS) {
      const r = armonia(h.hex, tipo);
      assert.equal(r.length, 3);
      for (const c of r) assert.match(c, /^#[0-9a-f]{6}$/, `${h.nombre} ${tipo}`);
    }
  }
});

test('ajustarAPaleta: colores de la paleta, distintos cuando se puede', () => {
  for (const p of PALETAS) {
    const permitidos = new Set([...p.colores, ...p.neutros].map((c) => c.hex));
    for (const tipo of ARMONIAS) {
      const r = ajustarAPaleta(armonia(p.colores[0]?.hex ?? '#808080', tipo), p);
      assert.equal(r.length, 3);
      for (const c of r) assert.ok(permitidos.has(c.hex), `${p.id} ${c.hex}`);
      assert.equal(new Set(r.map((c) => c.hex)).size, 3, `${p.id} ${tipo}`);
    }
  }
});

test('ajustarAPaleta elige el más cercano cuando no hay conflicto', () => {
  const p = paleta('invierno-brillante');
  const [primero] = p.colores;
  if (!primero) throw new Error('paleta vacía');
  assert.equal(ajustarAPaleta([primero.hex], p)[0]?.hex, primero.hex);
});

test('nombrarColor: el nombre del tono del círculo más cercano, con su luz', async () => {
  const { nombrarColor } = await import('./armonias.ts');
  assert.equal(nombrarColor('#00ffff'), 'Turquesa');
  assert.equal(nombrarColor('#d83a3a'), 'Rojo');
  assert.match(nombrarColor('#5c1010'), /^Rojo oscuro$/);
  assert.match(nombrarColor('#f4b8b8'), /^Rojo claro$/);
  assert.match(nombrarColor('#ece6e4'), /^Neutro claro/);
  assert.match(nombrarColor('#2a2a2a'), /^Neutro oscuro/);
});

test('complementaria: el tercer color es un neutro de la familia de la base', async () => {
  const { nombrarColor } = await import('./armonias.ts');
  for (const h of HUES_CIRCULO) {
    assert.match(nombrarColor(armonia(h.hex, 'complementaria')[2]), /^Neutro/, h.nombre);
  }
});
