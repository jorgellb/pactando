// Estado del probador: lo que la lectora elige (piel, ojos, pelo, corte, forma de cara y tela)
// y cómo se convierte en las variables de color del retrato. Puro: lo usan el servidor (primer
// dibujo, sin JavaScript) y el navegador (cada cambio).
import type { Hex } from '../color.ts';
import type { Ficha } from '../ficha.ts';
import { TIPOS_GAFAS, TIPOS_PENDIENTE, type Gafas, type Pendiente } from '../figurin/prendas.ts';
import { paleta, type Metal, type SubtipoId } from '../paletas.ts';
import type { CorteId } from '../pelo.ts';
import type { FormaCara } from '../test-cara.ts';
import { textosEstilo } from '../textos.ts';
import { TONOS_PIEL, tonoConSubtono, type Subtono } from '../tonos-piel.ts';
import { coloresRetrato, type VariableRetrato } from './colores.ts';
import { CUELLOS, type Cuello } from './retrato.ts';

export type EstadoProbador = {
  tono: string;
  subtono: Subtono;
  ojos: Hex;
  pelo: Hex;
  corte: CorteId;
  forma: FormaCara;
  paleta: SubtipoId;
  /** Tela principal (lado izquierdo del comparador) y la de comparación (lado derecho). */
  tela: Hex;
  telaB: Hex;
  metal: Metal;
  cuello: Cuello;
  pendientes: Pendiente | 'ninguno';
  gafas: Gafas | 'ninguna';
};

export const esCuello = (x: unknown): x is Cuello => (CUELLOS as readonly unknown[]).includes(x);
export const esOpcionPendientes = (x: unknown): x is EstadoProbador['pendientes'] =>
  x === 'ninguno' || (TIPOS_PENDIENTE as readonly unknown[]).includes(x);
export const esOpcionGafas = (x: unknown): x is EstadoProbador['gafas'] =>
  x === 'ninguna' || (TIPOS_GAFAS as readonly unknown[]).includes(x);

type Muestra = { nombre: string; hex: Hex };

export const OJOS: readonly Muestra[] = [
  { nombre: 'Marrón muy oscuro', hex: '#2a1810' },
  { nombre: 'Marrón', hex: '#5a3a1e' },
  { nombre: 'Avellana', hex: '#7a5a2a' },
  { nombre: 'Verde', hex: '#5d7a4a' },
  { nombre: 'Gris', hex: '#7d8a96' },
  { nombre: 'Azul', hex: '#5b7fa3' },
];

export const PELOS: readonly Muestra[] = [
  { nombre: 'Negro', hex: '#120d0b' },
  { nombre: 'Castaño muy oscuro', hex: '#2a1a12' },
  { nombre: 'Castaño oscuro', hex: '#3b2a20' },
  { nombre: 'Castaño', hex: '#5a3520' },
  { nombre: 'Castaño claro', hex: '#8a5a36' },
  { nombre: 'Cobrizo', hex: '#9c4a22' },
  { nombre: 'Pelirrojo', hex: '#b5562a' },
  { nombre: 'Rubio oscuro', hex: '#9b7a4c' },
  { nombre: 'Rubio miel', hex: '#d6a55c' },
  { nombre: 'Rubio claro', hex: '#e3c182' },
  { nombre: 'Rubio ceniza', hex: '#c8b89a' },
  { nombre: 'Canoso', hex: '#b9b5ae' },
  { nombre: 'Blanco', hex: '#e9e7e3' },
];

const colorN = (id: SubtipoId, k: number): Hex => {
  const c = paleta(id).colores[k] ?? paleta(id).colores[0];
  if (!c) throw new Error(`La paleta ${id} no tiene colores`);
  return c.hex;
};
const lejos = (id: SubtipoId): Hex => paleta(id).evitar[0]?.hex ?? '#808080';
const metal = (id: SubtipoId): Metal => paleta(id).metales[0] ?? 'oro';

type Base = Omit<EstadoProbador, 'tela' | 'telaB' | 'metal' | 'cuello' | 'pendientes' | 'gafas'> & {
  color: number;
};
const montar = ({ color, ...e }: Base): EstadoProbador => ({
  ...e,
  tela: colorN(e.paleta, color),
  telaB: lejos(e.paleta),
  metal: metal(e.paleta),
  cuello: 'drapeado',
  pendientes: 'lagrima',
  gafas: 'ninguna',
});

/**
 * Retratos que pasan solos mientras nadie toca el probador: pieles de toda la escala, las
 * cuatro estaciones y todo tipo de pelo.
 */
