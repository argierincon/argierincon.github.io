# Guía de internacionalización (i18n)

Objetivo: publicar el portafolio en **3 idiomas** — español (`es`), inglés (`en`)
y portugués europeo (`pt`) — manteniendo el sitio estático y el despliegue en
GitHub Pages.

> Nota sobre portugués: se usa **portugués europeo (pt-PT)**, no brasileño
> (`pt-BR`). Esto afecta al código de locale (`pt-PT`) y a la traducción
> (vocabulario y ortografía de Portugal).

---

## 1. Estado actual del proyecto (diagnóstico)

- Astro **7.x** en modo estático, desplegado en GitHub Pages
  (`argierincon.github.io`) con el workflow `.github/workflows/deploy.yml`.
- **Todo el contenido está en español y escrito directamente en los `.astro`.**
- `Layout.astro` fija el idioma a nivel de documento (`<html lang="es">`,
  `og:locale = es_ES`).
- No hay dependencias ni estructura de i18n instalada.
- Las secciones usaban **IDs en español** (`#sobre-mi`, `#experiencias`,
  `#stack`, `#proyectos`, `#formacion`, `#contacto`) y la navegación enlazaba
  con `/#seccion`. La implementación los vuelve **dinámicos por idioma** usando
  las claves `anchor.*` (ver §2 y Paso 7).

Puntos con texto codificado que habrá que traducir:

| Archivo | Qué contiene |
| --- | --- |
| `src/layouts/Layout.astro` | `<html lang="es">` (L29), `og:locale` (L42), title/description por defecto, alt de imagen social |
| `src/pages/index.astro` | `description` de la home |
| `src/pages/about-argie-rincon.astro` | title/description, todos los párrafos, `projectSlides` (L25) y `personalSlides` (L76) con sus `alt` |
| `src/components/Header.astro` | `navItems` (L21), CTA "Contáctame", aria-labels |
| `src/components/Footer.astro` | `leftLinks` (L14), `socials` (L29), "Oficial", "Arriba", "FULL STACK JAVA DEVELOPER" |
| `src/components/sections/HeroBanner.astro` | H1, párrafos, botones, texto de la consola |
| `src/components/sections/About.astro` | párrafos, chips, botón "Descubre más" |
| `src/components/sections/Experience.astro` | `timeline` (L21) completo + encabezado y CTA |
| `src/components/sections/Stack.astro` | encabezado y labels de categorías (los nombres de tecnologías no se traducen) |
| `src/components/sections/Projects.astro` | `projects` (L6) completo + encabezado |
| `src/components/sections/Education.astro` | `items` (L12) completo + encabezado |
| `src/components/sections/Contact.astro` | `socials` (L12), párrafos, "¡Hola!" |
| `src/components/ExperienceCard.astro`, `VerticalAccordion.astro`, `ActionButton.astro`, `Chip.astro` | Microcopys, labels por defecto y aria-labels |
| `scripts/generate-og-image.mjs` | Imagen OG única en español (opcional localizar) |

---

## 2. Decisión de arquitectura

Se recomienda usar el **i18n integrado de Astro** (rutas + helpers) **sin librerías
externas**, porque el sitio es estático y el volumen de texto es manejable.

### Estrategia de URLs (recomendada)

- **Español sin prefijo** (idioma por defecto, conserva las URLs ya indexadas):
  - `/` → home en español
  - `/about-argie-rincon` → about en español
- **Inglés y portugués con prefijo**:
  - `/en/`, `/en/about-argie-rincon`
  - `/pt/`, `/pt/about-argie-rincon`

Esto se logra con `prefixDefaultLocale: false` y protege el SEO existente.
Alternativa: prefijar los tres (`/es/`, `/en/`, `/pt/`) con redirección de `/`
a `/es/`; es más uniforme pero **rompe las URLs actuales**, así que solo si no
importa reindexar.

### Qué se traduce y qué no

- **Se traduce:** todo el texto visible, `title`, `description`, `alt`,
  `aria-label` y los arrays de datos (experiencia, formación, proyectos).
- **No se traduce:** nombres de tecnologías (`Java`, `React`…), nombres propios
  y handles de redes.
- **Se localizan (no se dejan fijos):** los **IDs/anclajes de las secciones**.
  Cada idioma define sus propios slugs en `anchor.*` dentro de `ui.ts`.

