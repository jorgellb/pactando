import assert from 'node:assert/strict';
import test from 'node:test';
import { alternasDe, disponible, ruta } from './rutas.ts';

test('estilo personal tiene su segmento en los tres idiomas', () => {
  assert.equal(ruta('es', 'estiloPersonal'), '/estilo-personal/');
  assert.equal(ruta('en', 'estiloPersonal'), '/en/personal-style/');
  assert.equal(ruta('fr', 'estiloPersonal'), '/fr/style-personnel/');
});

test('estilo personal solo existe en español por ahora', () => {
  assert.equal(disponible('es', 'estiloPersonal'), true);
  assert.equal(disponible('en', 'estiloPersonal'), false);
  assert.deepEqual(alternasDe('estiloPersonal'), { es: '/estilo-personal/' });
});

test('las demás páginas siguen en los tres idiomas', () => {
  assert.equal(disponible('fr', 'pacto'), true);
  assert.deepEqual(Object.keys(alternasDe('pacto')), ['es', 'en', 'fr']);
});
