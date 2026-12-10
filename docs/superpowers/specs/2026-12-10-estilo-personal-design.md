# Estilo personal: guías + tests interactivos — diseño

Fecha: 2026-12-10 · Estado: pendiente de aprobación

## Intención

Un apartado nuevo de la revista, **Estilo personal**, donde cualquier lectora descubra qué le
favorece y por qué: su paleta de color, la forma de su cara, sus proporciones, qué hacer con
su pelo y cómo conjuntar. Se pidió «ultra completo» y lleno de gráficos estáticos y animados.

El usuario prefiere que la lectora **se lleve un resultado propio** (no solo conceptos leídos)
y delegó en Claude el cómo, con el criterio de «lo que más éxito tenga». Éxito aquí significa
dos cosas a la vez: **tráfico de búsqueda** (cada tema es una búsqueda grande por sí sola:
«colorimetría», «forma de cara», «tipo de cuerpo»…) y **uso** (tests que se completan, se
guardan y se comparten).

## Objetivos

- Cinco guías largas e indexables, una por tema, cada una con su test o herramienta interactiva.
- Una portada del apartado que reúna los resultados en una **ficha de estilo** personal.
- Gráficos propios en cada guía: diagramas estáticos que expliquen y piezas animadas que
  enseñen el cambio (la tela que se acerca a la cara, la cara que cambia de forma…).
- Que la guía se lea y se entienda entera **sin JavaScript**; el test es un añadido.

## Fuera del alcance (no-objetivos)

- Analizar fotos o la cámara. La lectora compara con dibujos y responde preguntas.
- Cuidado de la piel (cremas, piel grasa/seca). «Piel» aquí = tono y subtono para elegir color.
- Maquillaje en profundidad: solo una nota por paleta (tonos de labios/colorete que encajan).
- Inglés y francés en esta fase (ver «Idiomas»).
- Recomendar productos o tiendas concretas.

## Anti-objetivos (fracaso aunque funcione)

- Que suene a experta titulada. Ana Belén es aficionada; nada de credenciales, casos de
  «clientas», estadísticas ni estudios inventados (regla de `docs/guia-de-contenido.md`).
- Que la colorimetría se presente como ciencia exacta o como un veredicto («este color te
  prohíbe…»). Es una herramienta de orientación y se dice así.
- Que solo sirva para pieles claras. Los ejemplos, el simulador y los dibujos cubren de
  pieles muy claras a muy oscuras, con sus subtonos, en todas las estaciones.
- Que «sacar partido» al cuerpo signifique siempre «parecer más delgada» o «disimular».
  Se habla de equilibrio, proporción y de lo que una quiera destacar.
- Siluetas con nombres de frutas. Se usan letras/geometría (A, V, H, X, O).
- Que el apartado pese tanto que el móvil vaya lento o que las animaciones mareen.

## Restricciones

- Stack actual: Astro 7 estático, Tailwind 4, MDX ya integrado, oxlint + oxfmt,
  `npm run check` (incluye `scripts/comprobar-enlaces.mjs`) debe pasar. Despliegue en Amplify
  desde `main`; solo se sube cuando el usuario lo confirma.
- Identidad visual existente: tokens de `src/styles/global.css` (arena, lienzo, índigo,
  azafrán, salvia, ciruela), Fraunces + Instrument Sans. Los colores de las **paletas** de
  colorimetría son datos, no tokens de la marca, y solo aparecen dentro de los gráficos/tests.
- `docs/guia-de-contenido.md` manda en voz, estructura SEO (secciones de 120–200 palabras que
  se entiendan solas, resumen, FAQ) y en la regla de «nada inventado». Un dato histórico que
  no sea seguro se omite.
- Privacidad: los tests calculan en el navegador; nada se envía a ningún servidor. La ficha se
  guarda en `localStorage` y la lectora puede borrarla.
- Accesibilidad: todo test usable con teclado y lector de pantalla; los resultados nunca
  dependen solo del color (llevan nombre y texto); contraste AA en la interfaz;
  `prefers-reduced-motion` detiene las animaciones (queda un fotograma representativo).
- Rendimiento: las páginas siguen siendo HTML estático; el JS de cada test se carga solo en su
  guía, como isla, y no bloquea la lectura.

## Enfoques considerados