### Anclajes por idioma

Los IDs de sección se resuelven con las claves `anchor.*` de `ui.ts`, de modo
que cada idioma conserva su propio hash y los enlaces internos siguen
funcionando dentro de ese idioma:

| Sección     | `es`          | `en`           | `pt`          |
| ----------- | ------------- | -------------- | ------------- |
| Sobre mí    | `sobre-mi`    | `about-me`     | `sobre-mim`   |
| Experiencia | `experiencia` | `experience`   | `experiencia` |
| Tecnologías | `tecnologias` | `technologies` | `tecnologias` |
| Proyectos   | `proyectos`   | `projects`     | `projetos`    |
| Formación   | `formacion`   | `education`    | `formacao`    |
| Contacto    | `contacto`    | `contact`      | `contacto`    |

Esto implica que un deep link es específico de cada idioma: `/#experiencia` no
existe en `/en/`, donde el equivalente es `/en/#experience`.

---

## 3. Estructura de archivos propuesta

```text
src/
  i18n/
    config.ts        # idiomas, idioma por defecto, locales SEO
    ui.ts            # textos cortos: nav, botones, labels, aria y anclajes
    utils.ts         # getLangFromUrl, useTranslations, rutas con locale
  data/
    types.ts
    experience/{es,en,pt}.ts
    education/{es,en,pt}.ts
    projects/{es,en,pt}.ts
    about/{es,en,pt}.ts
  components/
    LanguageSwitcher.astro
    RichText.astro
    pages/
      HomePage.astro     # contenido real de la home (recibe `lang`)
      AboutPage.astro    # contenido real del about (recibe `lang`)
  pages/
    index.astro              # es  -> <HomePage lang="es" />
    about-argie-rincon.astro # es  -> <AboutPage lang="es" />
    [lang]/
      index.astro            # en, pt
      about-argie-rincon.astro
```

La idea clave: el contenido vive en **componentes de página** que reciben
`lang`; los archivos en `pages/` son envoltorios finos. Así no duplicas markup.

---

## 4. Pasos de implementación

### Paso 0 — Preparar

Trabaja en una rama para poder volver atrás:

```bash
git checkout -b feat/i18n
```

### Paso 1 — Configurar i18n en `astro.config.mjs`

```js
// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://argierincon.github.io',
  base: '/',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt'],
    routing: {
      prefixDefaultLocale: false, // es en "/", en/pt en "/en" y "/pt"
      redirectToDefaultLocale: false,
    },
  },
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Paso 2 — Config e helpers de idioma

`src/i18n/config.ts`:

```ts
export const defaultLang = 'es' as const;

export const languages = {
  es: { name: 'Español', htmlLang: 'es', ogLocale: 'es_ES', hreflang: 'es' },
  en: { name: 'English', htmlLang: 'en', ogLocale: 'en_US', hreflang: 'en' },
  pt: { name: 'Português', htmlLang: 'pt-PT', ogLocale: 'pt_PT', hreflang: 'pt-PT' },
} as const;

