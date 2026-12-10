# Estilo personal — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A new Spanish section `/estilo-personal/` with five long MDX guides (colorimetría, forma de cara, cuerpo y proporciones, pelo, combinar colores), each with an interactive tool, a hub that keeps a personal _ficha de estilo_, and static + animated SVG graphics.

**Architecture:** All scoring and colour logic lives in pure TypeScript modules under `src/estilo/` (relative imports with `.ts` extensions, no `@/` alias, no `enum`/`namespace`, so `node --test` runs them directly). Drawings are generated at build time as SVG strings from the _same_ data the tests use, and are recoloured in the browser through CSS custom properties, so the client scripts stay small. Guides are a new content collection `estilo` (MDX) rendered by a new view; interactive tools are Astro components with a bundled `<script>`.

**Tech Stack:** Astro 7 (static), MDX, Tailwind 4, TypeScript 6 (strictest), `node --test` (Node 26, native TS), oxlint/oxfmt, headless Chrome via `~/.claude/skills/anatomy/scripts/drive.mjs` for interaction checks.

**Spec:** `docs/superpowers/specs/2026-12-10-estilo-personal-design.md` — read it before any task; the plan argues from it.

## Global Constraints

- Spanish only in this phase. Every UI string used inside a graphic or tool lives in `src/estilo/textos.ts` typed for `Idioma`, with only `es` filled; other languages fall back to `es`.
- Pages of the section declare only `es` alternates (`{ es: path }`); never call `alternasDe('estiloPersonal')` for them (the link checker would demand `/en/personal-style/`).
- New route segment: `estiloPersonal: { es: 'estilo-personal', en: 'personal-style', fr: 'style-personnel' }`.
- Guide slugs, fixed: `colorimetria`, `forma-de-cara`, `cuerpo-y-proporciones`, `pelo`, `combinar-colores`; reading order is that order (`orden` 1–5).
- Copy rules (`docs/guia-de-contenido.md` + spec): byline Ana Belén, aficionada; nothing invented (no clients, statistics, studies, expert quotes); colorimetry presented as an orientation tool and a convention; every skin tone from very light to very deep is covered inside each season; body advice is about balance/what one wants to highlight, never "parecer más delgada"; silhouettes are letters A/V/H/X/O, never fruit.
- Each guide 2,500–4,000 words, `resumen` 2–6 items, FAQ, sections of 120–200 words that stand alone, and an opening note: guía de la revista, no sustituye a una asesora de imagen, las reglas son orientaciones.
- Privacy: nothing leaves the browser. Storage key `pcm-ficha`; share link puts data only in the URL fragment `#`.
- Accessibility: tools fully keyboard-operable; results announced (`aria-live="polite"`); results never colour-only (always named); AA contrast; `prefers-reduced-motion: reduce` stops every animation (CSS and SMIL) on a representative frame; animations pause when offscreen.
- No new npm dependencies.
- Launch is single: nothing is pushed until the whole section is done and the user says «sube». Local commits per task are fine.
- `npm run check` (lint, format, types, build, `scripts/comprobar-enlaces.mjs`) and `node --test src/estilo/` must pass at the end of every task.

## Review Focus

1. **Partial answers in the colour test** (the reader skips questions or answers only some): `evaluarColor` must still return a deterministic result from answered questions, and the UI must not offer "Ver resultado" until the minimum is met — pinned in Task 3 tests (`evaluarColor` with 3 of 8 answers).
2. **Absurd or swapped measurements** (0, negative, 300 cm, NaN, a comma decimal "35,5"): face and body evaluators return `{ error: 'medidas' }` instead of a wrong shape; the UI parses comma decimals — pinned in Tasks 5 and 6.
3. **A stored or shared ficha that is corrupt, old or hand-edited** (invalid JSON, unknown subtype, `<script>` in the hash): `leerFicha`/`decodificarFicha` drop it or the bad fields, never render raw input — pinned in Task 9.
4. **Readers with deep or olive skin** using the simulator and test: the skin scale has ≥ 10 tones evenly spread, olive is a selectable undertone, and the sun question has an option that works for skin that rarely burns — pinned in Tasks 2 and 3.
5. **Reduced motion and no JavaScript**: SMIL morphs pause, CSS animations stop, and every guide still shows its full text and static graphics with a visible note that the tool needs JavaScript — checked in Task 4 (first tool) and repeated in each tool task's verification step.

---

## File Structure

```
src/estilo/                         pure logic + data (node --test)
  paletas.ts        12 subtypes: colours, neutrals, metals, dimensions
  tonos-piel.ts     skin scale + undertone shift
  color.ts          hex/OKLab helpers shared by everything
  test-color.ts     colour questionnaire → subtype
  test-cara.ts      face measurements → shape; MEDIDAS_TIPO_CARA
  test-cuerpo.ts    body measurements → silhouette; height notes; MEDIDAS_TIPO_CUERPO
  pelo.ts           hair tones per subtype, cuts per face shape
  armonias.ts       colour harmonies + snapping to a palette
  ficha.ts          ficha schema, storage parse, share-hash codec
  textos.ts         UI strings per language (es filled)
  figurin/
    cara.ts         face contours (morphable), faceSvg
    silueta.ts      body silhouettes
    prendas.ts      necklines, earrings, glasses, outfit figurine
    peinados.ts     hairstyles
  *.test.ts         one test file per module, beside it
src/components/estilo/              Astro components (graphics + tools)
src/content/estilo/*.mdx            the five guides
src/lib/estilo.ts                   collection helpers, URLs, GUIA_POR_TEMA
src/vistas/GuiaEstilo.astro         guide page view
src/vistas/EstiloIndice.astro       hub view (ficha)
src/pages/estilo-personal/index.astro, [slug].astro
src/figuras/tocador.mjs             new isometric plate XI
```

