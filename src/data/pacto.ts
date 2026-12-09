// El Pacto: la línea editorial de la revista. Son cláusulas reales de un acuerdo,
// por eso (y solo por eso) se presentan numeradas.
export const CLAUSULAS = [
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
] as const;

const ORDINALES = [
  'primera',
  'segunda',
  'tercera',
  'cuarta',
  'quinta',
  'sexta',
  'séptima',
  'octava',
];
export const ordinal = (i: number) => `Cláusula ${ORDINALES[i] ?? i + 1}`;
