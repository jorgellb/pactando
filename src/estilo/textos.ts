// Textos de las herramientas y gráficos de «Estilo personal», por idioma. Fase 1: solo `es`;
// los demás idiomas caen en el español hasta que exista su traducción.
import type { Idioma } from '../i18n/idiomas.ts';
import type { SubtipoId } from './paletas.ts';
import type { Escote, Gafas, Pendiente } from './figurin/prendas.ts';
import type { FormaCara, MedidasCara } from './test-cara.ts';
import type { PreguntaColorId } from './test-color.ts';

const veces = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
const porCiento = (r: number) => `${Math.round((r - 1) * 100)} %`;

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
  /** Forma de cara: nombres, cómo medirse, test y gráficos. */
  cara: {
    nombres: {
      ovalada: 'Ovalada',
      redonda: 'Redonda',
      cuadrada: 'Cuadrada',
      alargada: 'Alargada',
      corazon: 'Corazón',
      diamante: 'Diamante',
      triangular: 'Triangular',
    } satisfies Record<FormaCara, string>,
    /** Una línea que resume cada forma, bajo su dibujo. */
    rasgo: {
      ovalada: 'Algo más larga que ancha; los pómulos mandan y la barbilla se redondea.',
      redonda: 'Casi tan ancha como larga, con contornos suaves.',
      cuadrada: 'Frente, pómulos y mandíbula parecidos, con ángulos marcados.',
      alargada: 'Claramente más larga que ancha, con lados casi rectos.',
      corazon: 'Frente ancha que se estrecha hacia una barbilla fina.',
      diamante: 'Pómulos anchos; frente y barbilla más estrechas.',
      triangular: 'Mandíbula más ancha que la frente.',
    } satisfies Record<FormaCara, string>,
    medidas: {
      frente: 'Frente',
      pomulos: 'Pómulos',
      mandibula: 'Mandíbula',
      largo: 'Largo',
    },
    unidad: 'cm',
    menton: {
      titulo: '¿Cómo es tu mandíbula y tu barbilla?',
      redondeado: 'Suave y redondeada',
      anguloso: 'Con ángulos marcados',
      puntiagudo: 'Termina en punta',
    },
    /** Pasos de «Cómo medir tu cara», en el orden de las cotas del dibujo. */
    pasos: [
      {
        medida: 'Frente',
        texto:
          'De un lado a otro de la frente, en su parte más ancha: más o menos a mitad de camino entre las cejas y el nacimiento del pelo.',
      },
      {
        medida: 'Pómulos',
        texto:
          'De pómulo a pómulo, por la parte más saliente, que suele quedar justo debajo de la esquina exterior de los ojos.',
      },
      {
        medida: 'Mandíbula',
        texto:
          'De un ángulo de la mandíbula al otro, un par de centímetros por debajo de las orejas, donde el hueso gira hacia la barbilla.',
      },
      {
        medida: 'Largo',
        texto: 'Del nacimiento del pelo, en el centro de la frente, hasta la punta de la barbilla.',
      },
    ],
    medirTitulo: 'Dónde medir',
    medirNota:
      'Mide siempre en línea recta, con una regla o una cinta tensa: no sigas la curva de la cara. Si mides sobre una foto de frente, usa la misma regla para todo; lo que cuenta es la proporción.',
    formasTitulo: 'Las siete formas, con sus medidas',
    formasLeyenda:
      'Cada dibujo sale de las medidas que lo acompañan, las mismas que usa el test. Son medidas orientativas de una cara adulta.',
    morph: {
      titulo: 'Una cara que pasa por las siete formas',
      alt: 'Animación: el contorno de una cara se transforma, una tras otra, en ovalada, redonda, cuadrada, alargada, corazón, diamante y triangular.',
      pie: 'Fíjate en qué cambia de una a otra: el largo, la anchura de la frente, la de la mandíbula y la barbilla.',
    },
    equilibrio: {
      titulo: 'La misma cara, dos maneras de vestirla',
      repite: 'repite la forma',
      equilibra: 'la equilibra',
      casos: [
        {
          forma: 'redonda',
          antes: { escote: 'redondo', pendientes: 'aro' },
          despues: { escote: 'pico', pendientes: 'largo' },
          alt: 'Animación: una cara redonda con escote redondo y aros pasa a llevar escote en pico y pendientes largos, que dibujan una línea vertical.',
          pie: 'Cara redonda: el escote en pico y el pendiente largo añaden líneas verticales que alargan.',
        },
        {
          forma: 'cuadrada',
          antes: { escote: 'cuadrado', pendientes: 'geometrico' },
          despues: { escote: 'redondo', pendientes: 'aro' },
          alt: 'Animación: una cara cuadrada con escote cuadrado y pendientes triangulares pasa a llevar escote redondo y aros, de líneas curvas.',
          pie: 'Cara cuadrada: el escote redondo y los aros ponen curvas junto a los ángulos y los suavizan.',
        },
      ] satisfies {
        forma: FormaCara;
        antes: { escote: Escote; pendientes: Pendiente };
        despues: { escote: Escote; pendientes: Pendiente };
        alt: string;
        pie: string;
      }[],
    },
    test: {
      titulo: 'Test: ¿qué forma tiene tu cara?',
      intro:
        'Puedes medirte con una regla frente al espejo o elegir el dibujo que más se parezca a tu cara, con el pelo recogido.',
      pestanas: { medir: 'Con medidas', elegir: 'Por comparación' },
      medirIntro:
        'Escribe las cuatro medidas en centímetros (por ejemplo, 13,5) y elige cómo es tu mandíbula.',
      elegirIntro:
        'Recógete el pelo, mírate de frente y elige el contorno que más se parezca al tuyo.',
      ver: 'Ver mi forma',
      error:
        'Revisa las medidas: escribe las cuatro en centímetros, entre 1 y 60 (por ejemplo, 13,5), y elige cómo es tu mandíbula.',
      resultadoMedir: (nombre: string) => `Tu forma probable: ${nombre}`,
      resultadoElegir: (nombre: string) => `Has elegido: cara ${nombre.toLowerCase()}`,
      porque: 'Por qué',
      motivoElegir:
        'La has elegido comparándote con los dibujos. Si dudas entre dos, mídete: el test con medidas te dirá cuál se acerca más.',
      alternativa: (nombre: string) =>
        `Una medida está muy cerca del límite: también podrías ser ${nombre.toLowerCase()}. Mira las recomendaciones de las dos.`,
      orientativo:
        'Es una orientación, no un veredicto: pocas caras son una forma pura, y lo que te gusta cuenta tanto como la regla.',
      repetir: 'Repetir el test',
      recomendaciones: 'Lo que suele favorecerle',
    },
    aspectos: {
      escotes: 'Escotes',
      pendientes: 'Pendientes',
      gafas: 'Gafas',
      sombreros: 'Sombreros',
      peinados: 'Peinados',
    },
    dibujoRecomendado: (forma: string) =>
      `Cara ${forma.toLowerCase()} con el pelo recogido y el escote, los pendientes y las gafas que se le suelen recomendar.`,
  },

  /**
   * Recomendaciones clásicas por forma de cara. `dibujo` dice qué prenda o complemento se
   * dibuja en el resultado; `objetivo`, la lógica que une todas las recomendaciones.
   */
  recomendacionesCara: {
    ovalada: {
      objetivo:
        'Mantener el equilibrio que ya tiene. Es la forma que se toma como referencia, así que casi todo funciona: elige por gusto y por proporción.',
      dibujo: { escote: 'pico', pendientes: 'lagrima', gafas: 'cuadradas' },
      escotes:
        'Casi todos: pico, redondo, barco o cuadrado. Si tu cara es un poco larga, los escotes horizontales la acortan; si es un poco ancha, el pico la estiliza.',
      pendientes:
        'Puedes llevar casi cualquiera. Las lágrimas y los aros medianos siguen su curva sin exagerarla.',
      gafas:
        'Monturas tan anchas como la parte más ancha de tu cara o un poco más. Las cuadradas y las rectangulares suaves dan carácter; las ojo de gato, un aire retro.',
      sombreros:
        'Casi todos: fedora, pamela, boina o sombrero de paja. Ajusta el ala a tu estatura: las alas muy anchas piden una figura con presencia.',
      peinados:
        'Admite flequillos, melenas y cortes cortos. Solo vigila que mucho volumen en la coronilla no la alargue de más.',
    },
    redonda: {
      objetivo:
        'Alargar y añadir algún ángulo. Todo lo que dibuje líneas verticales o diagonales hace que se vea más larga.',
      dibujo: { escote: 'pico', pendientes: 'largo', gafas: 'cuadradas' },
      escotes:
        'El escote en pico es el aliado: crea una línea vertical que alarga. También los cuellos abiertos y las camisas desabrochadas. Los cuellos redondos y cerrados, pegados a la barbilla, repiten la curva.',
      pendientes:
        'Largos, lineales o con formas geométricas que caigan en vertical. Los aros grandes y los botones muy redondos repiten la forma de la cara.',
      gafas:
        'Angulosas: rectangulares, cuadradas u ojo de gato marcado, algo más anchas que la cara. Las monturas redondas y pequeñas la redondean aún más.',
      sombreros:
        'Copa alta y ala con algo de estructura, como el fedora, llevados un poco ladeados. Los gorros redondos y ceñidos subrayan la redondez.',
      peinados:
        'Volumen en la coronilla, raya al lado y largos por debajo de la barbilla, con capas que enmarquen. Un flequillo recto y espeso y el volumen a la altura de las mejillas la ensanchan.',
    },
    cuadrada: {
      objetivo:
        'Suavizar los ángulos de la mandíbula y la frente. Las curvas cerca de la cara equilibran las líneas rectas.',
      dibujo: { escote: 'redondo', pendientes: 'aro', gafas: 'redondas' },
      escotes:
        'Redondos, en U, drapeados o de corazón: su curva contrasta con la mandíbula. El escote cuadrado repite los ángulos.',
      pendientes:
        'Aros, lágrimas y piezas con curvas. Los pendientes cuadrados o muy angulosos insisten en la línea de la mandíbula.',
      gafas:
        'Redondas, ovaladas o de aviador. Las rectangulares de líneas rectas endurecen los rasgos.',
      sombreros:
        'Copas redondeadas y alas suaves: pamelas, sombreros de ala flexible o una boina ladeada.',
      peinados:
        'Ondas, capas suaves a la altura de la mandíbula, raya al lado y flequillo ladeado o abierto en cortina. Una melena recta que termina justo en la mandíbula la marca más.',
    },
    alargada: {
      objetivo:
        'Acortar y dar anchura. Las líneas horizontales y el volumen a los lados equilibran el largo.',
      dibujo: { escote: 'barco', pendientes: 'boton', gafas: 'cuadradas' },
      escotes:
        'Barco, cuadrado, redondo o cuellos vueltos: las líneas horizontales acortan. Los escotes en pico muy profundos alargan todavía más.',
      pendientes:
        'Botones, aros medianos o piezas que ensanchen a la altura del lóbulo. Los muy largos y finos prolongan la línea vertical.',
      gafas:
        'Grandes y con altura, de montura gruesa o con la pieza del puente baja: cortan el largo de la cara. Cuadradas u ovaladas amplias.',
      sombreros:
        'Ala ancha y copa baja: pamelas y sombreros de paja amplios. Las copas altas suman centímetros.',
      peinados:
        'Flequillo, recto o en cortina, que acorta la frente; volumen a los lados, ondas y medias melenas. El pelo muy largo y liso, y el volumen en la coronilla, la alargan.',
    },
    corazon: {
      objetivo:
        'Equilibrar una frente ancha con una barbilla fina: quitar peso arriba y añadir algo de anchura abajo.',
      dibujo: { escote: 'barco', pendientes: 'lagrima', gafas: 'ovaladas' },
      escotes:
        'Escotes en U, cuadrados o barco suaves, que dan anchura a la parte baja. El pico funciona si no es muy profundo, porque repite la barbilla.',
      pendientes:
        'Lágrimas, triángulos con la base abajo y pendientes que se ensanchan al caer: llenan el espacio junto a la barbilla.',
      gafas:
        'Ovaladas, redondas, al aire o con la parte de abajo marcada. Las monturas pesadas arriba y el ojo de gato exagerado ensanchan la frente.',
      sombreros:
        'Ala media y copas no muy anchas; una boina o un sombrero de ala flexible. Evita los que añaden mucho volumen arriba.',
      peinados:
        'Volumen de la barbilla para abajo, flequillo ladeado o en cortina que reduce la frente y medias melenas con ondas en las puntas. El volumen en las sienes la ensancha arriba.',
    },
    diamante: {
      objetivo:
        'Suavizar los pómulos y dar anchura a la frente y a la barbilla, que son las partes estrechas.',
      dibujo: { escote: 'redondo', pendientes: 'lagrima', gafas: 'ojo-de-gato' },
      escotes:
        'Redondos, en U o drapeados, que suavizan; también el escote corazón. Los escotes muy cerrados y altos estrechan la barbilla.',
      pendientes:
        'Lágrimas, aros pequeños y piezas que se ensanchan abajo, junto a la barbilla. Evita los muy anchos a la altura de los pómulos.',
      gafas:
        'Ojo de gato y monturas con la parte de arriba marcada, que ensanchan la frente; también ovaladas sin aristas.',
      sombreros:
        'Fedoras y boinas, y sombreros que cubran un poco la frente para que se vea más amplia.',
      peinados:
        'Flequillo, que da anchura a la frente, y volumen a la altura de la barbilla. El volumen justo en los pómulos los marca más.',
    },
    triangular: {
      objetivo:
        'Dar anchura a la parte de arriba y suavizar una mandíbula que es la parte más ancha.',
      dibujo: { escote: 'barco', pendientes: 'boton', gafas: 'ojo-de-gato' },
      escotes:
        'Barco, hombros descubiertos o cuellos con detalle arriba: amplían la línea de los hombros y equilibran la mandíbula.',
      pendientes:
        'Botones, pendientes pequeños o estrechos que no ensanchen abajo. Los que se abren al caer suman anchura junto a la mandíbula.',
      gafas:
        'Con peso arriba: ojo de gato, monturas con la ceja marcada o aviador. Ensanchan la frente.',
      sombreros: 'Con volumen arriba y ala amplia: boinas con cuerpo, pamelas.',
      peinados:
        'Volumen en la coronilla y las sienes, flequillo y capas en la parte alta. Las melenas que terminan con volumen en la mandíbula la ensanchan.',
    },
  } satisfies Record<
    FormaCara,
    {
      objetivo: string;
      dibujo: { escote: Escote; pendientes: Pendiente; gafas: Gafas };
      escotes: string;
      pendientes: string;
      gafas: string;
      sombreros: string;
      peinados: string;
    }
  >,
  /** Frases que explican el resultado del test de forma de cara. */
  motivosCara: (forma: FormaCara, m: MedidasCara): string[] => {
    const largo = m.largo / m.pomulos;
    const menton = {
      redondeado: 'La mandíbula y la barbilla son suaves y redondeadas.',
      anguloso: 'La mandíbula y la barbilla tienen ángulos marcados.',
      puntiagudo: 'La barbilla termina en punta.',
    }[m.menton];
    switch (forma) {
      case 'alargada':
        return [
          `El largo de tu cara es ${veces(largo)} veces el ancho de los pómulos (1,5 o más): es claramente más larga que ancha.`,
        ];
      case 'diamante':
        return [
          `Los pómulos son la parte más ancha: un ${porCiento(m.pomulos / m.frente)} más que la frente y un ${porCiento(m.pomulos / m.mandibula)} más que la mandíbula.`,
          menton,
        ];
      case 'corazon':
        return [
          `La frente es un ${porCiento(m.frente / m.mandibula)} más ancha que la mandíbula, que se estrecha hacia la barbilla.`,
          menton,
        ];
      case 'triangular':
        return [
          `La mandíbula es un ${porCiento(m.mandibula / m.frente)} más ancha que la frente.`,
          menton,
        ];
      default: {
        const anchos = [m.frente, m.pomulos, m.mandibula];
        const iguales = Math.max(...anchos) / Math.min(...anchos) <= 1.1;
        return iguales
          ? [
              'Frente, pómulos y mandíbula miden casi lo mismo: menos de un 10 % de diferencia.',
              largo < 1.25
                ? `Tu cara es casi tan ancha como larga: el largo es ${veces(largo)} veces el ancho de los pómulos.`
                : `Tu cara es más larga que ancha (${veces(largo)} veces el ancho de los pómulos), sin llegar a alargada.`,
              menton,
            ]
          : [
              `Los anchos se estrechan con suavidad de los pómulos a la barbilla, sin una zona que domine, y el largo es ${veces(largo)} veces el ancho de los pómulos.`,
              menton,
            ];
      }
    }
  },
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
