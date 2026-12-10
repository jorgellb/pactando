// Test de colorimetría: ocho preguntas, tres ejes y una de las 12 paletas.
// Lógica pura (sin DOM) para poder probarla con `node --test`.
import { PALETAS, type Eje, type Estacion, type SubtipoId } from './paletas.ts';
import { textosEstilo } from './textos.ts';

export type PreguntaColorId =
  | 'venas'
  | 'metal'
  | 'blanco'
  | 'sol'
  | 'pelo'
  | 'piel'
  | 'contraste'
  | 'ojos';

export type PreguntaColor = {
  id: PreguntaColorId;
  eje: Eje;
  opciones: readonly { id: string; valor: number }[];
};

export type RespuestasColor = Partial<Record<PreguntaColorId, string>>;

export type ResultadoColor = {
  principal: SubtipoId;
  alternativa?: SubtipoId;
  ejes: Record<Eje, number>;
  motivos: string[];
};

/** Respuestas mínimas para que la herramienta muestre un resultado. */
export const MINIMO_RESPUESTAS = 5;

const op = (id: string, valor: number) => ({ id, valor });

export const PREGUNTAS_COLOR: readonly PreguntaColor[] = [
  {
    id: 'venas',
    eje: 'temperatura',
    opciones: [op('verdes', 1), op('azules', -1), op('mezcla', 0)],
  },
  { id: 'metal', eje: 'temperatura', opciones: [op('oro', 1), op('plata', -1), op('ambos', 0)] },
  { id: 'blanco', eje: 'temperatura', opciones: [op('crudo', 1), op('puro', -1), op('igual', 0)] },
  {
    id: 'sol',
    eje: 'temperatura',
    opciones: [op('dorado', 1), op('rosado', -1), op('oscurece', 0)],
  },
  {
    id: 'pelo',
    eje: 'valor',
    opciones: [
      op('muy-claro', 1),
      op('claro', 0.5),
      op('medio', 0),
      op('oscuro', -0.5),
      op('muy-oscuro', -1),
    ],
  },
  {
    id: 'piel',
    eje: 'valor',
    opciones: [
      op('muy-clara', 1),
      op('clara', 0.5),
      op('media', 0),
      op('oscura', -0.5),
      op('muy-oscura', -1),
    ],
  },
  { id: 'contraste', eje: 'intensidad', opciones: [op('alto', 1), op('medio', 0), op('bajo', -1)] },
  {
    id: 'ojos',
    eje: 'intensidad',
    opciones: [op('nitidos', 1), op('intermedios', 0), op('suaves', -1)],
  },
];

/** Paleta hermana al otro lado de la frontera cálido/frío, para quien sale neutra. */
export const VECINO_NEUTRO: Record<SubtipoId, SubtipoId> = {
  'primavera-clara': 'verano-claro',
  'verano-claro': 'primavera-clara',
  'primavera-brillante': 'invierno-brillante',
  'invierno-brillante': 'primavera-brillante',
  'otono-suave': 'verano-suave',
  'verano-suave': 'otono-suave',
  'otono-profundo': 'invierno-profundo',
  'invierno-profundo': 'otono-profundo',
  'primavera-calida': 'otono-calido',
  'otono-calido': 'primavera-calida',
  'verano-frio': 'invierno-frio',
  'invierno-frio': 'verano-frio',
};

const EJES: readonly Eje[] = ['temperatura', 'valor', 'intensidad'];
/** Por debajo de esto, un eje o una diferencia de puntuación se considera empate. */
const UMBRAL = 0.15;

const media = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

const calcularEjes = (r: RespuestasColor): Record<Eje, number> => {
  const valores: Record<Eje, number[]> = { temperatura: [], valor: [], intensidad: [] };
  for (const p of PREGUNTAS_COLOR) {
    const elegida = p.opciones.find((o) => o.id === r[p.id]);
    if (elegida) valores[p.eje].push(elegida.valor);
  }
  return {
    temperatura: media(valores.temperatura),
    valor: media(valores.valor),
    intensidad: media(valores.intensidad),
  };
};

const estacionDe = ({ temperatura, valor, intensidad }: Record<Eje, number>): Estacion => {
  if (temperatura >= 0) return valor + intensidad > 0 ? 'primavera' : 'otono';
  return valor - intensidad > 0 ? 'verano' : 'invierno';
};

/** Cuánto encaja cada subtipo, mirando su rasgo en la dirección de su estación. */
const puntuacion = (rasgo: Eje, estacion: Estacion, ejes: Record<Eje, number>): number => {
  if (rasgo === 'temperatura') return Math.abs(ejes.temperatura);
  if (rasgo === 'valor') {
    return ejes.valor * (estacion === 'primavera' || estacion === 'verano' ? 1 : -1);
  }
  return ejes.intensidad * (estacion === 'primavera' || estacion === 'invierno' ? 1 : -1);
};

const motivosDe = (ejes: Record<Eje, number>): string[] => {
  const textos = textosEstilo('es').motivosColor;
  return EJES.toSorted((a, b) => Math.abs(ejes[b]) - Math.abs(ejes[a])).map((e) => {
    const v = ejes[e];
    if (Math.abs(v) < UMBRAL) return textos[e].medio;
    return v > 0 ? textos[e].pos : textos[e].neg;
  });
};

export const evaluarColor = (r: RespuestasColor): ResultadoColor => {
  const ejes = calcularEjes(r);
  const estacion = estacionDe(ejes);
  const candidatas = PALETAS.filter((p) => p.estacion === estacion)
    .map((p) => ({ id: p.id, rasgo: p.rasgo, puntos: puntuacion(p.rasgo, estacion, ejes) }))
    // Mayor puntuación primero; empates por el orden temperatura, valor, intensidad.
    .toSorted((a, b) => b.puntos - a.puntos || EJES.indexOf(a.rasgo) - EJES.indexOf(b.rasgo));
  const [mejor, segunda] = candidatas;
  if (!mejor || !segunda) throw new Error(`Faltan paletas para ${estacion}`);
  const alternativa =
    mejor.puntos - segunda.puntos < UMBRAL
      ? segunda.id
      : Math.abs(ejes.temperatura) < UMBRAL
        ? VECINO_NEUTRO[mejor.id]
        : undefined;
  return {
    principal: mejor.id,
    ...(alternativa ? { alternativa } : {}),
    ejes,
    motivos: motivosDe(ejes),
  };
};