export const RECORRIDO: readonly EstadoProbador[] = (
  [
    {
      tono: 'piel-6',
      subtono: 'calido',
      ojos: '#5a3a1e',
      pelo: '#5a3520',
      corte: 'capas-largas',
      forma: 'corazon',
      paleta: 'otono-calido',
      color: 0,
    },
    {
      tono: 'piel-10',
      subtono: 'neutro',
      ojos: '#2a1810',
      pelo: '#120d0b',
      corte: 'afro-redondo',
      forma: 'alargada',
      paleta: 'invierno-brillante',
      color: 1,
    },
    {
      tono: 'piel-2',
      subtono: 'frio',
      ojos: '#5b7fa3',
      pelo: '#e3c182',
      corte: 'bob-largo',
      forma: 'ovalada',
      paleta: 'verano-claro',
      color: 0,
    },
    {
      tono: 'piel-8',
      subtono: 'calido',
      ojos: '#3a2416',
      pelo: '#2a1a12',
      corte: 'rizos-definidos',
      forma: 'redonda',
      paleta: 'primavera-brillante',
      color: 2,
    },
    {
      tono: 'piel-4',
      subtono: 'oliva',
      ojos: '#7a5a2a',
      pelo: '#3b2a20',
      corte: 'mono-alto',
      forma: 'diamante',
      paleta: 'otono-profundo',
      color: 5,
    },
    {
      tono: 'piel-3',
      subtono: 'neutro',
      ojos: '#5d7a4a',
      pelo: '#b5562a',
      corte: 'flequillo-cortina',
      forma: 'cuadrada',
      paleta: 'primavera-calida',
      color: 3,
    },
    {
      tono: 'piel-11',
      subtono: 'frio',
      ojos: '#2a1810',
      pelo: '#120d0b',
      corte: 'pixie',
      forma: 'ovalada',
      paleta: 'invierno-profundo',
      color: 0,
    },
    {
      tono: 'piel-5',
      subtono: 'neutro',
      ojos: '#7d8a96',
      pelo: '#b9b5ae',
      corte: 'media-melena',
      forma: 'triangular',
      paleta: 'verano-suave',
      color: 2,
    },
  ] satisfies Base[]
).map(montar);

export const ESTADO_INICIAL: EstadoProbador =
  RECORRIDO[0] ??
  montar({
    tono: 'piel-6',
    subtono: 'calido',
    ojos: '#5a3a1e',
    pelo: '#5a3520',
    corte: 'capas-largas',
    forma: 'ovalada',
    paleta: 'otono-calido',
    color: 0,
  });

/** Cambiar de paleta: viste su primer color, compara con uno de «mejor lejos» y toma su metal. */
export const conPaleta = (e: EstadoProbador, id: SubtipoId): EstadoProbador => ({
  ...e,
  paleta: id,
  tela: colorN(id, 0),
  telaB: lejos(id),
  metal: metal(id),
});

/** Opciones de retratoSvg que salen del estado: cuello, pendientes y gafas (o ninguno). */
export const complementos = (e: EstadoProbador) => ({
  cuello: e.cuello,
  pendientes: e.pendientes === 'ninguno' ? null : e.pendientes,
  gafas: e.gafas === 'ninguna' ? null : e.gafas,
});

/** El escote, los pendientes y las gafas que la guía de forma de cara recomienda a esa cara. */
export const favorecedores = (e: EstadoProbador): EstadoProbador => {
  const d = textosEstilo('es').recomendacionesCara[e.forma].dibujo;
  return { ...e, cuello: d.escote, pendientes: d.pendientes, gafas: d.gafas };
};

/** Lo guardado en la ficha manda: su paleta y su forma de cara. */
export const aplicarFicha = (e: EstadoProbador, f: Partial<Ficha>): EstadoProbador => {
  const conP = f.subtipo ? conPaleta(e, f.subtipo) : e;
  return f.forma ? { ...conP, forma: f.forma } : conP;
};

export const pielDe = (e: EstadoProbador): Hex => {
  const t = TONOS_PIEL.find((x) => x.id === e.tono) ?? TONOS_PIEL[0];
  return tonoConSubtono(t?.base ?? '#b07a55', e.subtono);
};

/** Variables del retrato principal (a) y de la tela del lado de comparación (b). */
export const variablesDe = (
  e: EstadoProbador,
): { a: Record<VariableRetrato, Hex>; b: Record<VariableRetrato, Hex> } => {
  const comun = { piel: pielDe(e), pelo: e.pelo, ojos: e.ojos, metal: e.metal };
  return {
    a: coloresRetrato({ ...comun, tela: e.tela }),
    b: coloresRetrato({ ...comun, tela: e.telaB }),
  };
};

const nombreColor = (e: EstadoProbador, hex: Hex) => {
  const p = paleta(e.paleta);
  return [...p.colores, ...p.neutros, ...p.evitar].find((c) => c.hex === hex)?.nombre ?? hex;
};

/** Frase para lectores de pantalla y para el pie del espejo. */
export const describir = (e: EstadoProbador): string => {
  const te = textosEstilo('es');
  const tono = TONOS_PIEL.find((x) => x.id === e.tono)?.nombre ?? '';
  return `${tono}, subtono ${te.subtonos[e.subtono]}. Tela: ${nombreColor(e, e.tela)} (${paleta(e.paleta).nombre}).`;
};

export const nombreDe = nombreColor;
