import assert from 'node:assert/strict';
import test from 'node:test';
import { hexValido, luminancia } from '../color.ts';
import { PALETAS } from '../paletas.ts';
import { SUBTONOS, TONOS_PIEL, tonoConSubtono } from '../tonos-piel.ts';
import { coloresRetrato, VARIABLES_RETRATO } from './colores.ts';

const base = {
  piel: TONOS_PIEL[5]?.base ?? '#b07a55',
  pelo: '#3b2a20',
  tela: '#d6a018',
  metal: 'oro' as const,
  ojos: '#4a2f1d',
};

test('da un valor hexadecimal para cada variable del retrato', () => {
  const c = coloresRetrato(base);
  assert.deepEqual(Object.keys(c).toSorted(), [...VARIABLES_RETRATO].toSorted());
  for (const [k, v] of Object.entries(c)) assert.ok(hexValido(v), `${k}: ${v}`);
});

test('la piel tiene luz y sombra en todos los tonos y subtonos', () => {
  for (const t of TONOS_PIEL) {
    for (const s of SUBTONOS) {
      const c = coloresRetrato({ ...base, piel: tonoConSubtono(t.base, s) });
      const [luz, piel, sombra] = [c['--piel-luz'], c['--piel'], c['--piel-sombra']].map((h) =>
        luminancia(h ?? ''),
      ) as [number, number, number];
      assert.ok(luz > piel && piel > sombra, `${t.nombre} ${s}`);
    }
  }
});

test('los rasgos se distinguen de la piel hasta en el tono más profundo', () => {
  for (const t of TONOS_PIEL) {
    const c = coloresRetrato({ ...base, piel: t.base });
    const dif = luminancia(c['--piel'] ?? '') - luminancia(c['--linea'] ?? '');
    assert.ok(dif >= 0.18, `${t.nombre}: ${dif.toFixed(3)}`);
  }
});

test('los pliegues se ven en telas negras y blancas', () => {
  for (const tela of ['#111111', '#fbfbfd']) {
    const c = coloresRetrato({ ...base, tela });
    const dif = luminancia(c['--tela-luz'] ?? '') - luminancia(c['--tela-sombra'] ?? '');
    assert.ok(dif >= 0.08, `${tela}: ${dif.toFixed(3)}`);
  }
});

test('todos los colores de las doce paletas sirven de tela', () => {
  for (const p of PALETAS) {
    for (const col of [...p.colores, ...p.neutros]) {
      const c = coloresRetrato({ ...base, tela: col.hex });
      assert.ok(hexValido(c['--tela-sombra'] ?? ''), `${p.id} ${col.nombre}`);
    }
  }
});

test('los labios no se confunden con la piel', () => {
  for (const t of TONOS_PIEL) {
    const c = coloresRetrato({ ...base, piel: t.base });
    assert.notEqual(c['--labios'], c['--piel']);
    assert.ok(luminancia(c['--labios'] ?? '') < luminancia(c['--piel'] ?? ''), t.nombre);
  }
});
