import type { PaletaSello } from '@/lib/sello';

export type Tema = {
  slug: string;
  nombre: string;
  titulo: string;
  descripcion: string;
  intro: string[];
  paleta: PaletaSello;
};

// Cada tema es un silo: su página agrupa artículos, términos y enlaza al resto.
export const TEMAS = [
  {
    slug: 'boho-chic',
    nombre: 'Boho chic',
    titulo: 'Boho chic: el estilo, su historia y cómo llevarlo',
    descripcion:
      'Todo sobre el estilo boho chic: de dónde viene, qué prendas lo definen y cómo llevarlo hoy sin parecer disfrazada. Guías y opinión.',
    intro: [
      'El boho chic mezcla la libertad del espíritu bohemio con prendas cuidadas: tejidos naturales, capas que se mueven, estampados con historia y accesorios hechos a mano.',
      'Aquí reunimos todo lo que hemos escrito sobre el estilo: su origen, las prendas que lo sostienen y las ideas para llevarlo en el día a día.',
    ],
    paleta: 'indigo',
  },
  {
    slug: 'tacones-y-calzado',
    nombre: 'Tacones y calzado',
    titulo: 'Tacones y calzado: cómo elegirlos y combinarlos',
    descripcion:
      'Tipos de tacones, botas camperas, cuñas y alpargatas: cómo elegir el calzado según el look, la ocasión y la comodidad.',
    intro: [
      'El calzado decide el carácter de un look. Un mismo vestido boho cambia por completo con unas botas camperas, unas cuñas de esparto o un tacón ancho.',
      'En este tema encontrarás guías para elegir tacones con cabeza, combinarlos con vestidos fluidos y acertar con la altura y la comodidad.',
    ],
    paleta: 'ciruela',
  },
  {
    slug: 'como-combinar',
    nombre: 'Cómo combinar',
    titulo: 'Cómo combinar: ideas de looks boho para cada ocasión',
    descripcion:
      'Ideas de looks boho chic para cada estación y ocasión: bodas de día, otoño e invierno, oficina y fin de semana. Combinaciones que funcionan.',
    intro: [
      'Saber qué tienes en el armario es la mitad; la otra mitad es saber combinarlo. Estas guías parten de ocasiones reales y estaciones concretas.',
      'Cada idea explica por qué funciona, para que puedas adaptarla a tus prendas y a tu manera de vestir.',
    ],
    paleta: 'azafran',
  },
  {
    slug: 'tejidos-y-cuidados',
    nombre: 'Tejidos y cuidados',
    titulo: 'Tejidos y cuidados: lino, crochet, ante y más',
    descripcion:
      'Cómo lavar, planchar y guardar lino, crochet, ante y gasa para que tus prendas boho duren años. Guías prácticas de cuidado textil.',
    intro: [
      'El boho vive de los tejidos naturales y de las técnicas artesanas, y ambos piden cuidados concretos.',
      'Aquí explicamos cómo lavar, secar, planchar y guardar cada tejido para que la prenda envejezca bien en lugar de estropearse.',
    ],
    paleta: 'salvia',
  },
  {
    slug: 'armario-consciente',
    nombre: 'Armario consciente',
    titulo: 'Armario consciente: comprar menos y elegir mejor',
    descripcion:
      'Moda con intención: cómo comprar menos y mejor, segunda mano, vintage y reparar. Ideas para un armario boho que dure.',
    intro: [
      'El pacto con la moda empieza en el armario: elegir prendas que te sienten bien, que se puedan combinar y que aguanten.',
      'En este tema hablamos de compra consciente, vintage, segunda mano y de cómo alargar la vida de lo que ya tienes.',
    ],
    paleta: 'arena',
  },
] as const satisfies readonly Tema[];

export type TemaSlug = (typeof TEMAS)[number]['slug'];

export const TEMA_SLUGS = TEMAS.map((tema) => tema.slug) as [TemaSlug, ...TemaSlug[]];

export const getTema = (slug: string): Tema => {
  const tema = TEMAS.find((item) => item.slug === slug);
  if (!tema) throw new Error(`Tema desconocido: ${slug}`);
  return tema;
};