Modified: `src/i18n/rutas.ts`, `src/content.config.ts`, `src/layouts/Pagina.astro` (optional `alternas`), `src/components/Header.astro`, `src/components/Footer.astro`, `src/vistas/Inicio.astro`, `src/vistas/Tema.astro`, `src/plugins/rehype-glosario.mjs`, `src/plugins/content-index.mjs`, `astro.config.mjs` (only if MDX ignores the markdown processor, Task 4), `src/pages/og/[...ruta].png.ts`, `src/lib/rss.ts`, `src/pages/llms.txt.ts`, `src/pages/{,en/,fr/}cookies.astro`, `src/figuras/{index,textos}.mjs`, `package.json` (`test` script).

---

### Task 1: Colour foundations — helpers, 12 palettes, skin scale, palette review sheet

**Files:**

- Create: `src/estilo/color.ts`, `src/estilo/paletas.ts`, `src/estilo/tonos-piel.ts`, `src/estilo/textos.ts`
- Create: `src/estilo/color.test.ts`, `src/estilo/paletas.test.ts`, `src/estilo/tonos-piel.test.ts`
- Create: `scripts/lamina-paletas.mjs` (writes the review sheet; not part of the site)
- Modify: `package.json` — add `"test": "node --test src/estilo/"` and append `&& npm test` to `check`

**Interfaces:**

- Produces:
  - `type Hex = string` (`#rrggbb`, lowercase); `hexValido(h: string): boolean`
  - `aOklab(h: Hex): [number, number, number]`, `distancia(a: Hex, b: Hex): number` (Euclidean in OKLab), `luminancia(h: Hex): number` (OKLab L), `rotarTono(h: Hex, grados: number): Hex` (HSL hue rotation), `ajustarLuz(h: Hex, deltaL: number): Hex` (HSL lightness, clamped)
  - `type Estacion = 'primavera' | 'verano' | 'otono' | 'invierno'`
  - `type SubtipoId = 'primavera-clara' | 'primavera-calida' | 'primavera-brillante' | 'verano-claro' | 'verano-frio' | 'verano-suave' | 'otono-suave' | 'otono-calido' | 'otono-profundo' | 'invierno-profundo' | 'invierno-frio' | 'invierno-brillante'`
  - `type Eje = 'temperatura' | 'valor' | 'intensidad'`
  - `type Color = { nombre: string; hex: Hex }`
  - `type Paleta = { id: SubtipoId; estacion: Estacion; nombre: string; rasgo: Eje; colores: Color[]; neutros: Color[]; evitar: Color[]; metales: Array<'oro' | 'plata' | 'oro-rosa' | 'bronce' | 'cobre'> }` — `rasgo` is the dominant axis of the subtype (`clara/claro/profundo` → `valor`, `calida/frio/calido` → `temperatura`, `brillante/suave` → `intensidad`)
  - `PALETAS: readonly Paleta[]` (12, ordered as `SubtipoId` above), `paleta(id: SubtipoId): Paleta`, `SUBTIPOS: readonly SubtipoId[]`, `esSubtipo(x: unknown): x is SubtipoId`
  - `type Subtono = 'calido' | 'frio' | 'neutro' | 'oliva'`; `TONOS_PIEL: readonly { id: string; nombre: string; base: Hex }[]`; `tonoConSubtono(base: Hex, s: Subtono): Hex`
  - `textosEstilo(lang: Idioma)` returning the es object (typed `TextosEstilo`); start it with the subtype display names (`nombres: Record<SubtipoId, string>`, e.g. `'otono-calido': 'Otoño cálido'`) and grow it in later tasks. Import `Idioma` as a type from `../i18n/idiomas.ts`.

- [ ] **Step 1: Write failing tests**

`color.test.ts`: `hexValido('#a1b2c3') === true`, `hexValido('#abc') === false`; `rotarTono('#ff0000', 180) === '#00ffff'`; `rotarTono('#ff0000', 120) === '#00ff00'`; `distancia(x, x) === 0` and `distancia('#000000', '#ffffff') > distancia('#000000', '#333333')`; `luminancia('#ffffff') > luminancia('#000000')`; `ajustarLuz('#808080', 2)` stays valid and `=== '#ffffff'`.

`paletas.test.ts`: 12 palettes; ids equal `SUBTIPOS` in order; 3 per season; every `colores.length >= 12`, `neutros.length === 4`, `evitar.length >= 3`, `metales.length >= 1`; every hex `hexValido`; colour names unique within a palette; `rasgo` matches the id rule above for all 12; warm-season palettes (`primavera*`, `otono*`) have mean `aOklab` b-axis (yellow) greater than cool ones (`verano*`, `invierno*`) — proves the data reads warm/cool; `verano-claro` mean luminance > `invierno-profundo` mean luminance.

`tonos-piel.test.ts`: `TONOS_PIEL.length >= 10`; strictly decreasing `luminancia` (light → deep); max luminance gap between neighbours < 2× the min gap (evenly spread — Review Focus 4); `tonoConSubtono(t, 'calido') !== tonoConSubtono(t, 'frio')` for every tone; `'oliva'` result differs from both; all outputs `hexValido`.