| Enfoque                                                | Qué es                                                                         | Pros                                                                          | Contras                                         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------- |
| **A. Portada + 5 guías + test en cada guía** (elegido) | `/estilo-personal/` con la ficha, y una guía larga por tema con su herramienta | Cada guía posiciona por su búsqueda; los tests enganchan y alimentan la ficha | Más trabajo                                     |
| B. Una página gigante                                  | Todo en una URL                                                                | Concentra autoridad                                                           | Compite peor por cada búsqueda; pesada en móvil |
| C. Test tipo app + páginas cortas                      | Un asistente paso a paso                                                       | Mucho enganche                                                                | Poco texto indexable; todo depende de JS        |

El usuario delegó la elección; se eligió **A** por ser la única que cumple las dos mitades del
éxito (búsqueda y uso).

## Lo que ya está decidido

### URL y navegación

```
/estilo-personal/                       portada del apartado + ficha de estilo
/estilo-personal/colorimetria/          guía 1
/estilo-personal/forma-de-cara/         guía 2
/estilo-personal/cuerpo-y-proporciones/ guía 3
/estilo-personal/pelo/                  guía 4
/estilo-personal/combinar-colores/       guía 5
```

- Nuevo segmento `estiloPersonal` en `src/i18n/rutas.ts` con sus valores futuros
  (`personal-style` / `style-personnel`) ya escritos, aunque esas páginas no se generen aún.
- Enlace «Estilo personal» en la cabecera y el pie **en español**; en `/en/` y `/fr/` no
  aparece hasta que exista la traducción.
- Un bloque de presentación en la portada de la revista (español) que lleve al apartado.
- Orden de lectura recomendado: colorimetría → cara → cuerpo → pelo → combinar colores. Cada guía
  enlaza a la anterior/siguiente y a la portada del apartado.

### Relación con el resto de la revista (decisión de Claude)

- Ya existe el tema `como-combinar` («ideas de looks boho») y el artículo
  `como-combinar-vestido-boho-con-tacones`. Para no competir por las mismas búsquedas, la
  guía 5 se centra en **color, estampados y texturas** («combinar colores en la ropa»): la
  teoría. El tema `como-combinar` sigue siendo el de looks concretos. Se enlazan entre sí
  (la página del tema presenta la guía; la guía remite a los looks).
- Las guías viven en su propio apartado: **no** entran en el listado `/guias/` ni en los
  destacados automáticos de la portada (que tiene su bloque propio del apartado), pero
  **sí** en el RSS y en el sitemap. Las guías existentes enlazan a la guía relevante donde
  encaje (p. ej. tacones → cuerpo y proporciones).

### Medición (decisión de Claude)

Sin analítica: la web no la tiene y la política de privacidad lo dice. El éxito se observará
por tráfico de búsqueda (Search Console). Añadir medición de uso sería otro trabajo aparte
(consentimiento, cambios legales en tres idiomas) y queda fuera de este diseño.

### Idiomas

Fase 1 solo en español. Las páginas del apartado no declaran alternas en/fr (su hreflang solo
lleva `es`), así que no rompen la comprobación de reciprocidad. EN/FR llegan en una fase 2,
cuando Ana Belén haya revisado el español, con la misma infraestructura de traducción que el
resto de la revista (campo `original`, slugs traducidos, textos de gráficos por idioma). Por
eso todo texto que vaya dentro de un gráfico o test se escribe desde el principio en un
módulo de textos por idioma (como `src/figuras/textos.mjs`), con solo `es` relleno.

### Firma y voz

Firma Ana Belén, como el resto de la revista, en su voz de aficionada documentada. Cada guía
lleva al principio una nota breve y honesta: es una guía de la revista que reúne las reglas
clásicas de estilismo y colorimetría; no sustituye a una asesora de imagen; las reglas son
orientaciones, no normas. Sin «en mi experiencia con clientas» ni anécdotas que ella no haya
contado. Antes de subir, el usuario/Ana Belén revisa el texto.

### Contenido de cada guía

Cada guía: 2.500–4.000 palabras, resumen al principio, índice, secciones autosuficientes,
FAQ con marcado `FAQPage`, enlaces al diccionario cuando exista el término y a las guías
hermanas. Esquema:

1. **Colorimetría.** Qué es y para qué sirve (y qué no). Las cuatro dimensiones del color:
   subtono (cálido/frío/neutro/oliva), valor (claro–oscuro), intensidad (vivo–suave) y
   contraste personal. Cómo identificar el subtono (venas, oro/plata, blanco puro/crudo, cómo
   te broncea el sol) y por qué ninguna prueba sola basta. Las 4 estaciones y sus 12
   subtipos, cada uno con su paleta, neutros, metales y ejemplos de prendas. Colorimetría en
   pieles oscuras y morenas (no como nota al pie: integrada en cada estación). Cómo usar la
   paleta en el armario sin tirar nada: cerca de la cara lo favorecedor, lejos lo demás.
   Un poco de historia solo si es segura (las estaciones se popularizaron en los años 80).
