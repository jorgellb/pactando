# Pactando con la Moda

Revista de moda boho chic de Ana Belén — <https://pactandoconlamoda.com>

Astro 7 (estático) · Tailwind CSS 4 · oxlint · oxfmt · AWS Amplify Hosting.

## Comandos

```bash
npm install
npm run dev           # desarrollo en http://localhost:4321
npm run check         # oxlint + oxfmt --check + astro check + build
npm run format        # formatea con oxfmt
npm run preview       # sirve dist/
```

## Estructura

```
src/
  content/articulos/     Guías y diario (Markdown)  → /guias/<slug>/ y /diario/<slug>/
  content/diccionario/   Diccionario bohemio        → /diccionario/<slug>/
  data/                  Temas (silos), autora y El Pacto
  lib/                   Consultas de contenido, schema.org, sello generativo, imágenes OG
  plugins/               Enlazado automático del glosario (rehype) e índice para el sitemap
  pages/                 Rutas, RSS, robots.txt, llms.txt, OG, iconos
docs/guia-de-contenido.md  Cómo escribir y publicar (léelo antes de añadir textos)
```

## SEO y GEO incluidos

- `<title>`, description, canonical, Open Graph y Twitter en todas las páginas; imagen OG
  1200×630 generada para cada página.
- JSON-LD en `@graph` con entidades enlazadas por `@id`: `Organization`, `WebSite`, `Person`
  (autora), `BlogPosting`, `BreadcrumbList`, `FAQPage`, `CollectionPage` + `ItemList`,
  `DefinedTermSet` / `DefinedTerm`, `ProfilePage`, `AboutPage`.
- Enlazado interno: silos por tema, migas de pan, artículos relacionados por tema y términos,
  autoenlazado de la primera mención de cada término del diccionario y enlaces de vuelta
  desde cada término a los textos que lo tratan.
- `sitemap-index.xml` con `lastmod` real, RSS, `robots.txt` abierto a buscadores y bots de IA,
  `llms.txt`.
- HTML estático, sin JavaScript de cliente, fuentes autoalojadas y precargadas, sin cookies.

## Desplegar en AWS Amplify Hosting

1. Sube el repositorio a GitHub (o CodeCommit/GitLab/Bitbucket).
2. Consola de Amplify → _Create new app_ → conecta el repositorio y la rama `main`.
   Amplify detecta `amplify.yml` (Node 24, lint, formato y build → `dist/`).
3. _Hosting → Rewrites and redirects_, añade, en este orden:
   - `https://www.pactandoconlamoda.com/<*>` → `https://pactandoconlamoda.com/<*>` · 301
   - `/<*>` → `/404.html` · 404 (Rewrite)
4. _Hosting → Custom domains_ → añade `pactandoconlamoda.com` y sigue los pasos de DNS.
5. Las cabeceras de caché y seguridad están en `customHttp.yml`.

Revisa los límites del plan gratuito de AWS en tu cuenta: dependen de la fecha de alta.

## Antes de publicar

- Rellena `LEGAL` en `src/consts.ts` (titular, NIF, domicilio, correo): el aviso legal es
  obligatorio en España (LSSI-CE).
- Completa `AUTORA.sameAs` y `SITE.social` con perfiles reales cuando existan.
- Que Ana Belén revise los textos y añada su experiencia propia: es lo que más posiciona.
- Alta en Google Search Console y Bing Webmaster Tools, y envía `sitemap-index.xml`
  (Bing alimenta a ChatGPT y Copilot).
