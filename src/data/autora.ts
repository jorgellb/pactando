// Datos de la autora. Solo información real: amplíala con Ana Belén
// (foto, redes, ciudad, trayectoria) cuando ella la quiera compartir.
export const AUTORA = {
  slug: 'ana-belen',
  nombre: 'Ana Belén',
  url: '/ana-belen/',
  rol: 'Autora y editora de Pactando con la Moda',
  bioCorta:
    'Aficionada a la moda de las que se lo prueban todo. Enamorada del boho chic y de los tacones, escribe sobre cómo vestir con intención.',
  sabeDe: [
    'Boho chic',
    'Moda bohemia',
    'Tacones',
    'Calzado de mujer',
    'Cómo combinar prendas',
    'Tejidos naturales',
  ],
  // Perfiles públicos (Instagram, Pinterest…). Refuerzan la autoría ante Google.
  sameAs: [] as string[],
} as const;
