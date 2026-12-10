import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { describe, it } from 'node:test';
import { DESTINOS_PRUEBALO, esHerramientaPruebalo, queEnlazan } from './pruebalo.ts';

type Item = { id: string; destinos: string[] };
const items: Item[] = [
  { id: 'a', destinos: ['armario-capsula'] },
  { id: 'b', destinos: [] },
  { id: 'c', destinos: ['colorimetria', 'comprobador-de-color'] },
  { id: 'd', destinos: ['comprobador-de-color'] },
  { id: 'e', destinos: ['pelo', 'armario-capsula'] },
];
const destinosDe = (x: Item) => x.destinos;

describe('queEnlazan', () => {
  it('devuelve, en su orden, los que apuntan a alguno de los destinos buscados', () => {
    const r = queEnlazan(items, destinosDe, ['armario-capsula', 'colorimetria']);
    assert.deepEqual(
      r.map((x) => x.id),
      ['a', 'c', 'e'],
    );
  });

  it('no pasa del máximo', () => {
    const r = queEnlazan(items, destinosDe, ['armario-capsula', 'comprobador-de-color'], 2);
    assert.deepEqual(
      r.map((x) => x.id),
      ['a', 'c'],
    );
  });

  it('sin destinos buscados no devuelve nada', () => {
    assert.deepEqual(queEnlazan(items, destinosDe, []), []);
  });
});

describe('DESTINOS_PRUEBALO', () => {
  it('no repite ninguno', () => {
    assert.equal(new Set(DESTINOS_PRUEBALO).size, DESTINOS_PRUEBALO.length);
  });

  it('incluye todas las guías de estilo personal', () => {
    const guias = readdirSync(new URL('../content/estilo/', import.meta.url))
      .filter((f) => f.endsWith('.mdx') && !f.startsWith('_'))
      .map((f) => f.replace(/\.mdx$/, ''));
    for (const g of guias) assert.ok(DESTINOS_PRUEBALO.includes(g as never), g);
  });

  it('distingue las herramientas de las guías', () => {
    assert.equal(esHerramientaPruebalo('armario-capsula'), true);
    assert.equal(esHerramientaPruebalo('colorimetria'), false);
  });
});