export type Lang = keyof typeof languages;
```

`src/i18n/utils.ts`:

```ts
import { defaultLang, languages, type Lang } from './config';
import { ui } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang && maybeLang in languages) return maybeLang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}
```

### Paso 3 — Diccionarios de texto

`src/i18n/ui.ts` (textos cortos y reutilizables):

```ts
export const ui = {
  es: {
    'nav.about': 'SOBRE MÍ',
    'nav.experience': 'EXPERIENCIA',
    'nav.stack': 'TECNOLOGÍAS',
    'nav.projects': 'PROYECTOS',
    'nav.education': 'FORMACIÓN',
    'anchor.about': 'sobre-mi',
    'anchor.experience': 'experiencia',
    'anchor.stack': 'tecnologias',
    'anchor.projects': 'proyectos',
    'anchor.education': 'formacion',
    'anchor.contact': 'contacto',
    'cta.contact': 'Contáctame',
    'cta.viewProjects': 'Ver Proyectos',
    'footer.official': 'Oficial',
    'footer.top': 'Arriba',
    // ... resto de microcopys
  },
  en: {
    'nav.about': 'ABOUT ME',
    'nav.experience': 'EXPERIENCE',
    'nav.stack': 'TECHNOLOGIES',
    'nav.projects': 'PROJECTS',
    'nav.education': 'EDUCATION',
    'anchor.about': 'about-me',
    'anchor.experience': 'experience',
    'anchor.stack': 'technologies',
    'anchor.projects': 'projects',
    'anchor.education': 'education',
    'anchor.contact': 'contact',
    'cta.contact': 'Contact me',
    'cta.viewProjects': 'View Projects',
    'footer.official': 'Official',
    'footer.top': 'Back to top',
  },
  pt: {
    'nav.about': 'SOBRE MIM',
    'nav.experience': 'EXPERIÊNCIA',
    'nav.stack': 'TECNOLOGIAS',
    'nav.projects': 'PROJETOS',
    'nav.education': 'FORMAÇÃO',
    'anchor.about': 'sobre-mim',
    'anchor.experience': 'experiencia',
    'anchor.stack': 'tecnologias',
    'anchor.projects': 'projetos',
    'anchor.education': 'formacao',
    'anchor.contact': 'contacto',
    'cta.contact': 'Contacte-me',
    'cta.viewProjects': 'Ver Projetos',
    'footer.official': 'Oficial',
    'footer.top': 'Voltar ao topo',
  },
} as const;
```

Las claves `anchor.*` son los IDs de sección y deben coincidir exactamente con
los `id` que renderizan las secciones (`id={t("anchor.<seccion>")}`).

Para los bloques largos y estructurados (experiencia, formación, proyectos),
mejor no meterlos en `ui.ts`. Extráelos a `src/data/*` con un archivo por idioma
y tipado compartido:

```ts
// src/data/experience/es.ts
import type { TimelineEntry } from '../types';
export const timeline: TimelineEntry[] = [ /* contenido actual traducido */ ];
```

```ts
// src/components/sections/Experience.astro (frontmatter)
import { timeline } from '../../data/experience'; // re-exporta según lang
```

Crea `src/data/experience/index.ts` que seleccione el idioma:

```ts
import type { Lang } from '../../i18n/config';
import { timeline as es } from './es';
import { timeline as en } from './en';
import { timeline as pt } from './pt';

export const getTimeline = (lang: Lang) => ({ es, en, pt })[lang];
```

Repite el patrón para `education` y `projects`.

### Paso 4 — Adaptar `Layout.astro`

- Añadir `lang` a `Props` (con valor por defecto `defaultLang`).
- Traducir `title`/`description` por defecto.
- Usar `<html lang={languages[lang].htmlLang}>`.
- `og:locale` = `languages[lang].ogLocale`.
- Añadir **alternates hreflang** (ver Paso 8).

```astro
---
import Footer from "../components/Footer.astro";
import Header from "../components/Header.astro";
import "../styles/global.css";
import { defaultLang, languages, type Lang } from "../i18n/config";

interface Props {
  title?: string;
  description?: string;
  lang?: Lang;
}
const { title, description = "...", lang = defaultLang } = Astro.props;
const meta = languages[lang];
---
<!doctype html>
<html lang={meta.htmlLang}>
  <head>
    ...
    <meta property="og:locale" content={meta.ogLocale} />
    ...
  </head>
  <body>
    <Header variant="chalk-paper" lang={lang} />
    <slot />
    <Footer lang={lang} />
  </body>
</html>
```

### Paso 5 — Convertir páginas en envoltorios con `[lang]`

Mueve el contenido actual de `src/pages/index.astro` a
`src/components/pages/HomePage.astro` y el de `about-argie-rincon.astro` a
`src/components/pages/AboutPage.astro`. Ambos reciben `lang`.

`src/pages/index.astro` (español, sin prefijo):

```astro
---
import HomePage from "../components/pages/HomePage.astro";
---
<HomePage lang="es" />
```

`src/pages/[lang]/index.astro` (en, pt):

```astro
---
import HomePage from "../../components/pages/HomePage.astro";
import { languages, type Lang } from "../../i18n/config";

export function getStaticPaths() {
  return Object.keys(languages)
    .filter((lang) => lang !== "es")
    .map((lang) => ({ params: { lang } }));
}

const { lang } = Astro.params as { lang: Lang };
---
<HomePage lang={lang} />
```

Haz lo mismo con `about-argie-rincon`. Dentro de `HomePage`/`AboutPage`:

```astro
---
import Layout from "../../layouts/Layout.astro";
import { useTranslations } from "../../i18n/utils";
import { getRelativeLocaleUrl } from "astro:i18n";
import type { Lang } from "../../i18n/config";

