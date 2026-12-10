import type { Idioma } from '@/i18n/idiomas';

// El Pacto: la línea editorial de la revista. Son cláusulas reales de un acuerdo,
// por eso (y solo por eso) se presentan numeradas.
type Clausula = { titulo: string; texto: string };

export const CLAUSULAS: Record<Idioma, readonly Clausula[]> = {
  es: [
    {
      titulo: 'Vestirte para ti',
      texto:
        'La moda es una herramienta para contar quién eres, no un examen. Proponemos ideas y explicamos por qué funcionan; la última palabra la tiene tu espejo.',
    },
    {
      titulo: 'Comprar menos, elegir mejor',
      texto:
        'Una prenda que te pones cien veces vale más que diez que se quedan con la etiqueta. Preferimos tejidos nobles, costuras que aguantan, segunda mano y vintage.',
    },
    {
      titulo: 'Respetar lo artesano',
      texto:
        'El ikat, el batik, el crochet o el bordado tienen siglos de historia y manos detrás. Contamos de dónde vienen las técnicas antes de decirte cómo llevarlas.',
    },
    {
      titulo: 'Tacón sí, dolor no',
      texto:
        'Nos encantan los tacones, y por eso hablamos de alturas, anchos y suelas con honestidad. Un tacón bien elegido se lleva todo el día.',
    },
    {
      titulo: 'Cuidar lo que ya tienes',
      texto:
        'Lavar bien, guardar bien y reparar a tiempo es la forma más bonita de ser sostenible. Una buena prenda mejora con los años si la tratas bien.',
    },
    {
      titulo: 'Ningún cuerpo es un problema',
      texto:
        'Aquí no hay trucos para disimular. Hay ideas para que te sientas tú, con el cuerpo que tienes hoy.',
    },
    {
      titulo: 'Decir siempre la verdad',
      texto:
        'No publicamos contenido patrocinado sin avisar. Si algún día recomendamos una tienda con la que tenemos relación, lo diremos claramente en el propio texto.',
    },
  ],
  en: [
    {
      titulo: 'Dress for yourself',
      texto:
        'Fashion is a tool for telling the world who you are, not an exam. We suggest ideas and explain why they work; your mirror has the final say.',
    },
    {
      titulo: 'Buy less, choose better',
      texto:
        'A piece you wear a hundred times is worth more than ten that keep their tags on. We prefer fine fabrics, seams that hold, second-hand and vintage.',
    },
    {
      titulo: 'Respect the craft',
      texto:
        'Ikat, batik, crochet and embroidery have centuries of history and real hands behind them. We tell you where a technique comes from before telling you how to wear it.',
    },
    {
      titulo: 'Heels yes, pain no',
      texto:
        'We love heels, which is why we talk honestly about heights, widths and soles. A well-chosen heel can be worn all day.',
    },
    {
      titulo: 'Look after what you own',
      texto:
        'Washing well, storing well and mending in time is the loveliest way to be sustainable. A good garment gets better with the years if you treat it well.',
    },
    {
      titulo: 'No body is a problem',
      texto:
        'There are no tricks to hide anything here. There are ideas to help you feel like yourself, in the body you have today.',
    },
    {
      titulo: 'Always tell the truth',
      texto:
        'We never publish sponsored content without saying so. If one day we recommend a shop we have a relationship with, we will say so clearly in the text itself.',
    },
  ],
  fr: [
    {
      titulo: 'S’habiller pour soi',
      texto:
        'La mode est un outil pour dire qui vous êtes, pas un examen. Nous proposons des idées et expliquons pourquoi elles fonctionnent ; le dernier mot revient à votre miroir.',
    },
    {
      titulo: 'Acheter moins, choisir mieux',
      texto:
        'Un vêtement porté cent fois vaut plus que dix qui gardent leur étiquette. Nous préférons les belles matières, les coutures qui tiennent, la seconde main et le vintage.',
    },
    {
      titulo: 'Respecter l’artisanat',
      texto:
        'L’ikat, le batik, le crochet ou la broderie ont des siècles d’histoire et des mains derrière eux. Nous racontons d’où viennent les techniques avant de vous dire comment les porter.',
    },
    {
      titulo: 'Le talon oui, la douleur non',
      texto:
        'Nous adorons les talons, c’est pourquoi nous parlons franchement de hauteurs, de largeurs et de semelles. Un talon bien choisi se porte toute la journée.',
    },
    {
      titulo: 'Prendre soin de ce que l’on a',
      texto:
        'Bien laver, bien ranger et réparer à temps : c’est la plus belle façon d’être durable. Un bon vêtement s’embellit avec les années si on le traite bien.',
    },
    {
      titulo: 'Aucun corps n’est un problème',
      texto:
        'Ici, pas d’astuces pour dissimuler. Des idées pour que vous vous sentiez vous-même, avec le corps que vous avez aujourd’hui.',
    },
    {
      titulo: 'Toujours dire la vérité',
      texto:
        'Nous ne publions aucun contenu sponsorisé sans le signaler. Si un jour nous recommandons une boutique avec laquelle nous avons un lien, nous le dirons clairement dans le texte même.',
    },
  ],
};

const ORDINALES: Record<Idioma, string[]> = {
  es: ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'],
  en: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'],
  fr: [
    'première',
    'deuxième',
    'troisième',
    'quatrième',
    'cinquième',
    'sixième',
    'septième',
    'huitième',
  ],
};

export const ordinal = (lang: Idioma, i: number) => {
  const palabra = ORDINALES[lang][i] ?? String(i + 1);
  if (lang === 'en') return `Clause ${palabra}`;
  if (lang === 'fr') return `${palabra.charAt(0).toUpperCase()}${palabra.slice(1)} clause`;
  return `Cláusula ${palabra}`;
};
