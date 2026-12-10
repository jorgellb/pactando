// Textos de las herramientas y gráficos de «Estilo personal», por idioma. Fase 1: solo `es`;
// los demás idiomas caen en el español hasta que exista su traducción.
import type { Idioma } from '../i18n/idiomas.ts';
import type { SubtipoId } from './paletas.ts';
import type { Escote, Gafas, Pendiente } from './figurin/prendas.ts';
import type { Armonia } from './armonias.ts';
import type { CorteId, Textura } from './pelo.ts';
import type { FormaCara, MedidasCara } from './test-cara.ts';
import type { MedidasCuerpo, Silueta } from './test-cuerpo.ts';
import type { PreguntaColorId } from './test-color.ts';

const veces = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
const porCiento = (r: number) => `${Math.round((r - 1) * 100)} %`;
/** Diferencia entre dos medidas, en tanto por ciento de la segunda. */
const pct = (a: number, b: number) => `${Math.round(Math.abs(a / b - 1) * 100)} %`;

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
      'Escala de once tonos de piel, del más claro al más profundo, cada uno con subtono cálido, frío, neutro y oliva.',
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
  probador: {
    titulo: 'El probador',
    entradilla:
      'Elige piel, ojos, pelo, corte, forma de cara y tela, y mira cómo cambia el conjunto. Es un dibujo, no una foto: sirve para entender, no para juzgarte.',
    retrato: 'Retrato de una mujer frente a un espejo de ratán, con una tela sobre los hombros',
    pestanas: { piel: 'Piel', pelo: 'Pelo', cara: 'Cara', tela: 'Tela' },
    tono: 'Tono de piel',
    subtono: 'Subtono',
    ojos: 'Ojos',
    colorPelo: 'Color de pelo',
    corte: 'Corte',
    forma: 'Forma de cara',
    paleta: 'Paleta',
    color: 'Color de la tela',
    comparar: 'Comparar dos telas',
    lado: 'Estás eligiendo la tela',
    izquierda: 'de la izquierda',
    derecha: 'de la derecha',
    divisor: 'Mueve el divisor para comparar las dos telas',
    tuColor: 'De tu paleta',
    lejos: 'Mejor lejos de la cara',
    pausar: 'Pausar',
    seguir: 'Seguir',
    recorridoAria: 'El retrato cambia solo cada pocos segundos',
    cuello: 'Cuello de la prenda',
    pendientes: 'Pendientes',
    gafas: 'Gafas',
    nombresCuello: {
      drapeado: 'Drapeado',
      redondo: 'Redondo',
      pico: 'En pico',
      barco: 'Barco',
      cuadrado: 'Cuadrado',
      alto: 'Alto',
    },
    nombresPendientes: {
      ninguno: 'Sin pendientes',
      boton: 'Botón',
      aro: 'Aro',
      lagrima: 'Lágrima',
      largo: 'Largos',
      geometrico: 'Geométricos',
    },
    nombresGafas: {
      ninguna: 'Sin gafas',
      redondas: 'Redondas',
      ovaladas: 'Ovaladas',
      cuadradas: 'Cuadradas',
      'ojo-de-gato': 'Ojo de gato',
      aviador: 'Aviador',
    },
    favorecen: 'Lo que favorece a esta cara',
    favorecenPista:
      'Pone el escote, los pendientes y las gafas que la guía de forma de cara propone para ella. Los pendientes solo se ven si el peinado deja las orejas a la vista.',
    llevar: 'Llevar paleta y cara a mi ficha',
    llevado: (paleta: string, cara: string) =>
      `Guardado en tu ficha: paleta ${paleta} y cara ${cara}.`,
  },
  flor: {
    titulo: 'La flor de las estaciones',
    ayuda:
      'Cada pétalo es una paleta, rayado con sus colores. Las vecinas comparten rasgo: se tocan las dos claras, las dos frías, las dos profundas y las dos cálidas.',
    probar: 'Probarla en el espejo',
    guia: 'Leer la guía de colorimetría',
  },
  comprobador: {
    paleta: 'Tu paleta',
    sinPaleta: 'Elige tu paleta',
    deFicha: 'De tu ficha',
    modos: { foto: 'Foto de la prenda', cuentagotas: 'Cuentagotas', mano: 'Elegir a mano' },
    foto: 'Hacer o subir una foto',
    otraFoto: 'Otra foto',
    fotoAyuda:
      'Toca la prenda en la foto, en una zona sin brillos ni sombras. La foto no sale de tu dispositivo: no se sube a ningún sitio.',
    cuentagotas: 'Coger un color de la pantalla',
    cuentagotasAyuda:
      'Coge el color de cualquier cosa que tengas en pantalla, por ejemplo la foto de una prenda en una tienda en línea.',
    sinCuentagotas: 'Tu navegador no tiene cuentagotas: usa una foto o elige el color a mano.',
    hex: 'Código del color',
    hexError: 'Escribe un código como #a0522d.',
    elegido: 'El color elegido',
    veredictos: {
      dentro: 'Está en tu paleta',
      cerca: 'Se parece a tu paleta',
      lejos: 'Mejor lejos de la cara',
      fuera: 'No es de tu paleta',
    },
    explicaciones: {
      dentro: (c: string) =>
        `Es casi igual que «${c}», uno de tus colores. Pruébatelo cerca de la cara.`,
      cerca: (c: string) =>
        `Recuerda a «${c}», pero no es igual. Pruébatelo junto a la cara con buena luz: puede funcionar.`,
      lejos: (c: string) =>
        `Se parece a «${c}», uno de los colores que suelen ir mejor lejos de la cara: en pantalones, faldas, bolsos o zapatos.`,
      fuera: (c: string) =>
        `No se parece a ninguno de tus colores; el más cercano es «${c}». Si te gusta, llévalo lejos de la cara o como detalle pequeño.`,
    },
    parecidos: 'Los colores de tu paleta más parecidos',
    otrasPaletas: 'También encaja en',
    ninguna: 'No encaja de lleno en ninguna paleta: es un color difícil de clasificar.',
    recientes: 'Colores que has comprobado',
    vaciar: 'Vaciar',
    aviso:
      'Es una orientación: la luz de la tienda, la pantalla y la cámara cambian los colores. La prueba buena sigue siendo la tela junto a la cara, con luz de día.',
    zona: (x: number, y: number) => `Zona elegida en el ${x} % del ancho y el ${y} % del alto`,
    fotoAlt: 'Foto de la prenda; toca para coger su color',
  },
  armario: {
    paleta: 'Paleta',
    silueta: 'Silueta',
    sinSilueta: 'Sin elegir',
    deFicha: 'Tomadas de tu ficha',
    zonas: {
      base: { titulo: 'La base', pista: 'Neutros que combinan con todo: el 60 % del armario.' },
      color: { titulo: 'El color', pista: 'Tus colores, para llevar cerca de la cara: el 30 %.' },
      acento: { titulo: 'Los acentos', pista: 'Detalles que rematan: el 10 %.' },
    },
    tengo: 'Ya lo tengo',
    progreso: (n: number, total: number) => `Tienes ${n} de ${total} prendas`,
    falta: (n: number) => (n === 0 ? '¡Tu cápsula está completa!' : `Te faltan ${n}.`),
    conjuntos: 'Conjuntos con tu cápsula',
    conjuntosPista:
      'Cada conjunto sigue la regla 60-30-10: un neutro de base, una prenda de color y un acento.',
    anterior: 'Conjunto anterior',
    siguiente: 'Otro conjunto',
    conjunto: (base: string, principal: string, acento: string) =>
      `${base}, con ${principal.charAt(0).toLowerCase()}${principal.slice(1)} y ${acento.charAt(0).toLowerCase()}${acento.slice(1)}.`,
    prendaEn: (prenda: string, color: string) => `${prenda} en ${color.toLowerCase()}`,
    figura: 'Figura vestida con el conjunto: base, prenda de color y acento',
    numero: (i: number, n: number) => `${i} de ${n}`,
    guardado: 'Tu lista se guarda solo en este navegador.',
    borrar: 'Desmarcar todo',
  },
  paginaPaleta: {
    titulo: (nombre: string) => `Paleta ${nombre}: colores, combinaciones y armario`,
    descripcion: (nombre: string, frase: string) =>
      `La paleta ${nombre} de colorimetría: ${frase.charAt(0).toLowerCase()}${frase.slice(1)} Sus colores, neutros, metales, maquillaje, tonos de pelo y un armario cápsula.`,
    espejo: 'Pruébala en el espejo',
    espejoPista:
      'El retrato lleva un color de la paleta a la izquierda y uno de los de «mejor lejos» a la derecha. Cambia la piel, el pelo o la tela.',
    maquillaje: 'Tonos para el maquillaje',
    maquillajePista:
      'Son colores de la paleta que puedes buscar en un labial, un colorete o una sombra; no son productos concretos.',
    partes: { labios: 'Labios', colorete: 'Colorete', ojos: 'Ojos' },
    pelo: 'Tonos de pelo',
    peloPista: 'Si te tiñes o te haces mechas, estos tonos suelen acompañar a la paleta.',
    capsula: 'Su armario cápsula',
    capsulaPista:
      'Dieciocho prendas básicas en los colores de la paleta: siete neutros de base, cinco de color y seis acentos.',
    montar: 'Montar tu armario cápsula',
    comprobar: '¿Me favorece este color?',
    comprobarPista:
      'Comprueba si una prenda encaja en esta paleta, con una foto o eligiendo el color.',
    vecinas: 'Paletas vecinas',
    vecinasPista:
      'Si dudas entre dos, mira sus vecinas: comparten un rasgo y a menudo la diferencia está en un solo matiz.',
    descubrir: '¿No sabes cuál es la tuya? Haz el test de colorimetría',
    verPaleta: 'Ver la paleta completa',
  },
  carta: {
    paleta: 'Paleta',
    forma: 'Forma de cara',
    silueta: 'Silueta',
    sinElegir: 'Sin elegir',
    deFicha: 'Datos de tu ficha de estilo.',
    compartida: 'Es la carta que te han compartido. Puedes cambiarla y guardar la tuya.',
    vacia: 'Tu ficha está vacía: elige tus datos aquí o haz los tests para completarla.',
    descargar: 'Descargar imagen',
    compartir: 'Compartir',
    imprimir: 'Imprimir',
    guardar: 'Guardar en mi ficha',
    guardada: 'Guardado en tu ficha.',
    bolsillo: 'Carta de bolsillo',
    bolsilloPista:
      'Del tamaño de una tarjeta de crédito: imprímela y llévala en la cartera para ir de compras.',
    archivo: 'carta-de-estilo.png',
    textoCompartir: 'Mi carta de estilo, de Pactando con la Moda',
    error: 'No se ha podido crear la imagen en este navegador. Prueba a imprimirla.',
  },
  siguientes: {
    titulo: 'Y ahora',
    verPaleta: 'Ver la paleta completa',
    espejo: 'Pruébala en el espejo',
    capsula: 'Su armario cápsula',
    probador: 'Pruébalo en el probador, con complementos',
    capsulaSilueta: 'Tu armario cápsula, con cortes para tu silueta',
  },
  fotoTela: {
    elegir: 'Elegir una foto',
    otra: 'Cambiar de foto',
    quitar: 'Quitar la foto',
    privacidad:
      'La foto se queda en tu dispositivo: no se sube a ningún sitio ni se guarda. Al cerrar o recargar la página, desaparece.',
    vacio:
      'Elige una foto tuya de frente, con la cara y el cuello a la vista. Puedes hacerla ahora con la cámara.',
    noImagen:
      'Ese archivo no es una imagen que el navegador pueda abrir. Prueba con una foto JPG o PNG.',
    izquierda: 'Tela de la izquierda',
    derecha: 'Tela de la derecha',
    paleta: 'Paleta',
    color: 'Color',
    deFicha: 'de tu ficha',
    unaSola: 'Una sola tela',
    capucha: 'Tapar el pelo con una capucha gris',
    colocar: 'Colocar la tela',
    colocarPista:
      'Arrastra sobre la foto para llevar la tela bajo tu barbilla, o usa estos controles.',
    horizontal: 'A los lados',
    altura: 'Altura (barbilla)',
    anchura: 'Ancho de hombros',
    separacion: 'Separación entre telas',
    consejosTitulo: 'Cómo sacarle partido',
    consejos: [
      'Luz de día, de frente y cerca de una ventana. Sin flash ni bombillas amarillas.',
      'Sin maquillaje o con muy poco, y el pelo recogido (o pon la capucha gris).',
      'Mira tu cara, no la tela: ¿la piel se ve más uniforme y las ojeras más suaves, o la tela se ve antes que tú?',
      'Compara siempre de dos en dos y cambia de lado las telas: el ojo se acostumbra al primer color.',
      'La cámara y la pantalla cambian los colores. Tómalo como una pista, no como un diagnóstico.',
    ],
    estado: (a: string, b: string | null) =>
      b ? `A la izquierda, ${a}; a la derecha, ${b}.` : `Tela: ${a}.`,
  },
  test: {
    titulo: 'Test: ¿cuál es tu paleta?',
    intro:
      'Responde con luz natural, sin maquillaje y pensando en tu color de pelo natural. Si una pregunta no la tienes clara, sáltala.',
    progreso: (n: number, total: number, minimo: number) =>
      n >= minimo
        ? `Has respondido ${n} de ${total}.`
        : `Has respondido ${n} de ${total}. Responde al menos ${minimo} para ver tu resultado.`,
    /** Hay bastantes respuestas, pero ninguna de algún bloque (p. ej. «5–6»). */
    faltaBloque: (n: number, total: number, bloques: string[]) =>
      `Has respondido ${n} de ${total}. Para ver tu resultado, contesta también al menos una de las preguntas ${bloques.join(' y una de las ')}.`,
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
  /** Llamada a una guía desde un tema de la revista. */
  llamadaTema: { eyebrow: 'Guía de estilo personal', leer: 'Leer la guía' },
  /** Bloque «Pruébalo tú» al pie de un artículo de la revista. */
  pruebalo: {
    titulo: 'Pruébalo tú',
    pista: 'Lo que cuenta este artículo, aplicado a ti, en el apartado de Estilo personal.',
    guia: 'Guía',
    herramienta: 'Herramienta',
    leer: 'Leer la guía',
    abrir: 'Abrir',
  },
  /** Artículos de la revista que llevan a una guía, una herramienta o una paleta. */
  enLaRevista: {
    titulo: 'En la revista',
    pista: 'Artículos de Pactando con la Moda que llevan a esto.',
  },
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
      errorEncajan:
        'Estas medidas no encajan entre sí: comprueba que cada una está en su casilla. El largo suele ser la mayor, y las tres anchuras se parecen bastante.',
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
  /** Cuerpo y proporciones: siluetas, cómo medirse, test, gráficos y notas de altura. */
  cuerpo: {
    nombres: {
      A: 'Silueta A',
      V: 'Silueta V',
      H: 'Silueta H',
      X: 'Silueta X',
      O: 'Silueta O',
    } satisfies Record<Silueta, string>,
    rasgo: {
      A: 'La cadera es más ancha que el pecho y los hombros.',
      V: 'Los hombros y el pecho son más anchos que la cadera.',
      H: 'Pecho, cintura y cadera siguen una línea bastante recta.',
      X: 'Pecho y cadera parecidos, con la cintura marcada.',
      O: 'El volumen se concentra en el centro; la cintura apenas se marca.',
    } satisfies Record<Silueta, string>,
    medidas: { busto: 'Pecho', cintura: 'Cintura', cadera: 'Cadera' },
    opcionales: { altura: 'Altura', entrepierna: 'Entrepierna' },
    unidad: 'cm',
    siluetasTitulo: 'Las cinco siluetas, con sus medidas',
    siluetasLeyenda:
      'Los dibujos guardan la proporción de las medidas que los acompañan, las mismas que usa el test. Son contornos orientativos en centímetros.',
    pasos: [
      {
        medida: 'Pecho',
        texto:
          'Contorno por la parte más saliente del pecho, con la cinta horizontal y sin apretar, con un sujetador sin relleno o sin él.',
      },
      {
        medida: 'Cintura',
        texto:
          'Contorno por la parte más estrecha del tronco, que suele quedar un poco por encima del ombligo. No metas tripa: respira con normalidad.',
      },
      {
        medida: 'Cadera',
        texto: 'Contorno por la parte más ancha de las caderas y los glúteos, con los pies juntos.',
      },
      {
        medida: 'Altura',
        texto:
          'Descalza, de espaldas a una pared, con la cabeza recta. Marca la altura con un libro apoyado plano sobre la cabeza.',
      },
      {
        medida: 'Entrepierna',
        texto:
          'Descalza, de la entrepierna al suelo, por la cara interior de la pierna. Ayuda sujetar un libro entre las piernas, de canto contra la pared, y medir hasta su borde de arriba.',
      },
    ],
    medirTitulo: 'Dónde medir',
    medirNota:
      'Mide sobre ropa fina o sin ropa, delante de un espejo para ver que la cinta está horizontal. Lo que cuenta es la proporción entre las medidas, no su valor.',
    linea: {
      titulo: 'Una línea vertical que alarga',
      alt: 'Animación: una figura con camiseta coral y pantalón índigo pasa a vestir todo de índigo con una chaqueta larga abierta en coral, que dibuja una franja vertical en el centro.',
      corta: 'el corte de color parte la figura',
      alarga: 'la columna de color la alarga',
      pie: 'Un mismo color de arriba abajo, o una chaqueta larga abierta, crea una línea vertical continua: la vista la recorre entera y la figura se ve más larga.',
    },
    cortes: {
      titulo: 'Dónde cae el cambio de color',
      alt: 'Animación: en una figura con la parte de arriba coral y la de abajo índigo, el cambio de color sube de la cadera a la cintura, y la parte índigo, la de las piernas, se alarga.',
      pie: 'Cuando el cambio de color sube de la cadera a la cintura, las piernas parecen empezar más arriba. Es el efecto del tiro alto y de remeter la parte de arriba.',
    },
    test: {
      titulo: 'Test: ¿cuál es tu silueta?',
      intro:
        'Escribe tus contornos de pecho, cintura y cadera en centímetros (por ejemplo, 92,5). Si añades tu altura, y tu entrepierna si la sabes, verás también notas de proporción.',
      opcionalTitulo: 'Opcional: altura y entrepierna',
      ver: 'Ver mi silueta',
      error:
        'Revisa las medidas: escribe pecho, cintura y cadera en centímetros, entre 40 y 200. La altura va entre 120 y 220 cm, y la entrepierna tiene que ser menor que tu altura.',
      errorEncajan:
        'Estos contornos no encajan entre sí: uno es más del doble que otro. Comprueba que cada medida está en su casilla.',
      resultado: (nombre: string) => `Tu silueta probable: ${nombre}`,
      porque: 'Por qué',
      orientativo:
        'Es una orientación, no un veredicto. El cuerpo no es una letra: úsala para entender proporciones y quédate con lo que te haga sentir bien.',
      repetir: 'Repetir el test',
      recomendaciones: 'Ideas para equilibrar',
      alturaTitulo: 'Tu altura y tu proporción',
      tacones: 'Guía de tipos de tacones',
    },
    aspectos: {
      arriba: 'Arriba',
      abajo: 'Abajo',
      vestidos: 'Vestidos',
      tejidos: 'Tejidos y estampados',
      destacar: 'Si quieres destacar',
    },
    dibujo: (nombre: string) => `${nombre}: figura con cotas de pecho, cintura y cadera.`,
  },

  /** Notas por altura y por proporción entre piernas y torso. */
  notasAltura: {
    baja: 'Mides menos de 1,60 m. Las líneas verticales son tus aliadas: un solo color de arriba abajo, una chaqueta larga abierta, escotes en pico, rayas verticales. El tiro alto y las faldas que dejan ver la rodilla o el tobillo alargan la pierna; también un zapato de tu tono de piel o del color del pantalón. Las prendas muy largas y anchas, o con muchos cortes horizontales, pueden partir la figura.',
    media:
      'Tu altura está en la media, así que la proporción entre piernas y torso pesa más que los centímetros. Si la añades, verás también esa nota.',
    alta: 'Mides 1,75 m o más. Puedes llevar sin problema lo que parte la figura: cortes de color, cinturones anchos, capas, faldas largas y vuelos amplios. Las prendas maxi te sientan de forma natural, y los zapatos planos no te restan nada.',
    proporcion: {
      'piernas-largas':
        'Tus piernas son largas respecto al torso. Puedes llevar las prendas de arriba por fuera, tiros medios y cinturones a la cadera; los tiros muy altos acortan un torso que ya es breve.',
      equilibrada:
        'Tu torso y tus piernas están equilibrados: puedes jugar con tiros altos, medios y largos según el efecto que busques.',
      'torso-largo':
        'Tu torso es largo respecto a las piernas. Los tiros altos, remeter la parte de arriba y los cinturones a la altura de la cintura alargan la pierna; los tacones o las plataformas, también.',
    },
  },

  /**
   * Ideas por silueta. Hablan de equilibrio y de lo que una quiera destacar, nunca de
   * esconder: cada apartado explica qué efecto tiene cada prenda.
   */
  recomendacionesCuerpo: {
    A: {
      objetivo:
        'Llevar algo de atención y volumen arriba para equilibrar una cadera que es la parte más ancha, y lucir una cintura que suele estar bien marcada.',
      arriba:
        'Escotes barco, cuadrados o con detalles en los hombros; mangas con algo de volumen; estampados y colores claros arriba. Las chaquetas cortas, a la cintura, marcan la parte más estrecha.',
      abajo:
        'Faldas en A, de vuelo suave o midi, y pantalones rectos o de pierna ancha que caigan desde la cadera. Los colores lisos y algo más oscuros abajo equilibran.',
      vestidos:
        'Los de cintura marcada y falda en A o evasé, y los cruzados. Los muy ceñidos en la cadera llevan toda la atención abajo.',
      tejidos:
        'Tejidos con caída abajo (gasa, punto fluido, lino lavado) y texturas o estampados arriba, donde quieres atraer la mirada.',
      destacar:
        'Si te gustan tus caderas, lúcelas: vestidos ceñidos, faldas lápiz o pantalones pitillo con una parte de arriba sencilla.',
    },
    V: {
      objetivo:
        'Dar algo de volumen abajo para equilibrar unos hombros o un pecho más anchos que la cadera, y suavizar la línea de los hombros.',
      arriba:
        'Escotes en pico o en U, que estrechan visualmente los hombros; tirantes cruzados en la nuca; mangas raglán o sin hombreras. Colores lisos arriba.',
      abajo:
        'Faldas con vuelo, plisadas o en A, pantalones de pierna ancha, palazzo o con bolsillos y detalles en la cadera. Abajo pueden ir los estampados y los colores claros.',
      vestidos:
        'Los de falda con vuelo y escote en pico, los de cintura baja o los que tienen el detalle en la falda.',
      tejidos:
        'Tejidos con cuerpo abajo (denim, lino grueso, pana) y fluidos arriba. Los estampados grandes funcionan de cintura para abajo.',
      destacar:
        'Si te gusta tu espalda o tus hombros, enséñalos: escotes en la espalda, hombros descubiertos o tirantes finos.',
    },
    H: {
      objetivo:
        'Crear curvas o marcar una cintura poco definida, si te apetece; o aprovechar la línea recta, que favorece las prendas de corte limpio.',
      arriba:
        'Blusas con peplum, chaquetas que se ciñen a la cintura, cruzados y cinturones. Los escotes con detalle (volantes, lazadas) añaden curva arriba.',
      abajo:
        'Faldas con vuelo o plisadas, pantalones con pinzas o de pierna ancha que dan forma a la cadera.',
      vestidos:
        'Cruzados, con cinturón o fruncidos en la cintura; también los camiseros rectos y los de corte lencero, que lucen la línea recta.',
      tejidos:
        'Texturas y volúmenes: volantes, crochet, plisados. Los tejidos con cuerpo dan forma donde quieras.',
      destacar:
        'Tus piernas y tus brazos suelen ser un buen punto de atención: minifaldas, shorts, tirantes o prendas sin mangas.',
    },
    X: {
      objetivo:
        'Acompañar unas curvas equilibradas: lo que sigue la línea del cuerpo y marca la cintura suele funcionar.',
      arriba:
        'Prendas que se ajustan a la cintura o se remeten; cruzados, escotes en pico o corazón; chaquetas entalladas.',
      abajo:
        'Faldas lápiz, de tubo o midi con vuelo suave, y pantalones de tiro alto, rectos o acampanados.',
      vestidos: 'Los cruzados, los entallados con cinturón y los de punto que siguen la figura.',
      tejidos:
        'Tejidos con caída que siguen la forma: punto, crepé, satén, gasa con forro. Las prendas muy rígidas o muy amplias borran la cintura.',
      destacar:
        'Si prefieres un aire más suelto, combina una prenda amplia con otra ajustada, o marca la cintura con un cinturón sobre un vestido holgado.',
    },
    O: {
      objetivo:
        'Crear líneas verticales y llevar la atención hacia arriba (el escote, la cara) o hacia las piernas, que suelen ser estilizadas.',
      arriba:
        'Escotes en pico o abiertos, cuellos camiseros, prendas con caída que no se ciñen en el centro, chaquetas largas y abiertas.',
      abajo:
        'Pantalones rectos o de pierna ancha, faldas rectas o en A hasta la rodilla o midi, que lucen las piernas.',
      vestidos:
        'Los de corte imperio, los camiseros sueltos, los evasé y los de cuello en pico con caída.',
      tejidos:
        'Tejidos fluidos que caen sin marcar (viscosa, seda, punto fino) y estampados pequeños o medianos. Las rayas verticales y los conjuntos de un solo color alargan.',
      destacar:
        'Si te gustan tus piernas, enséñalas con faldas por encima de la rodilla; si te gusta tu escote, enmárcalo con un collar largo.',
    },
  } satisfies Record<
    Silueta,
    {
      objetivo: string;
      arriba: string;
      abajo: string;
      vestidos: string;
      tejidos: string;
      destacar: string;
    }
  >,
  /** Bloque de la portada de la revista que presenta el apartado (solo en español). */
  inicio: {
    titulo: 'Qué te <span class="italica-wonk text-ciruela">favorece</span>, y por qué',
    texto:
      'Cinco guías con su test para conocer tu paleta de color, la forma de tu cara y tus proporciones, elegir corte de pelo y combinar colores. Lo que descubras se queda en tu ficha de estilo.',
    empezar: 'Empezar por la colorimetría',
    ver: 'Ver las cinco guías',
    guiasAria: 'Guías de estilo personal',
  },

  /** Ficha de estilo: guardar desde los tests y la portada. */
  ficha: {
    guardar: 'Guardar en mi ficha',
    guardado: (que: string) => `${que} está guardada en tu ficha.`,
    verFicha: 'Ver mi ficha',
    noGuardado:
      'No se ha podido guardar: tu navegador no deja usar el almacenamiento local en esta página.',
    titulo: 'Tu ficha de estilo',
    intro:
      'Guarda aquí lo que descubras en cada test. Se queda en tu navegador, solo para ti, y puedes compartirla con un enlace.',
    vacia: 'Tu ficha está vacía. Empieza por la colorimetría: es la base de casi todo lo demás.',
    empezar: 'Empezar por la colorimetría',
    compartida: 'Esta es la ficha que te han compartido.',
    empezarMia: 'Empezar la mía',
    apartados: {
      subtipo: {
        titulo: 'Tu paleta',
        falta: 'Aún no sabes tu paleta.',
        test: 'Hacer el test de color',
      },
      forma: {
        titulo: 'Tu forma de cara',
        falta: 'Aún no sabes tu forma de cara.',
        test: 'Hacer el test de cara',
      },
      silueta: {
        titulo: 'Tu silueta',
        falta: 'Aún no sabes tu silueta.',
        test: 'Hacer el test de silueta',
      },
    },
    leerAhora: 'Qué leer ahora',
    siguientes: {
      subtipo: 'Colores para tu pelo y para combinar',
      forma: 'Cortes de pelo para tu cara',
      silueta: 'Ideas para tu silueta',
    },
    compartir: 'Compartir mi ficha',
    copiado: 'Enlace copiado. Pégalo donde quieras.',
    copiarManual: 'Copia este enlace:',
    borrar: 'Borrar mi ficha',
    borrada: 'Tu ficha se ha borrado.',
    actualizada: (fecha: string) => `Guardada por última vez el ${fecha}.`,
  },

  /** Combinar colores: círculo, armonías, 60-30-10, estampados y herramienta. */
  combinar: {
    armonias: {
      monocromatica: {
        nombre: 'Monocromática',
        descripcion:
          'Un solo color en varias luces, del más claro al más oscuro. Es elegante y alarga la figura.',
      },
      analoga: {
        nombre: 'Análoga',
        descripcion:
          'Colores vecinos en el círculo. Combinan sin esfuerzo y dan un aire tranquilo.',
      },
      complementaria: {
        nombre: 'Complementaria',
        descripcion:
          'Dos colores opuestos, el máximo contraste. Funciona mejor con uno de protagonista y un neutro que los calme.',
      },
      triada: {
        nombre: 'Tríada',
        descripcion:
          'Tres colores a la misma distancia en el círculo. Alegre y equilibrada si uno manda y los otros acompañan.',
      },
    } satisfies Record<Armonia, { nombre: string; descripcion: string }>,
    circuloTitulo: 'El círculo cromático de doce tonos',
    circuloLeyenda:
      'Los tonos van del rojo, arriba, al frambuesa, en el sentido de las agujas del reloj. Los opuestos se miran de frente.',
    armoniasTitulo: 'Las cuatro armonías, sobre el círculo',
    armoniasBase: 'Partiendo del naranja',
    regla: {
      titulo: 'La regla 60-30-10',
      alt: 'Figura con un conjunto en tres colores: el principal en la parte de arriba y el pantalón, el secundario en una chaqueta larga abierta y el acento en el cinturón, el bolso y los zapatos.',
      partes: [
        { proporcion: 60, nombre: 'Principal', texto: 'La base: lo que más superficie ocupa.' },
        { proporcion: 30, nombre: 'Secundario', texto: 'Acompaña y da profundidad.' },
        { proporcion: 10, nombre: 'Acento', texto: 'Complementos y detalles que dan chispa.' },
      ],
      ejemplos: [
        { nombre: 'Tierra', colores: ['#e8dccb', '#a0522d', '#c9a227'] },
        { nombre: 'Mar', colores: ['#1f3a5f', '#e9e4da', '#c25a3a'] },
        { nombre: 'Bosque', colores: ['#3d4a2a', '#d9c7a7', '#7a2e3a'] },
      ],
    },
    estampados: {
      titulo: 'La escala de los estampados',
      leyenda:
        'Para mezclar estampados, cambia la escala y repite un color. Un grande, uno mediano y uno pequeño se distinguen; dos del mismo tamaño compiten.',
      escalas: { grande: 'Grande', mediano: 'Mediano', pequeno: 'Pequeño' },
      alt: 'Tres muestras de tela con el mismo color de fondo: flores grandes, rayas medianas y lunares pequeños.',
    },
    rueda: {
      titulo: 'Combina tus colores',
      intro:
        'Elige un color de partida y una armonía. Si eliges tu paleta, los colores se ajustan a los más cercanos de ella.',
      paleta: 'Tu paleta (opcional)',
      sinPaleta: 'Sin paleta: el círculo de doce tonos',
      base: 'Color de partida',
      armonia: 'Armonía',
      resultado: 'Tus tres colores',
      ajustados: (paleta: string) => `Ajustados a ${paleta.toLowerCase()}.`,
      alt: 'Figura vestida con los tres colores elegidos: el principal, el secundario y el acento.',
      anuncio: (armonia: string, colores: string) => `${armonia}: ${colores}.`,
      orientativo:
        'Las armonías son un punto de partida: la luz, el tejido y la cantidad de cada color cambian mucho el resultado.',
    },
  },

  /** Pelo: tonos por paleta, cortes, gráficos y recomendador. */
  pelo: {
    texturas: {
      liso: 'liso',
      ondulado: 'ondulado',
      rizado: 'rizado',
      afro: 'afro',
    } satisfies Record<Textura, string>,
    tonosTitulo: 'Tonos de pelo por paleta',
    tonosLeyenda:
      'Los tonos que suelen acompañar a cada paleta. El pelo oscuro natural cabe en todas: lo que cambia es el reflejo, dorado o cobrizo en las cálidas y ceniza, azulado o neutro en las frías.',
    cortesTitulo: 'Cortes por forma de cara',
    cortesLeyenda:
      'Tres cortes que suelen favorecer a cada forma, dibujados sobre ella, y los que suelen favorecerle menos.',
    mejorNo: 'Suelen favorecer menos',
    sirveEn: 'Para pelo',
    flequillo: {
      titulo: 'Flequillo y volumen cambian la proporción',
      repite: 'repite la forma',
      equilibra: 'la equilibra',
      casos: [
        {
          forma: 'alargada',
          antes: 'raya-lateral-larga',
          despues: 'flequillo-recto',
          alt: 'Animación: una cara alargada con el pelo largo y liso, con raya al lado, pasa a llevar flequillo recto, que corta la frente y la hace parecer más corta.',
          pie: 'Cara alargada: el flequillo recto corta la frente en horizontal y acorta la cara.',
        },
        {
          forma: 'redonda',
          antes: 'ondas-volumen-lateral',
          despues: 'pixie',
          alt: 'Animación: una cara redonda con ondas y volumen a los lados pasa a llevar un pixie con volumen arriba, que la alarga.',
          pie: 'Cara redonda: el volumen a los lados la ensancha; el volumen arriba, en la coronilla, la alarga.',
        },
      ] satisfies {
        forma: FormaCara;
        antes: CorteId;
        despues: CorteId;
        alt: string;
        pie: string;
      }[],
    },
    recomendador: {
      titulo: 'Tu pelo: tonos y cortes',
      intro: 'Elige tu paleta y tu forma de cara.',
      sinDatos: 'Si no las sabes, tienes un test en cada guía:',
      enlaces: { color: 'colorimetría', cara: 'forma de cara' },
      paleta: 'Tu paleta',
      forma: 'Tu forma de cara',
      elegir: 'Elige…',
      ver: 'Ver mis tonos y cortes',
      error: 'Elige al menos tu paleta o tu forma de cara.',
      tonos: (paleta: string) => `Tonos que suelen acompañar a ${paleta.toLowerCase()}`,
      cortes: (forma: string) => `Cortes que suelen favorecer a una cara ${forma.toLowerCase()}`,
      faltaSubtipo: 'Elige tu paleta para ver los tonos de pelo.',
      faltaForma: 'Elige tu forma de cara para ver los cortes.',
      verCorte: 'Ver el dibujo',
      orientativo:
        'Son orientaciones: tu peluquera ve tu pelo, su grosor y sus remolinos, y eso pesa tanto como la regla.',
      repetir: 'Cambiar mi elección',
    },
  },

  /** Cada corte: qué es y cómo se adapta a cada textura de pelo. */
  cortesPelo: {
    pixie: {
      descripcion:
        'Corto, con la nuca despejada y algo de altura en la coronilla. Deja el protagonismo a los ojos y los pómulos.',
      texturas:
        'En liso y ondulado se peina con textura para que no quede plano; en rizado y afro, un corte corto que respete el rizo da el volumen arriba de forma natural.',
    },
    'bob-corto': {
      descripcion:
        'Recto y a la altura de la mandíbula. Dibuja una línea horizontal justo donde termina la cara.',
      texturas:
        'Funciona mejor en liso y ondulado. En rizado el pelo encoge al secarse y queda más corto de lo previsto, así que se corta más largo.',
    },
    'bob-largo': {
      descripcion:
        'Entre la mandíbula y los hombros, a veces algo más largo delante. Versátil y fácil de llevar.',
      texturas:
        'En liso, ondulado y rizado. En rizado pide capas para que el volumen no se acumule abajo en forma de triángulo.',
    },
    'media-melena': {
      descripcion: 'A la altura de las clavículas, con capas que dan movimiento.',
      texturas:
        'Las capas aligeran el pelo ondulado y rizado; en liso fino, mejor pocas capas para no restarle cuerpo.',
    },
    'capas-largas': {
      descripcion:
        'Largo por debajo de los hombros, con capas que empiezan a la altura de la barbilla y enmarcan la cara.',
      texturas:
        'Sirve para todas las texturas. En rizado y afro, las capas reparten el volumen y ayudan a definir el rizo.',
    },
    'flequillo-cortina': {
      descripcion:
        'Flequillo abierto en el centro que cae hacia los lados, como una cortina. Suaviza la frente sin taparla del todo.',
      texturas:
        'En liso, ondulado y rizado. Con ondas o rizos se corta en seco y más largo, porque el pelo encoge.',
    },
    'flequillo-recto': {
      descripcion: 'Flequillo denso que llega a las cejas y corta la frente en horizontal.',
      texturas: 'Es el más exigente: queda mejor en pelo liso y pide un repaso cada pocas semanas.',
    },
    'raya-lateral-larga': {
      descripcion:
        'Largo con la raya a un lado, que dibuja una diagonal y da algo de volumen asimétrico.',
      texturas:
        'En liso y ondulado. Cambiar la raya de lado es la forma más sencilla de ganar volumen arriba.',
    },
    'ondas-volumen-lateral': {
      descripcion: 'Melena por la barbilla o el cuello con ondas que dan anchura a los lados.',
      texturas:
        'Natural en ondulado y rizado; en liso, las ondas se consiguen con tenacillas o con trenzas hechas por la noche.',
    },
    'rizos-definidos': {
      descripcion: 'Melena rizada con capas que definen cada rizo y reparten el volumen.',
      texturas:
        'Para pelo rizado y afro. Si puedes, que te lo corten en seco, rizo a rizo, para ver la forma real.',
    },
    'afro-redondo': {
      descripcion: 'Volumen redondeado alrededor de la cabeza, con la forma cuidada.',
      texturas: 'Para pelo afro. La forma se da en seco, que es cuando se ve el volumen de verdad.',
    },
    'mono-alto': {
      descripcion:
        'Recogido en lo alto de la cabeza, pulido o despeinado. Despeja la cara y suma altura.',
      texturas:
        'Para todas las texturas. En rizado y afro, mejor un recogido flojo que no tense el pelo.',
    },
  } satisfies Record<CorteId, { descripcion: string; texturas: string }>,
  /** Frases que explican el resultado del test de cuerpo, con las proporciones medidas. */
  motivosCuerpo: (silueta: Silueta, m: MedidasCuerpo): string[] => {
    switch (silueta) {
      case 'O': {
        const mayor = Math.max(m.busto, m.cadera);
        return [
          m.cintura > mayor
            ? `Tu cintura es un ${pct(m.cintura, mayor)} más ancha que tu pecho y tu cadera: el volumen se concentra en el centro.`
            : `Tu cintura mide casi lo mismo que la parte más ancha de tu cuerpo (${pct(mayor, m.cintura)} de diferencia): el volumen se concentra en el centro.`,
        ];
      }
      case 'X':
        return [
          `Pecho y cadera miden casi lo mismo: se diferencian un ${pct(m.cadera, m.busto)}.`,
          `La cintura está claramente marcada: un ${pct(Math.min(m.busto, m.cadera), m.cintura)} más estrecha que pecho y cadera.`,
        ];
      case 'A':
        return [
          `Tu cadera es un ${pct(m.cadera, m.busto)} más ancha que tu pecho: la parte de abajo tiene más volumen.`,
        ];
      case 'V':
        return [
          `Tu pecho es un ${pct(m.busto, m.cadera)} más ancho que tu cadera: la parte de arriba tiene más volumen.`,
        ];
      default:
        return [
          `Pecho y cadera son parecidos (un ${pct(Math.max(m.busto, m.cadera), Math.min(m.busto, m.cadera))} de diferencia).`,
          'La cintura está poco marcada respecto a ellos: la línea del cuerpo es recta.',
        ];
    }
  },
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
