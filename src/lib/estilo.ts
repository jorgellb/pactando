import { getCollection, type CollectionEntry } from 'astro:content';
import type { TemaClave } from '@/data/temas';
import { ruta } from '@/i18n/rutas';

export type EntradaEstilo = CollectionEntry<'estilo'>;

/** Portada del apartado (fase 1, solo en español). */
export const HUB_ESTILO = ruta('es', 'estiloPersonal');

const publicada = ({ data }: EntradaEstilo) => import.meta.env.DEV || !data.draft;

/** Guías en español, en su orden de lectura. */
export const getGuiasEstilo = async (): Promise<EntradaEstilo[]> =>
  (await getCollection('estilo', (g) => !g.id.includes('/') && publicada(g))).toSorted(
    (a, b) => a.data.orden - b.data.orden,
  );

export const guiaEstiloUrl = (g: EntradaEstilo | string) =>
  `${HUB_ESTILO}${typeof g === 'string' ? g : g.id}/`;

/** Qué guía de estilo presentar desde cada tema de la revista. */
export const GUIA_POR_TEMA: Partial<Record<TemaClave, string>> = {
  'como-combinar': 'combinar-colores',
  'tacones-y-calzado': 'cuerpo-y-proporciones',
  'boho-chic': 'colorimetria',
};
