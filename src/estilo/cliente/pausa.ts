// Marca con `data-fuera` los gráficos animados que no se ven, para que su CSS los pause
// (y los SVG con SMIL se detengan). Con movimiento reducido, los SMIL se paran del todo.
const reducido = matchMedia('(prefers-reduced-motion: reduce)');

const smil = (el: Element, parar: boolean) => {
  for (const svg of el.querySelectorAll('svg')) {
    if (parar) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }
};

const observador = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    e.target.toggleAttribute('data-fuera', !e.isIntersecting);
    smil(e.target, !e.isIntersecting || reducido.matches);
  }
});

export const pausarFueraDePantalla = (selector: string) => {
  for (const el of document.querySelectorAll(selector)) {
    observador.observe(el);
    if (reducido.matches) smil(el, true);
  }
};