2. **Forma de cara.** Siete formas (ovalada, redonda, cuadrada, alargada, corazón, diamante,
   triangular). Cómo medirse con espejo y cinta (frente, pómulos, mandíbula, largo) o elegir
   por comparación. Para cada forma: escotes, pendientes, gafas, sombreros y peinados, con la
   lógica de fondo (alargar, suavizar, equilibrar ángulos) para que no sean recetas sueltas.
3. **Cuerpo y proporciones.** Cinco siluetas por proporción hombros–cintura–cadera (A, V, H,
   X, O), cómo medirse, y para cada una qué cortes, largos y tejidos crean equilibrio — con
   la idea explícita de que se resalta lo que una quiera. Altura y proporción del cuerpo
   (torso/piernas): trucos de línea vertical, cortes de color, largo de falda/pantalón y tacón
   para bajitas y para altas. Enlaza con las guías de tacones existentes.
4. **Pelo.** Color de pelo según la paleta (qué reflejos acompañan a cada estación) y cortes y
   peinados según la forma de cara; flequillos, largos y volumen. Nota sobre texturas
   (liso, ondulado, rizado, afro) en cada recomendación de corte.
5. **Combinar colores** (y estampados y texturas). Círculo cromático y armonías (monocromática, análoga, complementaria,
   tríada), neutros, la regla 60-30-10, mezcla de estampados (escala y color común),
   texturas, proporciones de volumen arriba/abajo y la «tercera pieza». Conecta con la
   paleta de la lectora: la herramienta propone combinaciones con sus colores.

### Tests y herramientas

Toda la lógica de puntuación vive en módulos puros (`src/estilo/*.ts`) separados de la vista,
con pruebas unitarias. Resultados deterministas: mismas respuestas → mismo resultado.

| Guía             | Herramienta                              | Entrada                                                                                    | Resultado                                                                                                                                                                                                                                                                                                |
| ---------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colorimetría     | Test de subtono + **simulador de telas** | 6–8 preguntas (venas, metales, blanco/crudo, sol, color de ojos y pelo natural, contraste) | Estación y subtipo probables, con «segunda opción» si la puntuación está reñida. En el simulador la lectora elige un tono de piel de una escala amplia (≥ 10 tonos, de muy claro a muy oscuro, con desplazamiento de subtono) y ve una cara dibujada con telas de distintas estaciones bajo la barbilla. |
| Forma de cara    | Medidas **o** elegir por dibujos         | 4 medidas en cm + forma de la mandíbula; o elegir entre 7 siluetas                         | Forma de cara y sus recomendaciones                                                                                                                                                                                                                                                                      |
| Cuerpo           | Medidas                                  | hombros, cintura, cadera (y opcional altura y largo de pierna)                             | Silueta (A/V/H/X/O) y, si da la altura, notas de proporción                                                                                                                                                                                                                                              |
| Pelo             | Combina resultados                       | Estación y forma de cara de la ficha (o las pregunta si faltan)                            | Tonos de color y cortes sugeridos                                                                                                                                                                                                                                                                        |
| Combinar colores | Rueda de armonías                        | Un color de partida (de su paleta si la tiene) y una armonía                               | Un figurín vestido con la combinación y los colores en texto                                                                                                                                                                                                                                             |

Reglas comunes: el resultado siempre explica _por qué_ (qué respuestas pesaron) y recuerda que
es orientativo; se puede repetir y cambiar respuestas; sin JS se ve un aviso y la guía sigue
completa.

### Ficha de estilo

- Se guarda en `localStorage` bajo `pcm-ficha` (JSON versionado: estación, forma de cara,
  silueta, fecha). Solo la escriben los tests cuando la lectora pulsa «Guardar en mi ficha».
- La portada del apartado la muestra: paleta con nombres de color, forma de cara, silueta y
  enlaces a lo que le toca leer. Botón «Borrar mi ficha».
- «Compartir mi ficha»: copia una URL con el resultado codificado en el fragmento `#`
  (nunca llega al servidor); quien la abra ve esa ficha en modo lectura.
- La política de cookies (español) añade la fila `pcm-ficha`: almacenamiento local,
  funcional y pedido por la propia lectora, propio, hasta que lo borre. Se actualiza la fecha.

### Gráficos

Dos lenguajes visuales, ambos SVG generados en build salvo los que dependen de la elección de
la lectora:

1. **Figurín plano** (nuevo): líneas finas en índigo sobre lienzo, rellenos planos, rostros
   sin rasgos realistas (no caricaturas). Se usa para caras, siluetas, peinados, prendas y
   paletas. Un pequeño kit de piezas reutilizables (cabeza por forma, cuello/escote,
   silueta por letra, peinados, prendas básicas) para que los dibujos sean coherentes.
2. **Lámina isométrica** (el sistema existente, kit «anatomy»): una nueva para la portada del
   apartado — un tocador con espejo y un abanico de muestras de color que se despliega —
   numerada a continuación de las actuales.

Inventario mínimo por guía (estáticos ≈ diagramas que explican; animados ≈ enseñan un cambio):

| Guía             | Estáticos                                                                 | Animados                                                                           |
| ---------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Portada          | fichas de cada tema                                                       | lámina isométrica del tocador; ficha que se «rellena»                              |
| Colorimetría     | las 4 dimensiones del color; 12 paletas; escala de tonos de piel; metales | tela que se acerca a la cara y cambia de estación; rueda que gira de cálido a frío |
| Cara             | 7 siluetas con medidas; dónde medir                                       | una cara que se transforma entre formas; escote/pendiente que equilibran           |
| Cuerpo           | 5 siluetas con proporciones; cómo medirse                                 | línea vertical que alarga; cortes de color que reparten                            |
| Pelo             | cortes por forma de cara; tonos por estación                              | flequillo/volumen que cambian la proporción                                        |
| Combinar colores | círculo cromático y armonías; 60-30-10; escalas de estampado              | rueda que señala armonías y viste un figurín                                       |

Reglas: cada gráfico con `role="img"` y texto alternativo que diga lo que enseña; cifras y
textos de los gráficos salen de los mismos datos que el test (una sola fuente de verdad);
animaciones por CSS, se pausan fuera de pantalla y con `prefers-reduced-motion`.

### Datos de color

Un módulo (`src/estilo/paletas.ts` o similar) con las 12 paletas: nombre de cada color, hex,
neutros, metales. Lo usan la guía, el test, el simulador, la rueda de armonías y la ficha.
Las paletas siguen la convención más extendida de 12 estaciones (Primavera clara, cálida y
brillante; Verano claro, frío y suave; Otoño suave, cálido y profundo; Invierno profundo,
frío y brillante), salvo que Ana Belén prefiera otro sistema de referencia. Los colores
concretos los elige Claude y se revisan **antes** de construir el resto, porque todo lo demás
depende de ellos (primer entregable del paso 1: una lámina con las 12 paletas).
La guía dice que son una convención.

### Diccionario

Se añaden en español los términos que la guía necesite y aún no existan (p. ej. subtono,
colorimetría, contraste personal), con el formato de `docs/guia-de-contenido.md`.

## Verificación

- `npm run check` pasa (lint, formato, tipos, build, enlaces).
- Pruebas unitarias de toda la lógica de puntuación con `node --test` (sin dependencias nuevas),
  incluidos casos frontera y empates.
- Capturas en escritorio y móvil (390 px) de cada guía, cada test en su estado inicial y con
  resultado, y la ficha; con y sin `prefers-reduced-motion`.
- Teclado: cada test se completa sin ratón. Lector de pantalla: el resultado se anuncia.
- Peso: cada guía carga su JS solo en la isla del test; la lectura no depende de él.

## Orden de construcción

1. Datos de color + kit de figurín + módulo de textos.
2. Colorimetría (la más grande y la que más alimenta al resto).
3. Forma de cara. 4. Cuerpo y proporciones. 5. Pelo. 6. Combinar colores.
4. Portada del apartado, ficha, compartir, lámina isométrica.
5. Navegación, bloque en la portada, política de cookies, términos del diccionario.

**Lanzamiento único** (decisión de Claude): el apartado se construye entero en local y se
publica de una vez, cuando el usuario/Ana Belén lo han revisado y el usuario dice «sube».
Así los enlaces entre guías, la portada, la ficha y la fila de la política de cookies salen
juntos y `npm run check` pasa al final. Los pasos intermedios no se suben.

## Lo que queda a criterio de quien construye

- Si las guías son una colección nueva (`src/content/estilo/*.mdx`) o reutilizan la de
  artículos; lo que importa son las URL de arriba y que compartan resumen/FAQ/autor.
- El reparto exacto de preguntas y pesos de cada test, siempre explicable en la guía.
- La composición de cada página y de cada gráfico dentro del lenguaje visual descrito.
- Nombres de archivos y componentes.