- [ ] **Step 2: Run and see them fail**

Run: `node --test src/estilo/` — Expected: FAIL (modules not found).

- [ ] **Step 3: Implement the modules**

Palettes follow the widespread 12-season convention named in the spec; Claude picks the colours (classic examples: autumn — mostaza, óxido, verde oliva, camel; winter — negro, blanco puro, rojo frío, azul real…). Give every colour a plain Spanish name. `tonoConSubtono`: shift in OKLab — `calido` +b (yellow) and slight +a, `frio` −b and +a (pink), `oliva` +b with −a (green), `neutro` unchanged — small enough to keep the depth of the base tone.

- [ ] **Step 4: Run and see them pass**

Run: `node --test src/estilo/` — Expected: all pass.

- [ ] **Step 5: Produce the palette review sheet**

`scripts/lamina-paletas.mjs` imports `src/estilo/paletas.ts` and writes `/tmp/claude-1000/s/970236814122/scratchpad/paletas.html` (12 labelled rows of swatches with colour names, neutrals, metals) and a PNG via `google-chrome --headless=new --screenshot`. Read the PNG; fix anything that does not read as its season.

- [ ] **Step 6: Checkpoint with the user**

Send the PNG to the user with SendUserFile and ask them (and Ana Belén) to approve the palettes. **Do not start Task 3 until they answer**; Task 2 may proceed meanwhile.

- [ ] **Step 7: Commit**

```bash
git add src/estilo package.json scripts/lamina-paletas.mjs
git commit -m "Estilo personal: paletas de 12 estaciones, escala de piel y utilidades de color"
```

---

### Task 2: Collection, routes, guide view, hub stub and navigation

**Files:**

- Modify: `src/i18n/rutas.ts` (add `estiloPersonal` segment), `src/content.config.ts` (collection `estilo`), `src/layouts/Pagina.astro` (optional `alternas?: Alternas` prop overriding `alternasDe(pagina)`), `src/components/Header.astro`, `src/components/Footer.astro`, `src/plugins/rehype-glosario.mjs` (`origen` regex accepts `estilo`), `src/plugins/content-index.mjs` (lastmod for estilo pages)
- Create: `src/lib/estilo.ts`, `src/vistas/GuiaEstilo.astro`, `src/vistas/EstiloIndice.astro`, `src/pages/estilo-personal/index.astro`, `src/pages/estilo-personal/[slug].astro`
- Create: `src/content/estilo/colorimetria.mdx` as a **draft placeholder** (`draft: true`, real frontmatter, one paragraph) so the route can be built and checked

**Interfaces:**

- Consumes: `textosEstilo` (Task 1).
- Produces:
  - Collection `estilo`: glob `./src/content/estilo`, pattern `**/[^_]*.mdx`; schema = articulos schema without `seccion`, `tema`, `destacado`, plus `orden: z.number().int().min(1).max(5)`.
  - `src/lib/estilo.ts`: `type EntradaEstilo = CollectionEntry<'estilo'>`; `getGuiasEstilo(): Promise<EntradaEstilo[]>` (non-draft in production, sorted by `orden`); `guiaEstiloUrl(g: EntradaEstilo | string): string` → `/estilo-personal/<slug>/`; `HUB_ESTILO = '/estilo-personal/'` (built with `ruta('es','estiloPersonal')`); `GUIA_POR_TEMA: Partial<Record<TemaClave, string>> = { 'como-combinar': 'combinar-colores', 'tacones-y-calzado': 'cuerpo-y-proporciones', 'boho-chic': 'colorimetria' }`.
  - `GuiaEstilo.astro` props `{ guia: EntradaEstilo; anterior?: EntradaEstilo; siguiente?: EntradaEstilo }`; renders: breadcrumbs (Portada › Estilo personal › guía), header like `Articulo.astro` (byline, dates, reading time), the honesty note (text from `textosEstilo('es').nota`), resumen, TOC from headings, MDX `<Content />`, FAQ (`Faq` + `faqSchema`), `AuthorBox`, prev/next guide links and a link back to the hub. JSON-LD: `Article` with `isPartOf` the hub `CollectionPage`. Alternates `{ es: path }` only.
  - Navigation: Header and Footer show «Estilo personal» only when `lang === 'es'` (Header list order: guías, diario, estilo personal, temas, diccionario, el pacto).

- [ ] **Step 1: Wire everything; hub shows the five guides as cards (placeholder hub content is fine)**
- [ ] **Step 2: Verify the glossary links inside MDX**

Put the word «lino» in the placeholder paragraph, run `npx astro build`, then `grep -o 'href="/diccionario/lino/"' dist/estilo-personal/colorimetria/index.html`. Expected: one match. If there is none, MDX is ignoring `markdown.processor`: pass `rehypePlugins: [[rehypeGlosario, { glosario }]]` to `mdx()` in `astro.config.mjs` and re-check. (Remove `draft: true` temporarily for this check or build in dev mode.)

- [ ] **Step 3: Verify routes and hreflang**

Run: `npm run check` — Expected: PASS including «Enlaces y hreflang correctos». `grep -c 'hreflang=' dist/estilo-personal/index.html` shows only `es` alternates; `dist/en/index.html` contains no `estilo-personal` link.

- [ ] **Step 4: Commit** — `git commit -m "Estilo personal: colección, rutas, vista de guía y navegación"`

---

### Task 3: Colour questionnaire logic

**Files:**

