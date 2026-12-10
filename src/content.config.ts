import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TEMA_CLAVES } from '@/data/temas';
import { DESTINOS_PRUEBALO } from '@/estilo/pruebalo';

const articulos = defineCollection({
  loader: glob({ base: './src/content/articulos', pattern: '**/[^_]*.{md,mdx}' }),
  // Originales en la raíz; traducciones en en/ y fr/, con `original` = clave del español.
  // `tema`, `terminos` y `relacionados` usan siempre las claves del español.
  schema: z.object({
    original: z.string().optional(),
    title: z.string().max(90),
    seoTitle: z.string().max(65).optional(),
    description: z.string().min(110).max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    seccion: z.enum(['guias', 'diario']),
    tema: z.enum(TEMA_CLAVES),
    tags: z.array(z.string()).default([]),
    terminos: z.array(reference('diccionario')).default([]),
    resumen: z.array(z.string()).min(2).max(6),
    faq: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
    destacado: z.boolean().default(false),
    /** Guías o herramientas de Estilo personal a las que lleva el bloque «Pruébalo tú». */
    pruebalo: z.array(z.enum(DESTINOS_PRUEBALO)).max(2).default([]),
    draft: z.boolean().default(false),
  }),
});

const diccionario = defineCollection({
  loader: glob({ base: './src/content/diccionario', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    original: z.string().optional(),
    title: z.string(),
    sinonimos: z.array(z.string()).default([]),
    /** Solo enlaza el término si va tras una de estas palabras ("de ante", no "ante todo"). */
    enlaceTras: z.array(z.string()).default([]),
    definicion: z.string().min(60).max(240),
    categoria: z.enum([
      'estilo',
      'tejido',
      'tecnica',
      'prenda',
      'calzado',
      'accesorio',
      'estampado',
    ]),
    relacionados: z.array(reference('diccionario')).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

// Guías de «Estilo personal» (MDX: llevan gráficos y herramientas dentro del texto).
// Fase 1 solo en español; las traducciones irán en en/ y fr/ con `original`, como el resto.
const estilo = defineCollection({
  loader: glob({ base: './src/content/estilo', pattern: '**/[^_]*.mdx' }),
  schema: z.object({
    original: z.string().optional(),
    title: z.string().max(90),
    seoTitle: z.string().max(65).optional(),
    description: z.string().min(110).max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    orden: z.number().int().min(1).max(5),
    tags: z.array(z.string()).default([]),
    terminos: z.array(reference('diccionario')).default([]),
    resumen: z.array(z.string()).min(2).max(6),
    faq: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articulos, diccionario, estilo };
