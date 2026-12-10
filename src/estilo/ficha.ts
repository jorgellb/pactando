// Ficha de estilo: los resultados que la lectora decide guardar (paleta, forma de cara y
// silueta). Vive en localStorage y se comparte en el hash de la URL. Todo lo que entra se
// valida contra los valores conocidos: lo demás se descarta.
import { esSubtipo, type SubtipoId } from './paletas.ts';
import { esFormaCara, type FormaCara } from './test-cara.ts';
import { esSilueta, type Silueta } from './test-cuerpo.ts';

export const CLAVE_FICHA = 'pcm-ficha';

export type Ficha = {
  v: 1;
  subtipo?: SubtipoId;
  forma?: FormaCara;
  silueta?: Silueta;
  /** Última vez que se guardó, en ISO (AAAA-MM-DD). */
  fecha: string;
};

export type CambioFicha = Partial<Omit<Ficha, 'v' | 'fecha'>>;

const RE_FECHA = /^\d{4}-\d{2}-\d{2}$/;

/** Solo los campos válidos de un objeto cualquiera. */
const campos = (o: Record<string, unknown>): CambioFicha => ({
  ...(esSubtipo(o.subtipo) ? { subtipo: o.subtipo } : {}),
  ...(esFormaCara(o.forma) ? { forma: o.forma } : {}),
  ...(esSilueta(o.silueta) ? { silueta: o.silueta } : {}),
});

/** Lee la ficha guardada; `null` si no hay o no es una ficha de esta versión. */
export const leerFicha = (raw: string | null): Ficha | null => {
  if (raw === null) return null;
  let datos: unknown;
  try {
    datos = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof datos !== 'object' || datos === null || Array.isArray(datos)) return null;
  const o = datos as Record<string, unknown>;
  if (o.v !== 1) return null;
  const fecha = typeof o.fecha === 'string' && RE_FECHA.test(o.fecha) ? o.fecha : '';
  return { v: 1, ...campos(o), fecha };
};

/** Aplica un cambio sobre la ficha (o sobre una nueva) y actualiza la fecha. */
export const fusionar = (a: Ficha | null, cambio: CambioFicha, hoy: string): Ficha => ({
  v: 1,
  ...(a ? campos(a) : {}),
  ...campos(cambio),
  fecha: hoy,
});

const CLAVES = { c: 'subtipo', f: 'forma', s: 'silueta' } as const;

/** `c=<subtipo>;f=<forma>;s=<silueta>`, sin las partes que falten. */
export const codificarFicha = (f: Ficha): string =>
  (Object.entries(CLAVES) as [keyof typeof CLAVES, keyof CambioFicha][])
    .flatMap(([k, campo]) => (f[campo] ? [`${k}=${f[campo]}`] : []))
    .join(';');

/** Lee una ficha compartida (con o sin `#`); `null` si no trae ningún dato válido. */
export const decodificarFicha = (hash: string): Ficha | null => {
  const crudo: Record<string, string> = {};
  for (const parte of hash.replace(/^#/, '').split(';')) {
    const [k, valor] = parte.split('=');
    if (k && valor && k in CLAVES) crudo[CLAVES[k as keyof typeof CLAVES]] = valor;
  }
  const datos = campos(crudo);
  return Object.keys(datos).length > 0 ? { v: 1, ...datos, fecha: '' } : null;
};