- Create: `src/estilo/test-color.ts`, `src/estilo/test-color.test.ts`

**Interfaces:**

- Consumes: `SubtipoId`, `Eje`, `PALETAS` (Task 1).
- Produces:
  - `PREGUNTAS_COLOR` — the 8 questions, each `{ id, eje: Eje, opciones: { id, valor: number }[] }`:

    | id          | eje         | options → value                                                       |
    | ----------- | ----------- | --------------------------------------------------------------------- |
    | `venas`     | temperatura | `verdes` 1, `azules` −1, `mezcla` 0                                   |
    | `metal`     | temperatura | `oro` 1, `plata` −1, `ambos` 0                                        |
    | `blanco`    | temperatura | `crudo` 1, `puro` −1, `igual` 0                                       |
    | `sol`       | temperatura | `dorado` 1, `rosado` −1, `oscurece` 0 (skin that rarely burns)        |
    | `pelo`      | valor       | `muy-claro` 1, `claro` 0.5, `medio` 0, `oscuro` −0.5, `muy-oscuro` −1 |
    | `piel`      | valor       | `muy-clara` 1, `clara` 0.5, `media` 0, `oscura` −0.5, `muy-oscura` −1 |
    | `contraste` | intensidad  | `alto` 1, `medio` 0, `bajo` −1                                        |
    | `ojos`      | intensidad  | `nitidos` 1, `intermedios` 0, `suaves` −1                             |

  - `type PreguntaColorId = 'venas' | 'metal' | 'blanco' | 'sol' | 'pelo' | 'piel' | 'contraste' | 'ojos'`; `type RespuestasColor = Partial<Record<PreguntaColorId, string>>`; `MINIMO_RESPUESTAS = 5`
  - `evaluarColor(r: RespuestasColor): { principal: SubtipoId; alternativa?: SubtipoId; ejes: Record<Eje, number>; motivos: string[] }`

- [ ] **Step 1: Write failing tests** pinning the algorithm below:

  - all-warm, light, vivid (`verdes, oro, crudo, dorado, muy-claro, clara, alto, nitidos`) → season primavera; `ejes = { temperatura: 1, valor: 0.75, intensidad: 1 }` → `principal: 'primavera-calida'` (tie temperatura=intensidad resolved by order), `alternativa: 'primavera-brillante'`.
  - warm, neutral value and intensity (`verdes, oro, crudo, dorado, medio, media, medio, intermedios`) → `otono-calido`, no `alternativa`.
  - `azules, plata, puro, rosado, muy-claro, muy-clara, bajo, suaves` → verano; three-way tie → `principal: 'verano-frio'`, `alternativa: 'verano-claro'`.
  - `azules, plata, puro, oscurece, muy-oscuro, muy-oscura, alto, nitidos` → `ejes = { temperatura: -0.75, valor: -1, intensidad: 1 }` → invierno; tie valor/intensidad → `principal: 'invierno-profundo'`, `alternativa: 'invierno-brillante'`.
  - `mezcla, ambos, igual, oscurece, oscuro, oscura, bajo, suaves` → `ejes = { temperatura: 0, valor: -0.5, intensidad: -1 }`; temperatura 0 counts as warm → otono; `principal: 'otono-suave'`, `alternativa: 'verano-suave'` (via `VECINO_NEUTRO`).
  - Review Focus 1: only `{ venas: 'azules', metal: 'plata', blanco: 'puro' }` → returns a result (axes without answers are 0) and the same result on every call.
  - `motivos` is non-empty and mentions the axis that decided (`/temperatura|claridad|intensidad/`).
  - Every one of the 12 subtypes is reachable by some answer set (enumerate all combinations of extreme answers or search; assert the set of principals has size 12).

- [ ] **Step 2: Run** `node --test src/estilo/test-color.test.ts` — FAIL.
- [ ] **Step 3: Implement `evaluarColor`** with this rule (the tests above follow from it):

```
ejes[e] = mean of answered values for axis e (0 if none)
season:  temperatura >= 0 → (valor + intensidad > 0 ? primavera : otono)
         temperatura <  0 → (valor - intensidad > 0 ? verano : invierno)
score each of the season's 3 subtypes by its rasgo, in the season's direction:
  temperatura → |temperatura|; valor → valor·(+1 for primavera/verano, −1 for otono/invierno);
  intensidad → intensidad·(+1 for primavera/invierno, −1 for verano/otono)
principal = highest score; ties broken in order temperatura, valor, intensidad
alternativa = second-best if (best − second) < 0.15;
  else if |temperatura| < 0.15 → VECINO_NEUTRO[principal], exported table:
    primavera-clara↔verano-claro, primavera-brillante↔invierno-brillante,
    otono-suave↔verano-suave, otono-profundo↔invierno-profundo,
    primavera-calida↔otono-calido, verano-frio↔invierno-frio
motivos = one sentence per axis, strongest first (copy in textosEstilo)
```

- [ ] **Step 4: Run** — PASS. **Step 5: Commit** — `git commit -m "Estilo personal: test de colorimetría"`

---

### Task 4: Colorimetría guide — figurín face, graphics, simulator, test UI and text

Load the `frontend-design` skill before this task (new visual language).

**Files:**

