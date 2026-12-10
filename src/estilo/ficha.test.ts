import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CLAVE_FICHA,
  codificarFicha,
  decodificarFicha,
  fusionar,
  leerFicha,
  type Ficha,
} from './ficha.ts';

const HOY = '2026-12-10';

test('clave de almacenamiento', () => {
  assert.equal(CLAVE_FICHA, 'pcm-ficha');
});

test('ida y vuelta por la URL: los mismos datos, sin la fecha', () => {
  const casos: Ficha[] = [
    { v: 1, subtipo: 'otono-calido', forma: 'redonda', silueta: 'X', fecha: HOY },
    { v: 1, forma: 'corazon', fecha: HOY },
    { v: 1, silueta: 'O', fecha: HOY },
  ];
  for (const f of casos) {
    const { fecha: _f, ...sinFecha } = f;
    const r = decodificarFicha(codificarFicha(f));
    assert.ok(r);
    const { fecha: _r, ...resto } = r;
    assert.deepEqual(resto, sinFecha);
  }
  assert.equal(
    codificarFicha({ v: 1, subtipo: 'otono-calido', forma: 'redonda', silueta: 'X', fecha: HOY }),
    'c=otono-calido;f=redonda;s=X',
  );
  assert.equal(codificarFicha({ v: 1, forma: 'corazon', fecha: HOY }), 'f=corazon');
});

test('leerFicha rechaza lo que no es una ficha', () => {
  assert.equal(leerFicha(null), null);
  assert.equal(leerFicha('{bad'), null);
  assert.equal(leerFicha('{"v":2}'), null);
  assert.equal(leerFicha('[]'), null);
  assert.equal(leerFicha('"hola"'), null);
});

test('leerFicha descarta campos no válidos y conserva los válidos', () => {
  const f = leerFicha(
    JSON.stringify({ v: 1, subtipo: 'otono-tibio', forma: 'redonda', silueta: 'Z', fecha: HOY }),
  );
  assert.deepEqual(f, { v: 1, forma: 'redonda', fecha: HOY });
});

test('decodificarFicha: nada que no sea un valor conocido', () => {
  assert.equal(decodificarFicha('#c=<script>'), null);
  assert.equal(decodificarFicha(''), null);
  assert.equal(decodificarFicha('#'), null);
  assert.equal(decodificarFicha('#x=1'), null);
  const compartida = decodificarFicha('#c=otono-calido;x=1');
  assert.ok(compartida);
  const { fecha: _fecha, ...datos } = compartida;
  assert.deepEqual(datos, { v: 1, subtipo: 'otono-calido' });
  assert.equal(decodificarFicha('c=invierno-frio')?.subtipo, 'invierno-frio');
});

test('fusionar cambia solo lo que se le da y actualiza la fecha', () => {
  const antes: Ficha = { v: 1, subtipo: 'verano-suave', forma: 'ovalada', fecha: '2026-01-01' };
  assert.deepEqual(fusionar(antes, { silueta: 'A' }, HOY), {
    v: 1,
    subtipo: 'verano-suave',
    forma: 'ovalada',
    silueta: 'A',
    fecha: HOY,
  });
  assert.deepEqual(fusionar(null, { forma: 'cuadrada' }, HOY), {
    v: 1,
    forma: 'cuadrada',
    fecha: HOY,
  });
  assert.equal(fusionar(antes, { subtipo: 'otono-suave' }, HOY).subtipo, 'otono-suave');
});
