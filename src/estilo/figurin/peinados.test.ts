import assert from 'node:assert/strict';
import test from 'node:test';
import { CORTES, type CorteId } from '../pelo.ts';
import { FORMAS_CARA } from '../test-cara.ts';
import { caraSvg } from './cara.ts';
import { peinadoCapas, peinadoSvg } from './peinados.ts';

const IDS = Object.keys(CORTES) as CorteId[];

test('un dibujo distinto por corte, accesible y sin NaN', () => {
  const dibujos = IDS.map((c) => peinadoSvg(c));
  assert.equal(new Set(dibujos).size, IDS.length);
  for (const [i, d] of dibujos.entries()) {
    assert.doesNotMatch(d, /NaN|undefined/, IDS[i]);
    assert.match(d, /role="img"/, IDS[i]);
    assert.match(d, /var\(--pelo/, IDS[i]);
  }
});

test('las capas del peinado se adaptan a todas las formas de cara', () => {
  for (const f of FORMAS_CARA) {
    for (const c of IDS) {
      const capas = peinadoCapas(c, f);
      assert.ok(capas.detras.length > 0 && capas.delante.length > 0, `${f} ${c}`);
      assert.doesNotMatch(capas.detras + capas.delante, /NaN|undefined/, `${f} ${c}`);
    }
  }
});

test('caraSvg con peinado: el pelo va detrás y delante de la cara', () => {
  const s = caraSvg({ forma: 'redonda', peinado: 'capas-largas', titulo: 't' });
  const detras = s.indexOf('class="pelo-detras"');
  const contorno = s.indexOf('class="contorno"');
  const delante = s.indexOf('class="pelo-delante"');
  assert.ok(detras > -1 && detras < contorno && contorno < delante);
});