- Create: `src/estilo/figurin/cara.ts` (+ `cara.test.ts`), `src/estilo/test-cara.ts` (types and `MEDIDAS_TIPO_CARA` only)
- Create components in `src/components/estilo/`: `DimensionesColor.astro` (static: the 4 axes), `Paleta.astro` (static: one subtype, props `{ id: SubtipoId }`), `PaletasEstacion.astro` (static: the 3 subtypes of a season), `EscalaPiel.astro` (static), `Metales.astro` (static: oro/plata/oro rosa on skin tones), `TelaAnimada.astro` (animated: fabric rises to the chin and cycles through seasons), `RuedaTemperatura.astro` (animated: wheel turning warm→cool), `SimuladorTelas.astro` (tool), `TestColor.astro` (tool), `Herramienta.astro` (shared wrapper: title, noscript note, `aria-live` result region)
- Replace placeholder: `src/content/estilo/colorimetria.mdx` (full guide, `draft: false`)
- Modify: `src/estilo/textos.ts` (all copy for these components)

**Interfaces:**

- Consumes: Tasks 1–3.
- Produces:
  - In `src/estilo/test-cara.ts` (created here, evaluator added in Task 5): `type FormaCara`, `FORMAS_CARA`, `esFormaCara`, `type MedidasCara` and `MEDIDAS_TIPO_CARA` exactly as listed in Task 5's Interfaces, with typical cm values for the seven shapes.
  - `contornoCara(forma: FormaCara): string` — SVG path `d` in a 100×130 box, **always the same command sequence** (one `M`, 24 cubic `C` segments, `Z`) so SMIL can morph between shapes; generated from the widths at forehead/cheekbones/jaw, the length and the chin type in `MEDIDAS_TIPO_CARA`.
  - `caraSvg({ forma, escote?, titulo }): string` — head + neck + collar; skin uses `fill: var(--piel)`, collar/fabric uses `fill: var(--tela)`; includes `<title>`.
  - `Herramienta.astro` props `{ id: string; titulo: string }`, slots `default` (form) and `resultado`; renders `<noscript>` with `textosEstilo('es').sinJs` and hides the form until the script marks `data-listo`.
  - Tool scripts read/write the ficha only through `src/estilo/ficha.ts` (Task 9). Until then, `TestColor` shows the result without the «Guardar en mi ficha» button; Task 9 adds it.

- [ ] **Step 1: Tests for `cara.ts`** — every contour starts with `M`, ends with `Z`, and has exactly 24 `C` commands; the seven contours are pairwise different; the bounding box of `contornoCara('alargada')` has height/width ≥ 1.5 and of `'redonda'` < 1.25. Run → FAIL, implement, run → PASS.
- [ ] **Step 2: Build static graphics**, each with `role="img"` + `aria-label` from `textosEstilo`, colours from `PALETAS`/`TONOS_PIEL`.
- [ ] **Step 3: Build the two animated graphics** with CSS keyframes; animation stops under `prefers-reduced-motion: reduce` and when offscreen (reuse the `IntersectionObserver` + `data-fuera` pattern of `src/components/Lamina.astro`).
- [ ] **Step 4: Build `SimuladorTelas`**: skin tone buttons (`TONOS_PIEL`, `role="radiogroup"`), undertone buttons (4 `Subtono`), fabric buttons (12 subtypes, grouped by season); the face is one `caraSvg('ovalada')` whose `--piel` and `--tela` the script sets; announces "Piel X, subtono Y, tela Z (Otoño cálido)".
- [ ] **Step 5: Build `TestColor`**: 8 questions as fieldsets of radios from `PREGUNTAS_COLOR`; result button disabled until `MINIMO_RESPUESTAS`; result shows the subtype name, `Paleta`, `motivos`, alternativa and a reminder that it is orientative; «Repetir».
- [ ] **Step 6: Write `colorimetria.mdx`** following the spec outline (§Contenido 1) and Global Constraints; embed the components where they explain; `terminos` and FAQ (6–8 questions); any historical fact only if certain (the popularisation of seasons in the 1980s is acceptable; no names or dates you cannot verify).
- [ ] **Step 7: Verify**
  - `npm run check` → PASS; `node --test src/estilo/` → PASS.
  - Interaction (Review Focus 5): with `npx astro preview --port 4329` running, `node ~/.claude/skills/anatomy/scripts/drive.mjs http://localhost:4329/estilo-personal/colorimetria/ --actions <file>` that tabs into the test, answers with keys, triggers the result and `eval`s the `aria-live` text → contains a subtype name. Repeat with `--reduced` and `eval` that `getAnimations().every(a => a.playState !== 'running')` for the animated graphics.
  - Screenshots desktop 1440 and mobile 390 (top, simulator, test with result); read them and fix layout issues. Page with JS disabled (`google-chrome --headless=new --blink-settings=scriptEnabled=false --screenshot`) shows the text and the noscript note.
- [ ] **Step 8: Commit** — `git commit -m "Estilo personal: guía de colorimetría con simulador y test"`

---

### Task 5: Forma de cara — logic, graphics, tool, guide

**Files:**

- Modify: `src/estilo/test-cara.ts` (add the evaluator and `leerCm`; create `test-cara.test.ts`)
- Create: `src/estilo/figurin/prendas.ts` (+ test) — `escoteSvg(tipo)`, `pendienteSvg(tipo)`, `gafasSvg(tipo)` as SVG fragments positioned on the 100×130 face box
- Create components: `FormasCara.astro` (static grid, 7 shapes with measure marks), `ComoMedirCara.astro` (static), `CaraMorph.astro` (animated SMIL morph through the 7 contours), `EquilibrioCara.astro` (animated: neckline/earring that balances a shape), `TestCara.astro` (tool: measurements or pick-by-drawing)
- Create: `src/content/estilo/forma-de-cara.mdx`

