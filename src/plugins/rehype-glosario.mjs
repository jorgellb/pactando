// Enlaza automáticamente la primera mención de cada término del diccionario.
// Reglas SEO: un único enlace por término y documento, nunca dentro de títulos,
// enlaces o código, nunca a la propia página del término y con un máximo por texto
// para no diluir el enlazado interno.
import { visit, SKIP } from 'unist-util-visit';

const IGNORED_PARENTS = new Set([
  'a',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'code',
  'pre',
  'summary',
]);
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildMatchers = (glosario) =>
  glosario
    .flatMap((termino) => termino.frases.map((frase) => ({ termino, frase })))
    // Las frases largas primero: "estilo boho" antes que "boho".
    .toSorted((a, b) => b.frase.length - a.frase.length)
    .map(({ termino, frase }) => {
      const contexto = termino.enlaceTras.length
        ? `(?<=(?<![\\p{L}\\p{N}])(?:${termino.enlaceTras.map(escapeRegExp).join('|')})\\s+)`
        : '(?<![\\p{L}\\p{N}])';
      return {
        termino,
        regex: new RegExp(`${contexto}${escapeRegExp(frase)}(?![\\p{L}\\p{N}])`, 'iu'),
      };
    });

// content/<coleccion>/[en|fr/]<slug>.md → idioma del texto y, si es un término, su slug.
const origen = (file) => {
  const path = String(file?.path ?? file?.history?.at(-1) ?? '');
  const match = path.match(
    /content[\\/](articulos|diccionario|estilo)[\\/](?:(en|fr)[\\/])?([^\\/]+)\.mdx?$/,
  );
  return { lang: match?.[2] ?? 'es', propio: match?.[1] === 'diccionario' ? match[3] : undefined };
};

/**
 * @typedef {{slug:string, href:string, title:string, definicion:string, frases:string[], enlaceTras:string[]}} EntradaGlosario
 * @param {{ glosario: Record<string, EntradaGlosario[]>, maxLinks?: number }} options
 */
export const rehypeGlosario = ({ glosario, maxLinks = 10 }) => {
  const matchers = Object.fromEntries(
    Object.entries(glosario).map(([lang, terminos]) => [lang, buildMatchers(terminos)]),
  );

  return (tree, file) => {
    const { lang, propio } = origen(file);
    const linked = new Set();
    if (propio) linked.add(propio);
    const hrefs = new Map((glosario[lang] ?? []).map((t) => [t.href, t.slug]));

    // Respeta los enlaces que ya existan a mano hacia el diccionario.
    visit(tree, 'element', (node) => {
      const href = node.tagName === 'a' ? String(node.properties?.href ?? '') : '';
      const slug = hrefs.get(href.endsWith('/') ? href : `${href}/`);
      if (slug) linked.add(slug);
    });

    let count = 0;
    visit(tree, 'text', (node, index, parent) => {
      if (count >= maxLinks || !parent || index === undefined) return;
      if (parent.type === 'element' && IGNORED_PARENTS.has(parent.tagName)) return;

      for (const { termino, regex } of matchers[lang] ?? []) {
        if (linked.has(termino.slug)) continue;
        const match = regex.exec(node.value);
        if (!match) continue;

        linked.add(termino.slug);
        count += 1;
        const before = node.value.slice(0, match.index);
        const after = node.value.slice(match.index + match[0].length);
        const link = {
          type: 'element',
          tagName: 'a',
          properties: {
            href: termino.href,
            className: ['enlace-glosario'],
            title: termino.definicion,
          },
          children: [{ type: 'text', value: match[0] }],
        };
        const replacement = [
          ...(before ? [{ type: 'text', value: before }] : []),
          link,
          ...(after ? [{ type: 'text', value: after }] : []),
        ];
        parent.children.splice(index, 1, ...replacement);
        // Vuelve a visitar el texto restante (puede contener otros términos).
        return [SKIP, index + replacement.length - (after ? 1 : 0)];
      }
      return undefined;
    });
  };
};
