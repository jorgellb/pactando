# Guía de contenido — Pactando con la Moda

Cómo se escribe y se publica contenido en la revista. Todo el contenido vive en `src/content/`
como archivos Markdown. Al compilar, Astro valida el frontmatter: si falta un campo o tiene un
valor no permitido, la compilación falla y dice qué falta.

## Voz editorial

- Español de España, tuteo, tono cálido y con criterio. Una amiga que sabe de moda, no un catálogo.
- La firma es **Ana Belén**, aficionada a la moda, enamorada del boho chic y de los tacones.
- **Nada inventado**: ni anécdotas personales de Ana Belén que ella no haya contado, ni
  estadísticas, ni citas de expertos, ni estudios. Si un dato histórico no es seguro, se
  matiza ("se suele atribuir…") o se omite. Las experiencias personales las añade ella al revisar.
- Sin marcas comerciales ni precios. Sin enlaces externos a tiendas.
- Moda inclusiva: sin "trucos para disimular", sin juicios sobre cuerpos.

## Estructura que posiciona (SEO + GEO)

1. **Primer párrafo = respuesta directa** (40–60 palabras) a la pregunta que da título al texto.
2. Secciones `##` de 120–200 palabras que se entiendan solas (los buscadores con IA citan
   fragmentos de ese tamaño). Títulos de sección con forma de pregunta o de idea concreta.
3. Listas cuando haya pasos o elementos enumerables.
4. Nunca `#` (H1) en el cuerpo: el título del frontmatter ya es el H1.
5. Enlaces internos naturales a otros artículos (2–4 por texto) con rutas relativas:
   `/guias/slug/` o `/diario/slug/`. **No enlaces términos del diccionario a mano**: el sitio
   enlaza automáticamente la primera mención de cada término.
6. `resumen` (3–5 frases) y `faq` (3–5 preguntas reales que la gente busca).

## Artículos — `src/content/articulos/<slug>.md`

El nombre del archivo es la URL. Solo minúsculas, sin tildes, palabras separadas por guiones.

```yaml
---
title: 'Qué es el estilo boho chic: origen, claves y cómo llevarlo' # H1. Ideal ≤ 60 caracteres
seoTitle: 'Estilo boho chic: qué es y cómo llevarlo' # opcional, para <title> si title es largo
description: '150–160 caracteres. Qué encontrará la lectora y por qué le sirve.' # meta description
pubDate: 2026-11-02
updatedDate: 2026-12-01 # opcional, cuando se revise
seccion: guias # guias | diario
tema: boho-chic # boho-chic | tacones-y-calzado | como-combinar | tejidos-y-cuidados | armario-consciente
tags: ['vestidos', 'verano'] # opcional, minúsculas
terminos: ['boho-chic', 'flecos', 'crochet'] # slugs del diccionario que trata el texto
resumen:
  - 'Frase clave 1.'
  - 'Frase clave 2.'
  - 'Frase clave 3.'
faq:
  - pregunta: '¿…?'
    respuesta: 'Respuesta de 1–3 frases.'
destacado: false # opcional: aparece en portada
draft: false # opcional: true = no se publica
---
```

## Diccionario — `src/content/diccionario/<slug>.md`

```yaml
---
title: 'Paisley' # el término, tal y como se escribe
sinonimos: ['cachemir', 'estampado de cachemira'] # opcional: otras formas que se enlazan solas
definicion: 'Frase definitoria de 120–200 caracteres que empieza por el término: «El paisley es…»'
categoria: estampado # estilo | tejido | tecnica | prenda | calzado | accesorio | estampado
relacionados: ['batik', 'ikat'] # slugs de otros términos
enlaceTras: ['de', 'en'] # opcional: solo enlaza si va detrás de estas palabras (p. ej. "ante" vs "ante todo")
pubDate: 2026-11-02
---
```

Cuerpo: 250–450 palabras, con secciones `##` como "Qué es", "De dónde viene", "Cómo llevarlo"
y "Cómo cuidarlo" cuando aplique.

## Temas (silos)

| slug                 | Tema               |
| -------------------- | ------------------ |
| `boho-chic`          | Boho chic          |
| `tacones-y-calzado`  | Tacones y calzado  |
| `como-combinar`      | Cómo combinar      |
| `tejidos-y-cuidados` | Tejidos y cuidados |
| `armario-consciente` | Armario consciente |

Los temas se editan en `src/data/temas.ts`.

## Publicar

```bash
npm run check   # lint + formato + compilación con validación
```

Haz commit y push: Amplify compila y publica solo.