**Interfaces:**

- Produces (types declared in Task 4, listed here as the reference):
  - `type FormaCara = 'ovalada' | 'redonda' | 'cuadrada' | 'alargada' | 'corazon' | 'diamante' | 'triangular'`; `FORMAS_CARA: readonly FormaCara[]`; `esFormaCara(x: unknown): x is FormaCara`
  - `type MedidasCara = { frente: number; pomulos: number; mandibula: number; largo: number; menton: 'redondeado' | 'anguloso' | 'puntiagudo' }` (cm)
  - `MEDIDAS_TIPO_CARA: Record<FormaCara, MedidasCara>`
  - `evaluarCara(m: MedidasCara): { forma: FormaCara; alternativa?: FormaCara; motivos: string[] } | { error: 'medidas' }`
  - `leerCm(texto: string): number` — accepts `"35,5"` and `"35.5"`, returns `NaN` otherwise

- [ ] **Step 1: Tests**
  - Invariant: for every `f` in `FORMAS_CARA`, `evaluarCara(MEDIDAS_TIPO_CARA[f]).forma === f` (drawings and classifier agree).
  - Rules, in priority order (pin each with one case): `largo/pomulos >= 1.5` → alargada; `pomulos >= 1.1·frente && pomulos >= 1.1·mandibula && menton !== 'redondeado'` → diamante; `frente >= 1.1·mandibula` → corazon; `mandibula >= 1.1·frente` → triangular; widths within 10% (max/min ≤ 1.1): `largo/pomulos < 1.25` → (`anguloso` ? cuadrada : redonda), else (`anguloso` ? cuadrada : ovalada); otherwise ovalada. `alternativa` when a ratio is within 0.03 of its threshold.
  - Review Focus 2: any measure `<= 0`, `> 60`, or `NaN` → `{ error: 'medidas' }`; `leerCm('35,5') === 35.5`, `leerCm('abc')` is `NaN`.
  - `prendas.test.ts`: each fragment is non-empty and contains no `NaN`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Graphics + tool.** `CaraMorph` uses `<animate attributeName="d" values="…7 contours…">`; its script calls `svg.pauseAnimations()` when offscreen or reduced motion. `TestCara` offers two tabs (Medir / Elegir por dibujo); result shows the shape, why, and its recommendations (necklines, earrings, glasses, hats, hairstyles) drawn from a `RECOMENDACIONES_CARA` table you add to `textos.ts`.
- [ ] **Step 6: Guide** `forma-de-cara.mdx` per spec §Contenido 2.
- [ ] **Step 7: Verify** as in Task 4 Step 7 (keyboard run of both tool modes; an absurd measure shows the error message, not a shape).
- [ ] **Step 8: Commit** — `git commit -m "Estilo personal: guía de forma de cara"`

---

### Task 6: Cuerpo y proporciones — logic, graphics, tool, guide

**Files:**

- Create: `src/estilo/test-cuerpo.ts` (+ test), `src/estilo/figurin/silueta.ts` (+ test)
- Create components: `Siluetas.astro` (static: A V H X O with proportion marks), `ComoMedirCuerpo.astro` (static), `LineaVertical.astro` (animated: a vertical line/column of colour lengthening the figure), `CortesColor.astro` (animated: colour blocks redistributing proportion), `TestCuerpo.astro` (tool)
- Create: `src/content/estilo/cuerpo-y-proporciones.mdx`

**Interfaces:**

- Produces:
  - `type Silueta = 'A' | 'V' | 'H' | 'X' | 'O'`; `SILUETAS`; `esSilueta(x: unknown): x is Silueta`
  - `type MedidasCuerpo = { busto: number; cintura: number; cadera: number }` (circumferences, cm); `MEDIDAS_TIPO_CUERPO: Record<Silueta, MedidasCuerpo>`
  - `evaluarCuerpo(m: MedidasCuerpo): { silueta: Silueta; motivos: string[] } | { error: 'medidas' }`
  - `type NotasAltura = { altura: 'baja' | 'media' | 'alta'; proporcion?: 'piernas-largas' | 'equilibrada' | 'torso-largo' }`; `notasAltura(alturaCm: number, entrepiernaCm?: number): NotasAltura | { error: 'medidas' }` with constants `ALTURA_BAJA = 160`, `ALTURA_ALTA = 175`, `RATIO_PIERNA_LARGA = 0.47`, `RATIO_TORSO_LARGO = 0.44` exported (the guide states they are orientative).
  - `siluetaSvg(s: Silueta): string` built from `MEDIDAS_TIPO_CUERPO`.

- [ ] **Step 1: Tests**
  - Invariant: `evaluarCuerpo(MEDIDAS_TIPO_CUERPO[s]).silueta === s` for all five.
  - Rules in priority order: `cintura >= 0.95·max(busto, cadera)` → O; `|busto − cadera| <= 0.05·max(busto, cadera) && cintura <= 0.75·min(busto, cadera)` → X; `cadera > 1.05·busto` → A; `busto > 1.05·cadera` → V; otherwise H.
  - `notasAltura(158)` → baja; `notasAltura(175)` → alta; `notasAltura(165, 78)` → `piernas-largas` (78/165 = 0.473); `notasAltura(165, 72)` → `torso-largo`.
  - Review Focus 2: measures outside 40–200 cm, altura outside 120–220, `NaN` → `{ error: 'medidas' }`.
  - `silueta.test.ts`: five distinct paths, no `NaN`, widths at bust/waist/hip lines proportional to `MEDIDAS_TIPO_CUERPO`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5: Graphics + tool.** Result copy per silhouette lives in `textos.ts` and speaks of balance and what one wants to highlight; height notes link to `/guias/tipos-de-tacones-guia/`.
