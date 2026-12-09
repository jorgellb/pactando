// Monta una figura en su lámina: esquinas (número, título, pista y lectura) y pie.

const escapar = (t) =>
  String(t).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
  );

const pct = (n) => `${Math.round(n * 1000) / 10}%`;

/**
 * @param {{ slug: string, svg: string, titulo: string, pista: string, duracion: number,
 *   lecturas: { desde: number, hasta: number, texto: string }[], css: string }} fig
 * @param {{ numero: string, acento?: string }} opciones
 */
export function lamina(fig, { numero, acento = 'azafran' }) {
  const lecturas = fig.lecturas.map((l, i) => {
    const nombre = `lec-${fig.slug}-${i}`;
    const borde = 0.012;
    const a = Math.max(l.desde, 0);
    const b = Math.min(l.hasta, 1);
    const marcos =
      a === 0 && b === 1
        ? '0%,100%{opacity:1}'
        : [
            a === 0 ? '0%{opacity:1}' : `0%,${pct(a)}{opacity:0}${pct(a + borde)}{opacity:1}`,
            b === 1 ? '100%{opacity:1}' : `${pct(b - borde)}{opacity:1}${pct(b)},100%{opacity:0}`,
          ].join('');
    return {
      css: `@keyframes ${nombre}{${marcos}}.lamina-lectura[data-n="${nombre}"]{animation-name:${nombre}}`,
      html: `<span class="lamina-lectura" data-n="${nombre}">${escapar(l.texto)}</span>`,
    };
  });
  const css = [fig.css, ...lecturas.map((l) => l.css)].join('');
  const html = `<div class="lamina" data-acento="${acento}" style="--ciclo:${fig.duracion}s"><div class="lamina-esquinas" aria-hidden="true"><span data-esquina="numero">${escapar(numero)}</span><span data-esquina="titulo">${escapar(fig.titulo)}</span><span data-esquina="pista">${escapar(fig.pista)}</span><span data-esquina="lectura">${lecturas.map((l) => l.html).join('')}</span></div>${fig.svg}</div>`;
  return { html, css };
}
