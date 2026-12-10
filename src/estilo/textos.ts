// Textos de las herramientas y gráficos de «Estilo personal», por idioma. Fase 1: solo `es`;
// los demás idiomas caen en el español hasta que exista su traducción.
import type { Idioma } from '../i18n/idiomas.ts';
import type { SubtipoId } from './paletas.ts';

const es = {
  seccion: 'Estilo personal',
  nota: 'Esta guía es de la revista: reúne las reglas clásicas del estilismo explicadas por una aficionada que se ha documentado. No sustituye a una asesora de imagen, y sus reglas son orientaciones, no normas: si algo te hace sentir bien, tu espejo tiene la última palabra.',
  sinJs: 'Esta herramienta necesita JavaScript. La guía completa se lee igual sin él.',
  guiaAnterior: 'Guía anterior',
  guiaSiguiente: 'Siguiente guía',
  volverAlApartado: 'Todas las guías de estilo personal',
  nombres: {
    'primavera-clara': 'Primavera clara',
    'primavera-calida': 'Primavera cálida',
    'primavera-brillante': 'Primavera brillante',
    'verano-claro': 'Verano claro',
    'verano-frio': 'Verano frío',
    'verano-suave': 'Verano suave',
    'otono-suave': 'Otoño suave',
    'otono-calido': 'Otoño cálido',
    'otono-profundo': 'Otoño profundo',
    'invierno-profundo': 'Invierno profundo',
    'invierno-frio': 'Invierno frío',
    'invierno-brillante': 'Invierno brillante',
  } satisfies Record<SubtipoId, string>,
};

export type TextosEstilo = typeof es;

const TEXTOS: Partial<Record<Idioma, TextosEstilo>> & { es: TextosEstilo } = { es };

export const textosEstilo = (lang: Idioma): TextosEstilo => TEXTOS[lang] ?? TEXTOS.es;