- [ ] **Step 6: Guide** per spec §Contenido 3. Re-read every sentence against the anti-goals (no «disimular», no «adelgazar»).
- [ ] **Step 7: Verify** as in Task 4 Step 7. **Step 8: Commit** — `git commit -m "Estilo personal: guía de cuerpo y proporciones"`

---

### Task 7: Pelo — data, graphics, recommender, guide

**Files:**

- Create: `src/estilo/pelo.ts` (+ test), `src/estilo/figurin/peinados.ts` (+ test)
- Create components: `CortesPorCara.astro` (static: a grid of face shapes × recommended cuts), `TonosPelo.astro` (static: hair tones per season), `FlequilloVolumen.astro` (animated: fringe/volume changing the face proportion), `RecomendadorPelo.astro` (tool)
- Create: `src/content/estilo/pelo.mdx`

**Interfaces:**

- Consumes: `SubtipoId`, `FormaCara`, `caraSvg`.
- Produces:
  - `type CorteId` (e.g. `'bob-largo' | 'capas-largas' | 'pixie' | 'flequillo-cortina' | 'media-melena' | 'ondas-volumen-lateral' | …`, ≥ 10 ids); `CORTES: Record<CorteId, { nombre: string; texturas: Array<'liso' | 'ondulado' | 'rizado' | 'afro'> }>`
  - `TONOS_PELO: Record<SubtipoId, Color[]>` (≥ 3 each); `CORTES_POR_FORMA: Record<FormaCara, { si: CorteId[]; mejorNo: CorteId[] }>` (≥ 3 `si`, ≥ 1 `mejorNo`)
  - `recomendarPelo(f: { subtipo?: SubtipoId; forma?: FormaCara }): { tonos: Color[]; cortes: CorteId[]; falta: Array<'subtipo' | 'forma'> }`
  - `peinadoSvg(c: CorteId): string`
- [ ] **Step 1: Tests:** coverage of all 12 subtypes and 7 shapes; every `CorteId` used in `CORTES_POR_FORMA` exists in `CORTES`; every cut lists ≥ 1 texture and at least 3 cuts include `rizado` or `afro`; `recomendarPelo({})` → empty lists and `falta: ['subtipo', 'forma']`; `peinadoSvg` distinct and `NaN`-free.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5: Tool:** reads the ficha (Task 9 adds reading; until then asks for season and shape with two selects).
- [ ] **Step 6: Guide** per spec §Contenido 4. **Step 7: Verify** as Task 4 Step 7. **Step 8: Commit**.

---

### Task 8: Combinar colores — harmonies, wheel, outfit figurine, guide

**Files:**

- Create: `src/estilo/armonias.ts` (+ test)
- Modify: `src/estilo/figurin/prendas.ts` — add `figurinSvg(): string` (outfit with three areas filled `var(--c1)`, `var(--c2)`, `var(--c3)`, sized 60/30/10)
- Create components: `CirculoCromatico.astro` (static: 12-hue wheel), `Armonias.astro` (static: the four harmonies on the wheel), `Regla603010.astro` (static), `EscalaEstampados.astro` (static: large/medium/small print scale), `RuedaArmonias.astro` (tool, with the pointer animating to each harmony)
- Create: `src/content/estilo/combinar-colores.mdx`
- Modify: `src/vistas/Tema.astro` — when `lang === 'es'` and `GUIA_POR_TEMA[clave]` exists, a callout linking to that guide

**Interfaces:**

- Produces:
  - `type Armonia = 'monocromatica' | 'analoga' | 'complementaria' | 'triada'`
  - `armonia(base: Hex, tipo: Armonia): [Hex, Hex, Hex]` — monocromática: same hue, lightness −0.15/+0.15; análoga: ±30°; complementaria: base, +180°, and a neutral-ish lighter base; tríada: +120°, +240°
  - `ajustarAPaleta(colores: Hex[], p: Paleta): Color[]` — nearest by `distancia`, preferring distinct colours
- [ ] **Step 1: Tests:** `armonia('#ff0000','complementaria')[1] === '#00ffff'`; `armonia('#ff0000','triada')` → `['#ff0000','#00ff00','#0000ff']`; análoga hues at ±30° (± 1°); monocromática keeps hue (± 1°); `ajustarAPaleta` returns members of `p.colores ∪ p.neutros`, three distinct when the palette allows.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5: Tool:** base colour picked from the reader's palette if the ficha has one, else from the wheel's 12 hues; four harmony buttons; the figurine recolours via `--c1..--c3`; colours always listed by name.
- [ ] **Step 6: Guide** per spec §Contenido 5, focused on colour/prints/textures theory; link to the `como-combinar` topic for concrete looks.
- [ ] **Step 7: Verify** as Task 4 Step 7, plus `grep -c 'estilo-personal/combinar-colores' dist/temas/como-combinar/index.html` ≥ 1. **Step 8: Commit**.

---

### Task 9: Ficha de estilo — codec, saving from every tool, hub, sharing, cookie policy

**Files:**