interface Props { lang: Lang; }
const { lang } = Astro.props;
const t = useTranslations(lang);
const home = getRelativeLocaleUrl(lang, "/");
---
<Layout lang={lang} description={t("home.description")}>
  ...
</Layout>
```

> `getRelativeLocaleUrl` genera `/` para `es` y `/en/`, `/pt/` para el resto.
> Para anclajes: `getRelativeLocaleUrl(lang, "/") + "#" + t("anchor.about")`.

### Paso 6 — Selector de idioma en el `Header`

Crea `src/components/LanguageSwitcher.astro`. Debe enlazar a **la misma página**
en otro idioma (no siempre a la home). Un helper útil:

```ts
// src/i18n/utils.ts
export function switchLocalePath(pathname: string, to: Lang): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] in languages) segments.shift(); // quita el idioma actual
  const rest = segments.join("/");
  if (to === defaultLang) return `/${rest}`;
  return `/${to}/${rest}`;
}
```

En el header, pinta `ES · EN · PT` enlazando con `switchLocalePath`. Recuerda
pasar `lang` al `Header` y traducir también las etiquetas de navegación.

### Paso 7 — Traducir contenido

Checklist por archivo (usa la tabla del punto 1). Recomendaciones:

- Los **IDs de sección son dinámicos**: usa `id={t("anchor.<seccion>")}` en cada
  sección y actualiza la navegación con el mismo helper. No dejes anclajes fijos
  en español.
- Traduce `alt` de imágenes y `aria-label` (accesibilidad y SEO).
- En `About`, `alt` de los slides (`projectSlides`, `personalSlides`) viven en
  la página: muévelos a `AboutPage` y usa el idioma.
- Nombres de tecnologías y redes: sin cambios.
- Portugués: revisa pt-PT (p. ej. "Contacte-me", "experiência", "formação").

### Paso 8 — SEO: canonical, hreflang y sitemap

En `Layout.astro`, calcula la ruta "base" sin prefijo de idioma y emite
alternates:

```astro
---
import { languages } from "../i18n/config";
const cleanPath = Astro.url.pathname.replace(/^\/(en|pt)(?=\/|$)/, "") || "/";
const alternates = Object.entries(languages).map(([code, m]) => ({
  code: m.hreflang,
  href: new URL(
    code === "es" ? cleanPath : `/${code}${cleanPath === "/" ? "/" : cleanPath}`,
    site,
  ).href,
}));
---
{/* en <head> */}
{alternates.map((a) => (
  <link rel="alternate" hreflang={a.code} href={a.href} />
))}
<link rel="alternate" hreflang="x-default" href={alternates.find(a => a.code === "es")!.href} />
```

Añade el sitemap con soporte i18n (opcional pero recomendado):

```bash
npm install @astrojs/sitemap
```

```js
// astro.config.mjs
import sitemap from '@astrojs/sitemap';

integrations: [
  icon(),
  sitemap({
    i18n: {
      defaultLocale: 'es',
      locales: { es: 'es-ES', en: 'en-US', pt: 'pt-PT' },
    },
  }),
],
```

### Paso 9 — Detección automática de idioma (opcional)

En un sitio estático en GitHub Pages no hay redirección por servidor; la
detección se hace en cliente con un script inline en `<head>` que se ejecuta
antes de pintar el body. Solo se activa en las páginas del idioma por defecto y
marcadas con `autoDetectLocale` (home y about en español); nunca en `/en/`,
`/pt/` ni `/design-system/`.

Comportamiento:

1. Si `localStorage` tiene `preferredLang` válido (`es`, `en` o `pt`), se
   respeta esa elección manual.
2. Si no hay preferencia, recorre `navigator.languages` y mapea `pt*` → `pt`,
   `en*` → `en`, `es*` → `es`; el primero soportado gana.
3. Idiomas no soportados o destino `es`: no redirige.
4. Si redirige, usa `location.replace()` (sin entrada en el historial), conserva
   `location.search` y mapea el hash con la tabla `anchor.*`
   (`/#experiencia` → `/en/#experience`).
5. No se ejecuta para bots/crawlers ni con `navigator.webdriver`, para no
   alterar el `x-default` ni el SEO.

