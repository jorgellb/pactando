// Textos de las herramientas y gráficos de «Estilo personal», por idioma. Fase 1: solo `es`;
// los demás idiomas caen en el español hasta que exista su traducción.
import type { Idioma } from '../i18n/idiomas.ts';
import type { SubtipoId } from './paletas.ts';
import type { PreguntaColorId } from './test-color.ts';

const es = {
  seccion: 'Estilo personal',
  nota: 'Esta guía es de la revista: reúne las reglas clásicas del estilismo explicadas por una aficionada que se ha documentado. No sustituye a una asesora de imagen, y sus reglas son orientaciones, no normas: si algo te hace sentir bien, tu espejo tiene la última palabra.',
  sinJs: 'Esta herramienta necesita JavaScript. La guía completa se lee igual sin él.',
  guiaAnterior: 'Guía anterior',
  guiaSiguiente: 'Siguiente guía',
  volverAlApartado: 'Todas las guías de estilo personal',
  // Una frase por eje para explicar el resultado del test de color: según el eje se incline
  // hacia un lado (`pos`), hacia el otro (`neg`) o se quede en medio (`medio`).
  motivosColor: {
    temperatura: {
      pos: 'Temperatura cálida: tus respuestas apuntan a un subtono dorado, melocotón o aceitunado.',
      neg: 'Temperatura fría: tus respuestas apuntan a un subtono rosado o azulado.',
      medio:
        'Temperatura neutra: tus respuestas no se inclinan con claridad ni a cálido ni a frío.',
    },
    valor: {
      pos: 'Claridad alta: el conjunto de tu piel y tu pelo es claro.',
      neg: 'Claridad baja: el conjunto de tu piel y tu pelo es profundo.',
      medio: 'Claridad media: tu colorido no es ni muy claro ni muy profundo.',
    },
    intensidad: {
      pos: 'Intensidad alta: tus rasgos tienen contraste y nitidez, y aguantan colores vivos.',
      neg: 'Intensidad baja: tus rasgos son suaves, con poco contraste, y piden colores empolvados.',
      medio: 'Intensidad media: ni colores muy vivos ni muy apagados te sobran.',
    },
  },
  estaciones: { primavera: 'Primavera', verano: 'Verano', otono: 'Otoño', invierno: 'Invierno' },
  subtonos: { calido: 'cálido', frio: 'frío', neutro: 'neutro', oliva: 'oliva' },
  metales: { oro: 'oro', plata: 'plata', 'oro-rosa': 'oro rosa', bronce: 'bronce', cobre: 'cobre' },
  /** Una frase por paleta: qué la distingue de sus vecinas. */
  descripciones: {
    'primavera-clara':
      'Cálida y luminosa, con poco contraste: colores claros y tiernos, como de acuarela, que nunca pesan.',
    'primavera-calida':
      'La más dorada de las primaveras: colores cálidos, limpios y alegres, del coral al verde hierba.',
    'primavera-brillante':
      'Cálida con mucho contraste: colores vivos y saturados que piden protagonismo junto a la cara.',
    'verano-claro':
      'Fresca y clara, con poco contraste: pasteles con un punto azulado, rosas empolvados y lavandas.',
    'verano-frio':
      'El verano más frío: frambuesas, azules y verdes azulados de intensidad media, sin dorados.',
    'verano-suave':
      'Fría y apagada: colores grisáceos y empolvados, como vistos a través de una gasa.',
    'otono-suave':
      'Cálida y apagada: tostados, caquis y salvias suaves, sin estridencias ni negros duros.',
    'otono-calido':
      'El otoño más dorado: mostaza, óxido, teja, verde oliva y azul petróleo, ricos y especiados.',
    'otono-profundo':
      'Cálida y profunda: burdeos, chocolate, verde bosque y petróleo oscuro, con mucha presencia.',
    'invierno-profundo':
      'Fría y profunda: rojo cereza, ciruela, azul marino y verde pino, con contraste alto.',
    'invierno-frio':
      'El invierno más frío: fucsia, cobalto, esmeralda y blanco óptico, limpios y sin rastro de dorado.',
    'invierno-brillante':
      'Fría con el contraste al máximo: colores eléctricos y helados que brillan junto a la cara.',
  } satisfies Record<SubtipoId, string>,
  paleta: {
    colores: 'Colores que favorecen',
    neutros: 'Neutros para la base',
    metales: 'Metales',
    evitar: 'Mejor lejos de la cara',
    etiqueta: (nombre: string) => `Paleta ${nombre}`,
  },
  dimensiones: {
    etiqueta:
      'Las cuatro dimensiones del color personal: subtono, claridad, intensidad y contraste.',
    subtono: {
      titulo: 'Subtono',
      texto: 'La temperatura de la piel bajo su tono: cálido, frío, neutro u oliva.',
      etiqueta: 'Un mismo tono de piel con subtono cálido, frío, neutro y oliva.',
    },
    valor: {
      titulo: 'Claridad',
      texto: 'Cuánta luz tiene el conjunto de piel, pelo y ojos: de muy claro a muy profundo.',
      etiqueta: 'Escala de claridad de la piel, de muy clara a muy oscura.',
    },
    intensidad: {
      titulo: 'Intensidad',
      texto: 'Lo vivos o apagados que te sientan los colores: de saturados a empolvados.',
      etiqueta: 'Los mismos tres colores en versión viva y en versión suave.',
    },
    contraste: {
      titulo: 'Contraste',
      texto: 'La diferencia entre tu piel, tu pelo y tus ojos. Alto, medio o bajo.',
      etiqueta:
        'Cuatro cabezas: dos con contraste alto entre piel y pelo y dos con contraste bajo, en pieles claras y oscuras.',
    },
  },
  escalaPiel: {
    etiqueta:
      'Escala de once tonos de piel, de porcelana a ébano, cada uno con subtono cálido, frío, neutro y oliva.',
  },
  metalesGrafico: {
    etiqueta: 'Collar de oro, de plata y de oro rosa sobre piel clara, media y oscura.',
    pieles: ['Piel clara', 'Piel media', 'Piel oscura'],
  },
  telaAnimada: {
    etiqueta:
      'Una cara con un gorro neutro; una tela sube hasta la barbilla y va cambiando de color: un color de cada estación.',
  },
  rueda: {
    etiqueta:
      'Rueda de colores dividida en mitad cálida y mitad fría; una aguja la recorre de un lado al otro.',
    calidos: 'Cálidos',
    frios: 'Fríos',
    pares: 'Cada color tiene versión cálida y versión fría',
  },
  simulador: {
    titulo: 'Simulador de telas',
    piel: 'Tono de piel',
    subtono: 'Subtono',
    paleta: 'Paleta de la tela',
    color: 'Color de la tela',
    cara: 'Cara con gorro neutro y la tela elegida bajo la barbilla',
    anuncio: (piel: string, subtono: string, color: string, paleta: string) =>
      `Piel ${piel}, subtono ${subtono}, tela ${color} (${paleta}).`,
  },
  test: {
    titulo: 'Test: ¿cuál es tu paleta?',
    intro:
      'Responde con luz natural, sin maquillaje y pensando en tu color de pelo natural. Si una pregunta no la tienes clara, sáltala.',
    progreso: (n: number, total: number, minimo: number) =>
      n >= minimo
        ? `Has respondido ${n} de ${total}.`
        : `Has respondido ${n} de ${total}. Responde al menos ${minimo} para ver tu resultado.`,
    ver: 'Ver mi resultado',
    repetir: 'Repetir el test',
    resultado: (nombre: string) => `Tu paleta probable: ${nombre}`,
    porque: 'Por qué',
    alternativa: (nombre: string) =>
      `Tus respuestas también encajan con ${nombre}: prueba telas de las dos y quédate con la que te ilumine.`,
    orientativo:
      'Es una orientación a partir de tus respuestas, no un veredicto. La prueba definitiva es el espejo con buena luz.',
    preguntas: {
      venas: {
        enunciado: 'Con luz natural, ¿de qué color ves las venas del interior de la muñeca?',
        opciones: { verdes: 'Verdosas', azules: 'Azuladas o moradas', mezcla: 'No lo tengo claro' },
      },
      metal: {
        enunciado: '¿Qué metal te ilumina más la cara?',
        opciones: { oro: 'El oro', plata: 'La plata', ambos: 'Los dos por igual' },
      },
      blanco: {
        enunciado: 'Junto a la cara, ¿qué blanco te sienta mejor?',
        opciones: {
          crudo: 'El blanco roto o crudo',
          puro: 'El blanco puro',
          igual: 'No noto diferencia',
        },
      },
      sol: {
        enunciado: '¿Qué hace tu piel con el sol?',
        opciones: {
          dorado: 'Se dora con facilidad',
          rosado: 'Se pone rosada o se quema antes de broncearse',
          oscurece: 'Se oscurece y casi nunca se quema',
        },
      },
      pelo: {
        enunciado: '¿Cómo es tu pelo natural (o el que tenías antes de las canas)?',
        opciones: {
          'muy-claro': 'Muy claro: rubio claro o pelirrojo claro',
          claro: 'Claro: rubio oscuro o castaño claro',
          medio: 'Castaño medio',
          oscuro: 'Castaño oscuro',
          'muy-oscuro': 'Muy oscuro o negro',
        },
      },
      piel: {
        enunciado: '¿Cómo es tu tono de piel?',
        opciones: {
          'muy-clara': 'Muy clara',
          clara: 'Clara',
          media: 'Media',
          oscura: 'Oscura',
          'muy-oscura': 'Muy oscura',
        },
      },
      contraste: {
        enunciado: 'Entre tu pelo, tu piel y tus ojos, ¿cuánto contraste hay?',
        opciones: {
          alto: 'Mucho: se distinguen con fuerza',
          medio: 'Algo de contraste',
          bajo: 'Poco: todo va en una gama parecida',
        },
      },
      ojos: {
        enunciado: '¿Cómo son tus ojos?',
        opciones: {
          nitidos: 'Nítidos y brillantes, con el iris muy marcado',
          intermedios: 'Ni muy nítidos ni muy suaves',
          suaves: 'Suaves, de color mezclado o difuminado',
        },
      },
    } satisfies Record<PreguntaColorId, { enunciado: string; opciones: Record<string, string> }>,
  },
  herramienta: 'Herramienta',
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
