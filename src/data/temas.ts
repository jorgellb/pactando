import type { Idioma } from '@/i18n/idiomas';
import type { PaletaSello } from '@/lib/sello';

type TextosTema = {
  /** Segmento de URL en ese idioma. */
  slug: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  intro: string[];
};

type TemaFuente = { clave: string; paleta: PaletaSello; textos: Record<Idioma, TextosTema> };

/** Un tema ya resuelto en un idioma. `clave` es la del español, común a las traducciones. */
export type Tema = TextosTema & { clave: TemaClave; paleta: PaletaSello };

// Cada tema es un silo: su página agrupa artículos, términos y enlaza al resto.
const FUENTE = [
  {
    clave: 'boho-chic',
    paleta: 'indigo',
    textos: {
      es: {
        slug: 'boho-chic',
        nombre: 'Boho chic',
        titulo: 'Boho chic: el estilo, su historia y cómo llevarlo',
        descripcion:
          'Todo sobre el estilo boho chic: de dónde viene, qué prendas lo definen y cómo llevarlo hoy sin parecer disfrazada. Guías y opinión.',
        intro: [
          'El boho chic mezcla la libertad del espíritu bohemio con prendas cuidadas: tejidos naturales, capas que se mueven, estampados con historia y accesorios hechos a mano.',
          'Aquí reunimos todo lo que hemos escrito sobre el estilo: su origen, las prendas que lo sostienen y las ideas para llevarlo en el día a día.',
        ],
      },
      en: {
        slug: 'boho-chic',
        nombre: 'Boho chic',
        titulo: 'Boho chic: the style, its history and how to wear it',
        descripcion:
          'All about boho chic style: where it comes from, the pieces that define it and how to wear it today without looking like you’re in costume. Guides and opinion.',
        intro: [
          'Boho chic blends the freedom of the bohemian spirit with well-made clothes: natural fabrics, layers that move, prints with a history and handmade accessories.',
          'Here we gather everything we have written about the style: its origins, the pieces that hold it together and ideas for wearing it every day.',
        ],
      },
      fr: {
        slug: 'boho-chic',
        nombre: 'Bohème chic',
        titulo: 'Bohème chic : le style, son histoire et comment le porter',
        descripcion:
          'Tout sur le style bohème chic : d’où il vient, les pièces qui le définissent et comment le porter aujourd’hui sans avoir l’air déguisée. Guides et chroniques.',
        intro: [
          'Le bohème chic mêle la liberté de l’esprit bohème à des vêtements soignés : matières naturelles, superpositions qui bougent, imprimés chargés d’histoire et accessoires faits main.',
          'Nous réunissons ici tout ce que nous avons écrit sur ce style : son origine, les pièces qui le portent et des idées pour l’adopter au quotidien.',
        ],
      },
    },
  },
  {
    clave: 'tacones-y-calzado',
    paleta: 'ciruela',
    textos: {
      es: {
        slug: 'tacones-y-calzado',
        nombre: 'Tacones y calzado',
        titulo: 'Tacones y calzado: cómo elegirlos y combinarlos',
        descripcion:
          'Tipos de tacones, botas camperas, cuñas y alpargatas: cómo elegir el calzado según el look, la ocasión y la comodidad.',
        intro: [
          'El calzado decide el carácter de un look. Un mismo vestido boho cambia por completo con unas botas camperas, unas cuñas de esparto o un tacón ancho.',
          'En este tema encontrarás guías para elegir tacones con cabeza, combinarlos con vestidos fluidos y acertar con la altura y la comodidad.',
        ],
      },
      en: {
        slug: 'heels-and-shoes',
        nombre: 'Heels and shoes',
        titulo: 'Heels and shoes: how to choose and style them',
        descripcion:
          'Types of heels, western boots, wedges and espadrilles: how to choose your shoes for the outfit, the occasion and all-day comfort.',
        intro: [
          'Shoes set the character of an outfit. The same boho dress changes completely with western boots, esparto wedges or a block heel.',
          'In this topic you will find guides to choosing heels wisely, pairing them with flowing dresses and getting the height and comfort right.',
        ],
      },
      fr: {
        slug: 'talons-et-chaussures',
        nombre: 'Talons et chaussures',
        titulo: 'Talons et chaussures : bien les choisir et les associer',
        descripcion:
          'Types de talons, santiags, compensées et espadrilles : comment choisir ses chaussures selon la tenue, l’occasion et le confort.',
        intro: [
          'Les chaussures donnent son caractère à une tenue. Une même robe bohème change du tout au tout avec des santiags, des compensées en sparte ou un talon bloc.',
          'Vous trouverez dans ce thème des guides pour choisir vos talons avec bon sens, les associer à des robes fluides et trouver la bonne hauteur sans sacrifier le confort.',
        ],
      },
    },
  },
  {
    clave: 'como-combinar',
    paleta: 'azafran',
    textos: {
      es: {
        slug: 'como-combinar',
        nombre: 'Cómo combinar',
        titulo: 'Cómo combinar: ideas de looks boho para cada ocasión',
        descripcion:
          'Ideas de looks boho chic para cada estación y ocasión: bodas de día, otoño e invierno, oficina y fin de semana. Combinaciones que funcionan.',
        intro: [
          'Saber qué tienes en el armario es la mitad; la otra mitad es saber combinarlo. Estas guías parten de ocasiones reales y estaciones concretas.',
          'Cada idea explica por qué funciona, para que puedas adaptarla a tus prendas y a tu manera de vestir.',
        ],
      },
      en: {
        slug: 'how-to-style',
        nombre: 'How to style',
        titulo: 'How to style: boho outfit ideas for every occasion',
        descripcion:
          'Boho chic outfit ideas for every season and occasion: daytime weddings, autumn and winter, the office and the weekend. Combinations that work.',
        intro: [
          'Knowing what is in your wardrobe is half the job; the other half is knowing how to put it together. These guides start from real occasions and specific seasons.',
          'Each idea explains why it works, so you can adapt it to your own clothes and your own way of dressing.',
        ],
      },
      fr: {
        slug: 'comment-associer',
        nombre: 'Comment associer',
        titulo: 'Comment associer : des idées de tenues bohèmes pour chaque occasion',
        descripcion:
          'Des idées de tenues bohème chic pour chaque saison et chaque occasion : mariage de jour, automne et hiver, bureau et week-end. Des associations qui marchent.',
        intro: [
          'Savoir ce que contient votre garde-robe, c’est la moitié du chemin ; l’autre moitié, c’est savoir l’associer. Ces guides partent d’occasions réelles et de saisons précises.',
          'Chaque idée explique pourquoi elle fonctionne, pour que vous puissiez l’adapter à vos vêtements et à votre façon de vous habiller.',
        ],
      },
    },
  },
  {
    clave: 'tejidos-y-cuidados',
    paleta: 'salvia',
    textos: {
      es: {
        slug: 'tejidos-y-cuidados',
        nombre: 'Tejidos y cuidados',
        titulo: 'Tejidos y cuidados: lino, crochet, ante y más',
        descripcion:
          'Cómo lavar, planchar y guardar lino, crochet, ante y gasa para que tus prendas boho duren años. Guías prácticas de cuidado textil.',
        intro: [
          'El boho vive de los tejidos naturales y de las técnicas artesanas, y ambos piden cuidados concretos.',
          'Aquí explicamos cómo lavar, secar, planchar y guardar cada tejido para que la prenda envejezca bien en lugar de estropearse.',
        ],
      },
      en: {
        slug: 'fabrics-and-care',
        nombre: 'Fabrics and care',
        titulo: 'Fabrics and care: linen, crochet, suede and more',
        descripcion:
          'How to wash, iron and store linen, crochet, suede and chiffon so your boho clothes last for years. Practical fabric care guides.',
        intro: [
          'Boho lives on natural fabrics and craft techniques, and both need specific care.',
          'Here we explain how to wash, dry, iron and store each fabric so the garment ages well instead of wearing out.',
        ],
      },
      fr: {
        slug: 'matieres-et-entretien',
        nombre: 'Matières et entretien',
        titulo: 'Matières et entretien : lin, crochet, daim et plus encore',
        descripcion:
          'Comment laver, repasser et ranger le lin, le crochet, le daim et la mousseline pour que vos vêtements bohèmes durent des années. Guides pratiques.',
        intro: [
          'Le bohème vit de matières naturelles et de techniques artisanales, et les unes comme les autres demandent un entretien précis.',
          'Nous expliquons ici comment laver, sécher, repasser et ranger chaque matière pour que le vêtement vieillisse bien au lieu de s’abîmer.',
        ],
      },
    },
  },
  {
    clave: 'armario-consciente',
    paleta: 'arena',
    textos: {
      es: {
        slug: 'armario-consciente',
        nombre: 'Armario consciente',
        titulo: 'Armario consciente: comprar menos y elegir mejor',
        descripcion:
          'Moda con intención: cómo comprar menos y mejor, segunda mano, vintage y reparar. Ideas para un armario boho que dure.',
        intro: [
          'El pacto con la moda empieza en el armario: elegir prendas que te sienten bien, que se puedan combinar y que aguanten.',
          'En este tema hablamos de compra consciente, vintage, segunda mano y de cómo alargar la vida de lo que ya tienes.',
        ],
      },
      en: {
        slug: 'conscious-wardrobe',
        nombre: 'Conscious wardrobe',
        titulo: 'Conscious wardrobe: buy less and choose better',
        descripcion:
          'Fashion with intention: how to buy less and better, second-hand, vintage and mending. Ideas for a boho wardrobe that lasts.',
        intro: [
          'The pact with fashion starts in the wardrobe: choosing clothes that suit you, that go with each other and that hold up.',
          'In this topic we talk about conscious shopping, vintage, second-hand and how to extend the life of what you already own.',
        ],
      },
      fr: {
        slug: 'garde-robe-consciente',
        nombre: 'Garde-robe consciente',
        titulo: 'Garde-robe consciente : acheter moins et choisir mieux',
        descripcion:
          'La mode avec intention : acheter moins et mieux, la seconde main, le vintage et la réparation. Des idées pour une garde-robe bohème qui dure.',
        intro: [
          'Le pacte avec la mode commence dans la garde-robe : choisir des vêtements qui vous vont, qui s’associent entre eux et qui tiennent.',
          'Dans ce thème, nous parlons d’achat conscient, de vintage, de seconde main et de la façon de prolonger la vie de ce que vous avez déjà.',
        ],
      },
    },
  },
] as const satisfies readonly TemaFuente[];

export type TemaClave = (typeof FUENTE)[number]['clave'];

export const TEMA_CLAVES = FUENTE.map((tema) => tema.clave) as [TemaClave, ...TemaClave[]];

const resolver = (fuente: TemaFuente, lang: Idioma): Tema => ({
  ...fuente.textos[lang],
  intro: [...fuente.textos[lang].intro],
  clave: fuente.clave as TemaClave,
  paleta: fuente.paleta,
});

/** Los temas en un idioma, en el orden editorial. */
export const temasDe = (lang: Idioma): Tema[] => FUENTE.map((f) => resolver(f, lang));

export const getTema = (lang: Idioma, clave: string): Tema => {
  const fuente = FUENTE.find((item) => item.clave === clave);
  if (!fuente) throw new Error(`Tema desconocido: ${clave}`);
  return resolver(fuente, lang);
};
