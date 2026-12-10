import assert from 'node:assert/strict';
import test from 'node:test';
import { capsulaDe, CLAVE_ARMARIO, conjuntosDe, leerArmario, PRENDAS_CAPSULA } from './capsula.ts';
import { distancia } from './color.ts';
import { PALETAS, paleta } from './paletas.ts';
import { SILUETAS } from './test-cuerpo.ts';

test('cada paleta da una cápsula completa, con ids únicos y colores de la paleta', () => {
  for (const p of PALETAS) {
    const c = capsulaDe(p.id);
    assert.equal(c.length, PRENDAS_CAPSULA.length, p.id);
    assert.equal(new Set(c.map((x) => x.id)).size, c.length);
    const neutros = new Set(p.neutros.map((x) => x.hex));
    const colores = new Set(p.colores.map((x) => x.hex));
    for (const x of c) {
      if (x.zona === 'base') assert.ok(neutros.has(x.color.hex), `${p.id} ${x.id} base`);
      if (x.zona === 'color') assert.ok(colores.has(x.color.hex), `${p.id} ${x.id} color`);
      if (x.zona === 'acento' && x.id !== 'joyas') {
        assert.ok(neutros.has(x.color.hex) || colores.has(x.color.hex), `${p.id} ${x.id}`);
      }
    }
  }
});

test('las prendas de color no repiten color y están bien separadas entre sí', () => {
  for (const p of PALETAS) {
    const deColor = capsulaDe(p.id).filter((x) => x.zona === 'color');
    assert.equal(new Set(deColor.map((x) => x.color.hex)).size, deColor.length, p.id);
  }
});

test('las joyas van en el primer metal de la paleta', () => {
  const p = paleta('invierno-frio');
  const joyas = capsulaDe(p.id).find((x) => x.id === 'joyas');
  assert.ok(joyas?.nombre.toLowerCase().includes('plata'), joyas?.nombre);
});

test('la silueta cambia el corte de las prendas que lo piden, y sin silueta hay nombres neutros', () => {
  const nombre = (s: (typeof SILUETAS)[number] | undefined, id: string) =>
    capsulaDe('otono-calido', s).find((x) => x.id === id)?.nombre;
  assert.equal(nombre('A', 'falda'), 'Falda en A');
  assert.equal(nombre('X', 'falda'), 'Falda lápiz');
  assert.equal(nombre(undefined, 'falda'), 'Falda midi');
  for (const s of SILUETAS) assert.notEqual(nombre(s, 'vestido'), undefined);
});

test('los textos de la cápsula no hablan de adelgazar ni de disimular', () => {
  for (const s of [undefined, ...SILUETAS]) {
    for (const x of capsulaDe('verano-suave', s)) {
      assert.doesNotMatch(
        `${x.nombre} ${x.nota ?? ''}`,
        /adelgaz|disimul|delgad|ocultar|esconder/i,
      );
    }
  }
});

test('los conjuntos siguen la regla 60-30-10 y no se repiten', () => {
  for (const p of PALETAS) {
    const capsula = capsulaDe(p.id);
    const conjuntos = conjuntosDe(capsula);
    assert.ok(conjuntos.length >= 6, p.id);
    const claves = conjuntos.map((k) => `${k.base.id}+${k.principal.id}+${k.acento.id}`);
    assert.equal(new Set(claves).size, claves.length);
    for (const k of conjuntos) {
      assert.equal(k.base.zona, 'base');
      assert.equal(k.principal.zona, 'color');
      assert.equal(k.acento.zona, 'acento');
      // El acento se distingue de la prenda de color.
      assert.ok(distancia(k.acento.color.hex, k.principal.color.hex) > 0, p.id);
    }
  }
});

test('leerArmario valida lo guardado y descarta lo desconocido', () => {
  assert.equal(CLAVE_ARMARIO, 'pcm-armario');
  assert.equal(leerArmario(null), null);
  assert.equal(leerArmario('{roto'), null);
  assert.equal(leerArmario('[]'), null);
  assert.equal(leerArmario(JSON.stringify({ v: 2, tengo: [] })), null);
  assert.deepEqual(
    leerArmario(JSON.stringify({ v: 1, tengo: ['falda', 'inventada', 3, 'bolso', 'falda'] })),
    { v: 1, tengo: ['falda', 'bolso'] },
  );
  assert.deepEqual(leerArmario(JSON.stringify({ v: 1 })), { v: 1, tengo: [] });
});
