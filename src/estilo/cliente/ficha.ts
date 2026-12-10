// Acceso del navegador a la ficha de estilo. El almacenamiento puede no estar disponible
// (modo privado, bloqueos): leer devuelve null y guardar devuelve false.
import { CLAVE_FICHA, fusionar, leerFicha, type CambioFicha, type Ficha } from '../ficha.ts';

export const fichaGuardada = (): Ficha | null => {
  try {
    return leerFicha(localStorage.getItem(CLAVE_FICHA));
  } catch {
    return null;
  }
};

const hoy = () => new Date().toISOString().slice(0, 10);

export const guardarEnFicha = (cambio: CambioFicha): Ficha | null => {
  try {
    const f = fusionar(fichaGuardada(), cambio, hoy());
    localStorage.setItem(CLAVE_FICHA, JSON.stringify(f));
    return f;
  } catch {
    return null;
  }
};

export const borrarFicha = (): boolean => {
  try {
    localStorage.removeItem(CLAVE_FICHA);
    return true;
  } catch {
    return false;
  }
};

/** Muestra el botón «Guardar en mi ficha» de una herramienta con el valor del resultado. */
export const ofrecerGuardar = (raiz: Element | null, valor: string | undefined) => {
  const bloque = raiz?.querySelector<HTMLElement>('[data-guardar]');
  if (!bloque) return;
  bloque.hidden = valor === undefined;
  if (valor !== undefined) bloque.dataset.valor = valor;
  const estado = bloque.querySelector<HTMLElement>('[data-guardar-estado]');
  if (estado) estado.textContent = '';
  const ver = bloque.querySelector<HTMLElement>('[data-guardar-ver]');
  if (ver) ver.hidden = true;
};