- Create: `src/estilo/ficha.ts` (+ test), `src/components/estilo/FichaEstilo.astro`, `src/components/estilo/GuardarEnFicha.astro`
- Modify: `TestColor.astro`, `TestCara.astro`, `TestCuerpo.astro` (add `GuardarEnFicha`), `RecomendadorPelo.astro`, `RuedaArmonias.astro` (read the ficha), `src/vistas/EstiloIndice.astro` (real hub), `src/pages/cookies.astro`, `src/pages/en/cookies.astro`, `src/pages/fr/cookies.astro`

**Interfaces:**

- Produces:
  - `CLAVE_FICHA = 'pcm-ficha'`; `type Ficha = { v: 1; subtipo?: SubtipoId; forma?: FormaCara; silueta?: Silueta; fecha: string }` (ISO date)
  - `leerFicha(raw: string | null): Ficha | null`; `fusionar(a: Ficha | null, cambio: Partial<Omit<Ficha, 'v' | 'fecha'>>, hoy: string): Ficha`
  - `codificarFicha(f: Ficha): string` → `c=<subtipo>;f=<forma>;s=<silueta>` (omit absent parts); `decodificarFicha(hash: string): Ficha | null` (accepts with or without leading `#`)
- [ ] **Step 1: Tests (Review Focus 3):** round-trip `decodificarFicha(codificarFicha(f))` equals `f` minus `fecha`; `leerFicha('{bad')` → null; `leerFicha('{"v":2}')` → null; unknown `subtipo` field is dropped, valid fields kept; `decodificarFicha('#c=<script>')` → null; `decodificarFicha('#c=otono-calido;x=1')` keeps `subtipo`, ignores `x`; `fusionar` overwrites only given fields and updates `fecha`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5: UI.** `GuardarEnFicha` writes with `fusionar` and confirms in `aria-live`. Hub: if the URL has a hash, show that ficha read-only with «Esta es la ficha que te han compartido» and a button to start one's own; else show the stored ficha (palette swatches with names, face shape drawing, silhouette drawing, links to what to read next, «Borrar mi ficha», «Compartir mi ficha» which copies `location.origin + HUB_ESTILO + '#' + codificarFicha(f)`); empty state invites to start with colorimetría. When a field appears for the first time its card fills in with a short animation (the spec's «ficha que se rellena»; static under reduced motion). All text via `textContent`, never `innerHTML` with ficha data.
- [ ] **Step 6: Cookie policy** in es/en/fr: new table row `pcm-ficha` — tipo «Funcional (almacenamiento local), la pides tú al guardar» / functional / fonctionnel; finalidad «Recordar tu ficha de estilo»; titular propio; duración «Hasta que la borres». Update `LEGAL.actualizado`.
- [ ] **Step 7: Verify:** drive.mjs flow: complete the colour test → save → open hub → ficha shows the subtype name → share → open the copied URL in a fresh page → read-only ficha shown → «Borrar» empties it. `npm run check` PASS. **Step 8: Commit**.

---

### Task 10: Hub plate, section entry points, feeds, OG, llms, dictionary terms

Load the `anatomy` skill before Step 1 (isometric plate rules).

**Files:**

- Create: `src/figuras/tocador.mjs` (plate XI: a dressing table with a mirror and a fan of colour swatches that opens; swatch colours from `PALETAS`, counts from data), register as `'estilo-personal': { numero: 'XI', dibujar: tocador }` in `src/figuras/index.mjs`, texts in `src/figuras/textos.mjs` (`es` filled; `en`/`fr` may copy `es` until phase 2)
- Modify: `src/vistas/EstiloIndice.astro` (plate in the header), `src/vistas/Inicio.astro` (es-only block presenting the section, with the plate or the face morph), `src/pages/og/[...ruta].png.ts` (hub + 5 guides, es), `src/lib/rss.ts` (es feed includes guides, merged by date), `src/pages/llms.txt.ts` (section «Estilo personal»), existing Spanish guides where a link fits (tacones → cuerpo y proporciones; qué es el boho chic → colorimetría)
- Create: `src/content/diccionario/subtono.md`, `colorimetria.md`, `contraste-personal.md` (`categoria: estilo`, format of `docs/guia-de-contenido.md`)
- [ ] **Step 1: Plate** following the anatomy skill (parts list, painter's order, reduced motion); screenshot and read it at 1× and zoomed.
- [ ] **Step 2: Entry points, OG, RSS, llms, terms.**
- [ ] **Step 3: Verify:** `npm run check` PASS; `ls dist/og/estilo-personal/` lists 6 PNGs; `grep -c '<item>' dist/rss.xml` = 9 + 5; `dist/en/rss.xml` unchanged count (9); `grep -c 'estilo-personal' dist/en/index.html` = 0; glossary links to `/diccionario/subtono/` appear in `dist/estilo-personal/colorimetria/index.html`.
- [ ] **Step 4: Commit**.

---

### Task 11: Whole-section review and hand-off

- [ ] **Step 1:** `npm run check` and `node --test src/estilo/` — both PASS; paste the final lines.
- [ ] **Step 2:** Screenshots desktop + mobile of the hub and the five guides (top, each tool with a result), with and without `--reduced`; read every one.
- [ ] **Step 3:** Re-read the five guides against Global Constraints (byline, honesty note, nothing invented, inclusive skin tones, body language, word counts via `wc -w`).
- [ ] **Step 4:** Report to the user: what was built, the palette approval status, open points for Ana Belén, and ask «¿Lo subo?». Do not push before the answer.