Detalles de implementación:

- `Layout.astro` recibe `autoDetectLocale?: boolean` y serializa con
  `define:vars` el idioma por defecto, los locales y el mapa de anclas.
- `HomePage.astro` y `AboutPage.astro` pasan `autoDetectLocale={true}`.
- `LanguageSwitcher.astro` añade `data-lang` a cada enlace y guarda la elección
  manual en `localStorage` (`preferredLang`) al hacer clic.
- La preferencia autodetectada **no** se guarda, para reevaluar el navegador si
  la persona cambia de idioma; solo se recuerda la elección manual.

Matriz de prueba (con `navigator.languages` simulado):

| `navigator.languages` | En `/`       | En `/about-argie-rincon`       |
| --------------------- | ------------ | ------------------------------ |
| `pt-PT`               | `/pt/`       | `/pt/about-argie-rincon`       |
| `en-US`               | `/en/`       | `/en/about-argie-rincon`       |
| `pt-BR`               | `/pt/`       | `/pt/about-argie-rincon`       |
| `es-ES`               | se queda     | se queda                       |
| `fr-FR`               | se queda     | se queda                       |

> Alternativa sin JS y sin parpadeo: poner un Worker/edge (Cloudflare, Netlify,
> Vercel) delante de GitHub Pages que lea `Accept-Language` y devuelva un 302
> solo en `/`. Requiere dominio propio/proxy o cambiar de hosting.

### Paso 10 — Opcionales

- **Imagen OG por idioma**: ajusta `scripts/generate-og-image.mjs` para generar
  `og-image-es.jpg`, `og-image-en.jpg`, `og-image-pt.jpg` y referencia la que
  corresponda en `Layout`.
- **`design-system.astro`**: es una página interna; déjala solo en español y
  márcala con `noindex` para no ensuciar el SEO.

### Paso 11 — Verificar y desplegar

```bash
npm run astro check     # tipos
npm run dev             # revisa /, /en/, /pt/ y sus about
npm run build           # confirma que genera dist/{en,pt}/...
npm run preview
```

En el build deben existir rutas como `dist/en/index.html`,
`dist/pt/index.html`, `dist/en/about-argie-rincon/index.html`, etc. El workflow
de GitHub Actions ya hace `npm run build`; no requiere cambios.

---

## 5. Estimación de esfuerzo

| Tarea | Esfuerzo |
| --- | --- |
| Config + helpers + estructura i18n | ~1–2 h |
| Refactor Layout, Header, Footer | ~2–3 h |
| Convertir páginas a `[lang]` + selector | ~2–3 h |
| Extraer datos (experiencia/formación/proyectos) a `src/data` | ~3–4 h |
| Traducir EN + PT (contenido largo) | variable (traducción/revisión) |
| SEO (hreflang, sitemap) + pruebas | ~1–2 h |

El volumen de traducción es alto: `Experience.astro` y `Education.astro` tienen
textos largos; conviene un traductor nativo o revisión para pt-PT.

---

## 6. Riesgos y consideraciones

- **Cambiar el prefijo del idioma por defecto rompe URLs**: por eso se
  recomienda `prefixDefaultLocale: false`.
- **Detección automática (cliente)**: una redirección por JS puede afectar al
  `x-default` si un crawler la ejecuta; por eso se omiten bots y la home sigue
  sirviendo español. Si el SEO es crítico, valora un 302 en el edge.
- **Anclajes**: los IDs ahora se traducen por idioma, así que cada deep link es
  específico del locale. Enlaza siempre con `t("anchor.*")`; un `#experiencia`
  fijo fallará en `/en/`.
- **`All`-in-`[lang]`**: recuerda filtrar `es` en `getStaticPaths` para no
  duplicar la home por defecto.
- **pt-PT vs pt-BR**: valida ortografía y vocabulario de Portugal.
- **Contenido y traducción desincronizados**: al editar experiencia/formación,
  actualiza los 3 archivos de `src/data`.

---

## 7. Referencias

- Routing e i18n: <https://docs.astro.build/en/guides/internationalization/>
- `astro:i18n` helpers: <https://docs.astro.build/en/reference/modules/astro-i18n/>
- Sitemap i18n: <https://docs.astro.build/en/guides/integrations-guide/sitemap/>
