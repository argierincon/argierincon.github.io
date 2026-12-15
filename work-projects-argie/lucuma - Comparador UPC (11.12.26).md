# Onboarding - Comparador UPC
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## Resumen

Es un frontend de Nuxt 3 (RC12) para el "Comparador de carreras" de la UPC (Universidad Peruana de Ciencias Aplicadas). Es una SPA de cliente único (ssr: false) que consume una API REST externa para listar, filtrar y comparar carreras universitarias, con descarga de PDF y envío de resultados por correo.

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Resuelve dos problemas concretos:

1. **La parálisis por análisis de un futuro estudiante al elegir entre dos carreras universitarias**, al ofrecer una comparación lado a lado de información académica, empleabilidad, campus y facultad.
2. **La ineficiencia del equipo de admisiones de la universidad al capturar leads calificados**, al centralizar la solicitud de información, descarga de PDF y envío por correo en un flujo de autoservicio.

Es un problema real en el mercado de edtech y admisiones universitarias, donde las instituciones compiten por estudiantes y necesitan reducir la fricción entre el interés y el contacto con un asesor.

Evidencia en el código:
- `pages/index.vue:6-14` — título "Comparador de carreras" y descripción introductoria para el estudiante.
- `pages/index.vue:84-89` — componente `CareerList` que permite seleccionar exactamente dos carreras para comparar.
- `pages/results.vue:23-49` — tabla comparativa que muestra `dataCareerA` y `dataCareerB` con sus respectivos datos.
- `pages/results.vue:99-116` — acciones "Descargar resultados" y "Enviar resultados al correo" que disparan el formulario de captura de lead.
- `pages/results.vue:169-228` — formulario validado con vee-validate que recopila nombre, apellidos, género, email, celular, DNI y aceptación de términos.
- `store/actions.ts:38-44` — endpoint `/results?degree1=&degree2=` que devuelve la comparación de dos grados.

Límite honesto que puedes mencionar:
"El proyecto está scoped a una sola institución (UPC) y depende de una API externa que no está en este repositorio, por lo que no es un marketplace general de carreras ni resuelve todo el embudo de matrícula, solo la etapa de comparación y captura de lead inicial."

Qué decir en la entrevista:
"Resuelve un problema real de admisiones educativas: ayudar a un estudiante indeciso a comparar dos carreras con información estructurada y, al mismo tiempo, darle a la universidad un canal automatizado para capturar leads calificados sin que un asesor tenga que atender cada consulta manualmente. Es un caso de uso válido en edtech, aunque en este proyecto está delimitado a una institución específica."

---

## Stack tecnológico y entorno de ejecución

| Capa | Tecnología | Versión / nota |
|------|------------|----------------|
| Framework | Nuxt 3 | 3.0.0-rc.12 (package.json:13) |
| Lenguaje | Vue 3 + TypeScript | `<script setup>`, `tsconfig.json` extiende `./.nuxt/tsconfig.json` |
| Estado | Pinia | `@pinia/nuxt` ^0.4.3, store único `globalStore` (store/index.ts) |
| Estilos | Tailwind CSS (JIT, important: true) | `@nuxtjs/tailwindcss` ^6.1.2, `tailwind.config.js` con paleta UPC (rojo, púrpura, azul, gris) |
| Formularios | vee-validate | ^4.7.3, reglas en español (pages/results.vue:724-759) |
| Slider | @splidejs/vue-splide | ^0.6.12 (components/SliderComparisons.vue) |
| Utilidades | @vueuse/core | ^9.13.0 (onClickOutside en pages/results.vue) |
| Analytics | vue-gtag-next | GTM, plugin solo cliente (plugins/vue-gtm.client.js) |
| Runtime | Node.js LTS Alpine | Dockerfile:1 (FROM node:lts-alpine) |
| Contenedor | Docker + docker-compose | Puerto 4000, NUXT_HOST=0.0.0.0 |

### Scripts npm (package.json:3-9)

- `dev` → `nuxt dev` (puerto 3000 por defecto, README:22)
- `build` → `nuxt build`
- `start` → `nuxt start` (producción, puerto 4000 en Docker)
- `preview` → `nuxt preview`
- `generate` → `nuxt generate`

### Variables de entorno (.env, gitignorado)

`NUXT_PUBLIC_BASE_URL` y `NUXT_PUBLIC_GTM_CONTAINER_ID`.

En CI se copia desde `.github/environments/dev.env` (develop.yml:21), que apunta a `http://172.104.213.5:8200` y GTM `GTM-NFTQJJL`.

## Estructura de directorios

```
PE-UPC-FE-COMPARADOR/
├── app.vue                 # Raíz: layout default + NuxtPage, scroll al cambiar de página
├── nuxt.config.ts          # Config Nuxt: ssr:false, módulos, runtimeConfig público
├── tailwind.config.js      # Tailwind JIT, paleta UPC, fuentes solano/publicSans/zizou
├── tsconfig.json           # Extiende .nuxt/tsconfig.json
├── Dockerfile              # Imagen node:lts-alpine, build + start, puerto 4000
├── docker-compose.yml      # Servicio web, build context ., expone 4000:4000
├── package.json            # Dependencias y scripts
├── pages/
│   ├── index.vue           # Home: buscador, filtros, lista de carreras, slider comparaciones
│   └── results.vue         # Resultado: tabla comparativa, chips, formulario lead, PDF/email
├── layouts/
│   └── default.vue         # Header (logo UPC) + <slot/> + Footer
├── components/             # ~24 componentes UI (Botones, TextField, Dropdown, Modal, Slider, CareerList, FilterSection, Inscriptions, Icon/…)
│   └── Icon/               # Componente Icon.vue + ~120 iconos SVG individuales
├── middleware/
│   └── results.ts          # Guardia de ruta: redirige a / si faltan careerOne/careerTwo
├── plugins/
│   └── vue-gtm.client.js   # Inicializa VueGtag solo en cliente
├── store/
│   ├── index.ts            # Pinia store "globalStore"
│   ├── state.ts            # Estado: dataFilters, dataDegrees, dataCommonComparisons, dataResults, dataLegalDocs
│   ├── actions.ts          # 5 acciones que llaman a la API vía useFetch
│   └── interfaces/IComparador.ts  # Tipos TS de filtros, grados, resultados, documentos legales
├── assets/
│   ├── css/                # tailwind.css + fonts.css (fuentes solano, zizou, Public Sans)
│   ├── fonts/              # SolanoGothic, Zizou
│   ├── svgs/               # bad-request, img-default-list/slider, shapes
│   └── imágenes (logo, comparador.png, inscriptions.png)
├── Templates HTML/         # email.html, template-pdf.html (plantillas estáticas, no usadas por el frontend directamente)
├── .github/
│   ├── workflows/develop.yml   # CI: push a dev → build docker, test, deploy por SSH al servidor
│   └── environments/dev.env    # Variables de entorno de desarrollo
├── .gitignore, README.md
```

## Arquitectura y flujo de datos

### 1. Capa de presentación (pages + layouts + components)

- `app.vue` envuelve todo en `<NuxtLayout name="default">` y resetea el scroll al cambiar de página (page:finish hook, app.vue:9-11).
- `layouts/default.vue`: header fijo con logo UPC, `<main>` con el `<slot/>`, y `<Footer />` al pie.
- `pages/index.vue` (home): buscador de carreras, filtros por Interés/Facultad/Campus (máximo 2 selecciones cada uno), lista de carreras (CareerList), slider de "Comparaciones Frecuentes" y botón para ir a resultados. Guarda estado en sessionStorage (`comparadorDesc`, `degreesList`, `results`, `comparedDegrees`).
- `pages/results.vue`: tabla comparativa de dos carreras, filtros por chips (Todo / IG / IA / E / Otro), formulario de captura de leads (vee-validate), descarga de PDF (`/download-pdf`) y envío por email (`/send-email`). Tiene middleware de ruta (`definePageMeta`, results.vue:269-271).

### 2. Capa de estado (Pinia)

Un solo store `globalStore` (store/index.ts:7) con:

- state (store/state.ts): 5 datos nulos inicialmente.
- actions (store/actions.ts): cada una hace `useFetch` a la API y guarda en `this.data*`.
- interfaces (store/interfaces/IComparador.ts): tipos para `Filters`, `Degrees`, `CommonComparisons`, `Results`, `LegalDocs`, `Grouper` (enum `e`, `ia`, `ig`).

### 3. Capa de datos (API externa)

Todas las llamadas van a `runtimeConfig.public.baseUrl` (configurado en `.env` vía `NUXT_PUBLIC_BASE_URL`). Endpoints consumidos:

| Acción | Endpoint | Parámetros | Archivo:línea |
|--------|----------|------------|---------------|
| Filtros | /filters | — | store/actions.ts:17-20 |
| Comparaciones comunes | /common-comparisons | search, school, campus, interest | store/actions.ts:21-29 |
| Grados (carreras) | /degrees | search, school, campus, interest | store/actions.ts:30-37 |
| Resultados | /results | degree1, degree2 | store/actions.ts:38-44 |
| Documentos legales | /legal-documents | — | store/actions.ts:45-48 |
| Descarga PDF | /download-pdf | POST body dataResults | pages/results.vue:552 |
| Envío email | /send-email | POST payload | pages/results.vue:612 |
| Contacto/lead | /contact | POST payload del formulario | pages/results.vue:673 |

### 4. Enrutamiento y navegación

- Rutas estáticas: `/` (index.vue) y `/results` (results.vue).
- Middleware `results.ts` (middleware/results.ts:1-5): si `/results` no recibe `careerOne` y `careerTwo` en query, redirige a `/`.
- Navegación programática con `router.push` / `navigateTo` pasando los IDs de las dos carreras seleccionadas.

### 5. Estilos y diseño

- Tailwind con `important: true` y utilidades `@apply` en bloques `<style lang="postcss" scoped>`.
- Paleta de marca UPC definida en `tailwind.config.js:25-57` (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black`).
- Fuentes: `solano` (títulos), `Public Sans` y `zizou_zizou` (`assets/css/fonts.css`).
- Componentes UI reutilizables en `components/` (Botón, TextField, DropdownField, CheckboxTyC, CheckboxMkt, Modal, BasicModal, Loading, Spinner, etc.).

## Entorno de ejecución y despliegue

### Desarrollo local

```bash
npm install        # o yarn / pnpm --shamefully-hoist (README:9-18)
npm run dev        # http://localhost:3000
```

Requiere un `.env` con `NUXT_PUBLIC_BASE_URL` apuntando a la API backend.

### Docker

- Dockerfile: imágen `node:lts-alpine`, `npm install --legacy-peer-deps`, `npm run build`, expone `NUXT_PORT=4000`, `CMD npm start`.
- docker-compose.yml: servicio web, mapea `4000:4000`, comando `npm run build && npm run dev`.

### CI/CD (GitHub Actions)

`.github/workflows/develop.yml`:

1. `initialize`: checkout, copia `.github/environments/dev.env` → `.env`, sube como artifact.
2. `test`: descarga `.env`, `docker-compose build`, `docker-compose down`.
3. `deployment`: por SSH al servidor (`DEV_SERVER_HOST`/`USER`/`PASS` como secrets), entra a `/var/www/comparador-fe/`, hace `docker-compose down`, elimina imagen anterior, `git pull`, `docker-compose up -d`.

Se dispara solo en push a la rama `dev`.

## Observaciones relevantes (verificadas en código)

1. Nuxt 3 RC12 (package.json:13) es una versión release candidate muy antigua (2022). El proyecto no está en una versión estable de Nuxt 3.
2. `ssr: false` (nuxt.config.ts:12): renderizado puramente de cliente; el SEO depende de `useHead` inyectado en el navegador.
3. Posible bug tipográfico en `pages/index.vue:323`: `degreesParams.campsus` (sin 'u') en lugar de `campus` al filtrar por campus.
4. Posible bug en `pages/index.vue:297`: `degreesParams.school !== previousFilter || degreesParams.school === ""` — la segunda condición siempre es falsa cuando el primer lado es falso, por lo que el filtro de escuela puede no reejecutarse correctamente al vaciarse.
5. `results.vue:281-282`: `JSON.parse(sessionStorage.getItem(...))` sin comprobación de null; si sessionStorage está vacío, lanza excepción (capturada parcialmente por el bloque `onGetEmailResults` en el `onMounted`).
6. `tailwind.config.js:9`: ruta `./asstes/**/*.css` tiene typo (`asstes` en lugar de `assets`), aunque no afecta porque los estilos se importan directamente en componentes.
7. No hay tests unitarios ni de E2E visibles en el repositorio; el CI solo construye la imagen de Docker.

---

## Puntos clave para explicar a un nuevo integrante

### 1. Stack y versión crítica

Es Nuxt 3 en release candidate (`nuxt: 3.0.0-rc.12` en `package.json:13`), no una versión estable. Está configurado como SPA de cliente únicamente (`ssr: false` en `nuxt.config.ts:12`), por lo que todo el renderizado ocurre en el navegador y el SEO depende de `useHead` inyectado en runtime.

### 2. Levantar el entorno local

Requisito previo: crear un archivo `.env` (gitignorado en `.gitignore:7`) con:

```
NUXT_PUBLIC_BASE_URL=http://<url-de-la-api>
NUXT_PUBLIC_GTM_CONTAINER_ID=<GTM-XXXX>
```

En CI se copia desde `.github/environments/dev.env` (`develop.yml:21`), que apunta a `http://172.104.213.5:8200`.

Comandos:

```bash
npm install        # o yarn / pnpm --shamefully-hoist (README:9-18)
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run start      # servidor de producción (puerto 4000 en Docker)
```

### 3. Estructura de carpetas y responsabilidades

| Carpeta / Archivo | Responsabilidad |
|-------------------|-----------------|
| `pages/` | Rutas principales: `index.vue` (home, búsqueda y listado) y `results.vue` (tabla comparativa y formulario lead) |
| `layouts/default.vue` | Layout común: header con logo UPC y footer |
| `components/` | Componentes UI reutilizables (Botón, TextField, Dropdown, Modal, Slider, CareerList, Icon, etc.) |
| `store/` | Pinia store `globalStore` con estado y acciones de API |
| `middleware/results.ts` | Guardia de ruta: valida que existan `careerOne` y `careerTwo` |
| `plugins/vue-gtm.client.js` | Inicializa Google Tag Manager solo en cliente |
| `assets/css/` | Estilos Tailwind y fuentes |

### 4. Flujo de datos (cómo se consume la API)

Todas las peticiones van a `runtimeConfig.public.baseUrl` (`pages/index.vue:119-120`). Las acciones del store usan `useFetch` y guardan en `this.data*` (`store/actions.ts:17-48`). Endpoints principales:

- `GET /filters` — escuelas, campus, intereses
- `GET /common-comparisons` — comparaciones frecuentes
- `GET /degrees` — listado de carreras filtrado
- `GET /results?degree1=&degree2=` — comparación de dos carreras
- `GET /legal-documents` — términos y políticas de datos
- `POST /download-pdf`, `POST /send-email`, `POST /contact` — descarga, envío por correo y captura de lead

### 5. Puente entre páginas: sessionStorage

El home (`index.vue`) y resultados (`results.vue`) se comunican vía `sessionStorage`, no vía props ni query params principales:

- `comparadorDesc`, `degreesList`, `results`, `comparedDegrees` se guardan en `index.vue:187-190,370-375` y se leen en `results.vue:280-282`.
- Los IDs de las dos carreras viajan en query params (`router.push` en `index.vue:377-380` y `SliderComparisons.vue:116-122`), y el middleware `results.ts:1-5` valida que existan.

### 6. Estilos y diseño

- Tailwind CSS con `important: true` y modo JIT (`tailwind.config.js:3-4`).
- Paleta de marca UPC definida en `tailwind.config.js:25-57` (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black`).
- Fuentes: `solano` para títulos, `Public Sans` y `zizou_zizou` para cuerpo (`assets/css/fonts.css`).
- La mayoría de estilos están en bloques `<style lang="postcss" scoped>` con directivas `@apply`.

### 7. Cosas a tener cuidado (bugs y detalles conocidos)

- Typo en filtro de campus: `pages/index.vue:323` usa `degreesParams.campsus` (falta la 'u') en lugar de `campus`.
- Condición siempre falsa en filtro de escuela: `pages/index.vue:297` tiene `degreesParams.school !== previousFilter || degreesParams.school === ""`, lo que puede impedir la reejecución al vaciar el filtro.
- `JSON.parse` sin validación de null: `pages/results.vue:281-282` parsea `sessionStorage` directamente; si está vacío lanza excepción.
- Ruta de Tailwind con typo: `tailwind.config.js:9` dice `./asstes/**/*.css` en lugar de `./assets/`.

### 8. Despliegue y CI/CD

El pipeline está en `.github/workflows/develop.yml`:

1. Se dispara en push a la rama `dev`.
2. Copia `.github/environments/dev.env` → `.env`, construye la imagen Docker y hace deploy por SSH a `/var/www/comparador-fe/` en el servidor de desarrollo.
3. El Dockerfile usa `node:lts-alpine`, corre `npm run build` y expone el puerto 4000 (`Dockerfile:23-24`).
4. `docker-compose.yml` mapea `4000:4000` y corre `npm run build && npm run dev`.

### 9. Flujo de trabajo sugerido

- Crear rama desde `dev`.
- Desarrollar en `pages/`, `components/` o `store/` según corresponda.
- Probar localmente con `npm run dev` y el `.env` correcto.
- Hacer push a `dev` para que el CI construya y despliegue automáticamente al servidor de desarrollo.

Si necesita corregir los bugs mencionados o actualizar Nuxt 3 RC12 a una versión estable, eso requiere cambios de código; para eso puede cambiar al agente build.

---

# Defensa en entrevista técnica — Comparador de Carreras UPC

## ¿Qué es este proyecto y para qué sirve?

Este proyecto es el frontend del **Comparador de Carreras de la UPC** (Universidad Peruana de Ciencias Aplicadas). Es una aplicación web de cliente único construida con Nuxt 3 que permite a futuros estudiantes buscar, filtrar y comparar dos carreras universitarias lado a lado, y luego descargar o enviar por correo los resultados.

### Para qué sirve

Su objetivo es ayudar a un usuario a tomar una decisión de admisión: elegir entre dos carreras profesionales comparando información académica, empleabilidad, costos, modalidad, campus y facultad. Al final, captura un **lead** (nombre, correo, celular, DNI, aceptación de términos) para que el equipo de admisiones contacte al interesado.

### Qué hace (flujo del usuario)

1. **Home** (`pages/index.vue`): el usuario escribe una carrera en el buscador, aplica filtros por interés, facultad y campus (máximo 2 selecciones cada uno), ve una lista de carreras (`CareerList`) y un slider de “Comparaciones Frecuentes” (`SliderComparisons`).
2. **Selección**: elige exactamente dos carreras y presiona “Compara tu selección”.
3. **Resultados** (`pages/results.vue`): se abre una tabla comparativa de las dos carreras con filtros por chips (Todo, Información general, Académica, Empleabilidad, Otro). Desde ahí puede descargar un PDF o enviar los resultados por correo tras llenar un formulario validado con vee-validate.
4. **Navegación protegida**: el middleware `middleware/results.ts:1-5` redirige a `/` si la ruta `/results` no recibe los query params `careerOne` y `careerTwo`.

## Stack y arquitectura (lo que puedo defender)

- **Framework:** Nuxt 3 (`nuxt.config.ts`), configurado como SPA (`ssr: false`), por lo que todo renderiza en el cliente.
- **Estado:** Pinia con un único store `globalStore` (`store/index.ts:7`). Las acciones en `store/actions.ts` consumen una API REST externa mediante `useFetch` a endpoints como `/filters`, `/degrees`, `/results`, `/legal-documents`, `/download-pdf`, `/send-email` y `/contact`.
- **Estilos:** Tailwind CSS en modo JIT con `important: true` (`tailwind.config.js`), paleta de marca UPC (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`) y fuentes propias (`solano`, `zizou`, `Public Sans`).
- **Formularios:** `vee-validate` con reglas en español (`pages/results.vue:724-759`).
- **Comunicación entre páginas:** `sessionStorage` para pasar `degreesList`, `results` y `comparedDegrees` del home a resultados.
- **Despliegue:** Docker (`Dockerfile`, `docker-compose.yml`) en puerto 4000, con CI/CD en GitHub Actions (`.github/workflows/develop.yml`) que hace build y deploy por SSH al servidor de desarrollo en cada push a la rama `dev`.

## Decisiones que puedo justificar en entrevista

- **Pinia centralizado:** toda la data de la API vive en un solo store, fácil de rastrear y depurar.
- **Middleware de guardia:** evita que el usuario aterrice en `/results` sin las carreras seleccionadas, forzando el flujo correcto.
- **Tailwind con `@apply` scoped:** estilos encapsulados por componente y consistencia de marca mediante variables de color en `tailwind.config.js`.
- **Vue Gtag solo en cliente** (`plugins/vue-gtm.client.js`): analytics sin afectar el SSR (que de todas formas está desactivado).

## Limitaciones honestas que debo mencionar si me preguntan

- Está en **Nuxt 3 RC12** (`package.json:13`), una versión release candidate antigua, no estable.
- **SSR desactivado** (`ssr: false`), por lo que el SEO depende de `useHead` inyectado en el navegador, no de renderizado en servidor.
- Hay al menos un typo conocido: `pages/index.vue:323` usa `campsus` en lugar de `campus` al filtrar por campus, y `pages/results.vue:281-282` hace `JSON.parse` de `sessionStorage` sin validar que exista.

## En resumen

Es un frontend de admisiones educativas con flujo de búsqueda, comparación de dos carreras, captura de leads y exportación de resultados, construido con Nuxt 3, Pinia, Tailwind y desplegado vía Docker y GitHub Actions.

---

# Guion estructurado para defensa en entrevista — Comparador de Carreras UPC

Aquí tienes un guion estructurado para defender el proyecto como si fueras tú quien lo desarrolló, con las decisiones técnicas y el porqué de cada una, todo basado en el código real del repositorio.

## 1. Qué es el proyecto y para quién sirve

Es el frontend del Comparador de Carreras de la UPC. Sirve para que futuros estudiantes busquen carreras universitarias, apliquen filtros, comparen dos opciones lado a lado y, al final, descarguen un PDF o envíen los resultados por correo. Ese último paso captura un lead (nombre, correo, celular, DNI, aceptación de términos) para el equipo de admisiones.

## 2. Decisión: Nuxt 3 como framework, configurado como SPA (ssr: false)

**Qué dice el código:** `nuxt.config.ts:12` tiene `ssr: false`; `package.json:13` usa `nuxt: 3.0.0-rc.12`.

**Por qué lo elegí:**
- La aplicación consume una API REST externa para casi toda su data (`/filters`, `/degrees`, `/results`, etc.), por lo que no necesitaba renderizado en servidor para cada petición.
- Como es una herramienta de uso interactivo (buscar, filtrar, comparar), el modelo de cliente único simplifica el despliegue y reduce la complejidad del servidor.
- Aun así, uso `useHead` en `pages/index.vue:392-448` y `pages/results.vue:767-823` para inyectar meta tags Open Graph y Twitter, de modo que al compartir un enlace se vea bien en redes, aunque el SEO puro dependa del navegador.

**Trade-off honesto:** Estamos en una release candidate antigua de Nuxt 3 y sin SSR. Si el proyecto creciera en tráfico público, migraría a una versión estable y evaluaría SSR o prerenderizado para las páginas públicas.

## 3. Decisión: Pinia como store único y centralizado

**Qué dice el código:** `store/index.ts:7` define `useGlobalStore`; `store/state.ts` declara el estado; `store/actions.ts` contiene las llamadas a la API.

**Por qué lo elegí:**
- Evitar el prop drilling entre `pages/index.vue` y `pages/results.vue`. Todo lo que viene de la API vive en un solo lugar: `dataFilters`, `dataDegrees`, `dataCommonComparisons`, `dataResults`, `dataLegalDocs`.
- Las acciones en `store/actions.ts:17-48` encapsulan la lógica de `useFetch`, por lo que los componentes solo se preocupan por consumir el estado, no por construir URLs ni manejar respuestas brutas.
- Tipado fuerte con TypeScript en `store/interfaces/IComparador.ts`, lo que da autocompletado y seguridad al trabajar con los datos de la API.

## 4. Decisión: Tailwind CSS con JIT y important: true

**Qué dice el código:** `tailwind.config.js:3-4` (`important: true`, `mode: "jit"`); paleta de marca en `tailwind.config.js:25-57` (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`).

**Por qué lo elegí:**
- Velocidad de construcción de UI sin escribir archivos CSS separados por componente.
- Consistencia de marca: los colores UPC están definidos una sola vez en el config y se reutilizan en todos los componentes con `@apply`.
- Los estilos están en bloques `<style lang="postcss" scoped>` dentro de cada componente (por ejemplo `pages/index.vue:451-508`), lo que evita fugas de estilos entre páginas.

## 5. Decisión: Arquitectura por capas (pages → components → store → API)

**Qué dice el código:**
- `pages/` contiene la lógica de ruta y orquestación (`index.vue`, `results.vue`).
- `components/` tiene UI pura y reutilizable (`FilterSection.vue`, `CareerList.vue`, `SliderComparisons.vue`, `Modal.vue`, `Icon/`).
- `store/` maneja estado y llamadas a red.

**Por qué lo elegí:**
- Separación clara de responsabilidades: las páginas deciden qué mostrar, los componentes deciden cómo se ve, y el store decide de dónde vienen los datos.
- Facilita pruebas y mantenimiento: si cambia un endpoint de la API, solo toco `store/actions.ts`.

## 6. Decisión: Middleware de guardia para la ruta /results

**Qué dice el código:** `middleware/results.ts:1-5` redirige a `/` si faltan `careerOne` y `careerTwo` en la query.

**Por qué lo elegí:**
- Evitar que el usuario aterrice directamente en `/results` sin haber seleccionado dos carreras, lo que rompería la tabla comparativa.
- Forzar el flujo de negocio correcto: primero eliges en el home, luego ves resultados.

## 7. Decisión: sessionStorage + query params para navegar entre páginas

**Qué dice el código:**
- `pages/index.vue:187-190` guarda `comparadorDesc`, `degreesList`, `results`, `comparedDegrees`.
- `pages/index.vue:377-380` hace `router.push` con `query: { careerOne, careerTwo }`.
- `pages/results.vue:280-282` lee esos datos de `sessionStorage`.

**Por qué lo elegí:**
- `sessionStorage` permite pasar objetos complejos (listado de carreras, resultados completos) sin saturar la URL.
- Los query params mantienen la URL compartible y navegable (el usuario puede copiar el link de `/results?careerOne=1&careerTwo=2`).
- Si el usuario recarga la página de resultados, los datos siguen disponibles en `sessionStorage`.

## 8. Decisión: vee-validate para el formulario de captura de leads

**Qué dice el código:** `pages/results.vue:249-263` importa `VForm`, `VField`, `defineRule`, `configure`; líneas 724-759 definen reglas y mensajes en español.

**Por qué lo elegí:**
- Validación declarativa integrada con Vue 3.
- Mensajes de error localizados en español (es requerido, no cumple con el formato, etc.), importante porque el público objetivo es hispanohablante.
- Campos mixtos: texto, email, select (género, tipo de documento), numérico con máscara de 8 o 9 dígitos para DNI y celular.

## 9. Decisión: @splidejs/vue-splide para el slider de comparaciones frecuentes

**Qué dice el código:** `components/SliderComparisons.vue:48-49` importa `Splide` y `SplideSlide`; usa options dinámicas según la cantidad de elementos.

**Por qué lo elegí:**
- Componente listo, táctil y responsive sin tener que construir un carrusel desde cero.
- Cambia automáticamente entre loop y slide si hay uno o varios elementos (`components/SliderComparisons.vue:67-69`).

## 10. Decisión: Google Tag Manager solo en cliente

**Qué dice el código:** `plugins/vue-gtm.client.js:1-12` inicializa `VueGtag` con `trackRouter(useRouter())`.

**Por qué lo elegí:**
- Analytics de conversión y navegación sin afectar el tiempo de carga inicial (el plugin tiene sufijo `.client`, por lo que solo corre en el navegador).
- El ID del contenedor GTM viene de `runtimeConfig.public.gtmContainerId`, configurable por entorno.

## 11. Decisión: Docker + docker-compose + GitHub Actions para despliegue

**Qué dice el código:**
- `Dockerfile`: `node:lts-alpine`, `npm run build`, puerto 4000, `CMD ["npm", "start"]`.
- `docker-compose.yml`: servicio web, mapea `4000:4000`.
- `.github/workflows/develop.yml`: push a `dev` → build de imagen → deploy por SSH a `/var/www/comparador-fe/`.

**Por qué lo elegí:**
- Entorno reproducible: lo que corro en local es idéntico a lo que corre en el servidor de desarrollo.
- CI/CD automático: cada push a `dev` construye y despliega sin intervención manual.
- Variables de entorno inyectadas desde `.github/environments/dev.env` (`.github/workflows/develop.yml:21`).

## 12. Decisiones de UX y detalles de implementación

- **Reset de scroll al cambiar de página:** `app.vue:9-11` usa el hook `page:finish` para hacer `window.scrollTo(0, 0)`. Esto evita que el usuario quede a mitad de página al navegar entre home y resultados.
- **Límite de selección:** en `pages/index.vue:270` está `selectionLimitFilters = 2`, y en `components/CareerList.vue:69` `maxSelectedCareer = 2`. Esto refuerza la regla de negocio: comparar exactamente dos carreras.
- **Filtros por chips en resultados:** `pages/results.vue:290-311` define grupos (`ig`, `ia`, `e`) que coinciden con el enum `Grouper` en `store/interfaces/IComparador.ts:80-84`, permitiendo filtrar la tabla comparativa por categoría de información.

## 13. Limitaciones honestas y qué mejoraría (madurez técnica)

Esto demuestra que conozco el código y no estoy vendiendo algo perfecto:

1. **Nuxt 3 RC12** (`package.json:13`): versión release candidate antigua. Hoy usaría una versión estable.
2. **SSR desactivado** (`nuxt.config.ts:12`): el SEO depende de `useHead` inyectado en el navegador, no de renderizado en servidor.
3. **Typos conocidos:** `pages/index.vue:323` usa `campsus` en lugar de `campus`; `tailwind.config.js:9` tiene `./asstes/` en lugar de `./assets/`.
4. **Validación defensiva faltante:** `pages/results.vue:281-282` hace `JSON.parse(sessionStorage.getItem(...))` sin verificar que exista, lo que puede lanzar excepción si el storage está vacío.
5. **Falta de tests:** no hay tests unitarios ni de E2E en el repositorio; el CI solo construye la imagen Docker.

## Cierre para la entrevista

"Este proyecto es un frontend de admisiones educativas construido con Nuxt 3, Pinia y Tailwind. Tomé decisiones pragmáticas: SPA para consumir una API externa sin complejidad de servidor, store centralizado para evitar prop drilling, middleware para proteger el flujo de navegación, y sessionStorage para pasar datos complejos entre páginas sin saturar la URL. Está desplegado con Docker y GitHub Actions para tener entornos reproducibles. Conozco sus limitaciones —Nuxt RC antiguo, sin SSR y algunos detalles por pulir— y eso es justamente lo que me permite mantenerlo y evolucionarlo con criterio."

Esto cierra la defensa. Si necesitas preparar respuestas más profundas sobre alguna decisión específica, puedes hacerlo directamente.

---

# Decisiones técnicas detalladas — Comparador de Carreras UPC

## 1. Decisión técnica: Stack Nuxt 3 + Tailwind CSS

**Qué se hizo:** Nuxt 3 (versión 3.0.0-rc.12) con Tailwind CSS en modo JIT y `important: true`, junto con los módulos oficiales `@nuxtjs/tailwindcss`, `@pinia/nuxt` y `@nuxtjs/dotenv`.

**Por qué:** Nuxt 3 ofrece un ecosistema moderno de Vue 3, rutas basadas en el sistema de archivos y `useRuntimeConfig` para variables de entorno públicas, ideal para una SPA que consume una API externa y necesita configuración por entorno sin recompilar. Tailwind permitió construir la UI rápidamente con utilidades consistentes y una paleta de marca UPC centralizada.

**Evidencia en el código:**
- `package.json:13` declara `nuxt: "3.0.0-rc.12"`.
- `nuxt.config.ts:12` configura `ssr: false` y la línea 13 registra los módulos de Tailwind y Pinia.
- `tailwind.config.js:3-4` activa `important: true` y `mode: "jit"`; las líneas 25-57 definen los colores `upc-red`, `upc-purple`, `upc-blue`, `upc-gray`.

**Qué decir en la entrevista:**
“Escogí Nuxt 3 por su integración nativa con Vue 3 y su manejo de configuración de entorno mediante `useRuntimeConfig`, lo que facilita conectar con una API externa sin recompilar por cada ambiente. Tailwind me permitió construir componentes de UI consistentes y rápidos, con los colores de marca UPC definidos en un solo lugar.”

## 2. Decisión técnica: Estado global con Pinia

**Qué se hizo:** Un único store Pinia llamado `globalStore` que centraliza el estado de la aplicación: `dataFilters`, `dataDegrees`, `dataCommonComparisons`, `dataResults` y `dataLegalDocs`.

**Por qué:** Evitar el prop drilling entre páginas y componentes, y tener una única fuente de verdad para los datos que vienen de la API. Además, usar TypeScript con interfaces en `store/interfaces/IComparador.ts` da seguridad al tipar las respuestas de la API.

**Evidencia en el código:**
- `store/index.ts:7` define el store con `defineStore("globalStore", ...)`.
- `store/state.ts:17-22` declara el estado inicial con todos los campos en `null`.
- `store/actions.ts:17-48` contiene las acciones que llaman a la API mediante `useFetch` y guardan el resultado en `this.data*`.
- `store/interfaces/IComparador.ts:1-92` define interfaces como `Filters`, `Degrees`, `Results`, `LegalDocs` y el enum `Grouper`.

**Qué decir en la entrevista:**
“Usé Pinia porque es el store oficial de Vue 3 y permite tener un estado centralizado y tipado con TypeScript. Así, cualquier componente puede acceder a los datos de la API sin tener que pasar props manualmente por varios niveles, y las acciones encapsulan la lógica de `useFetch`.”

## 3. Decisión técnica: Arquitectura por capas (pages → components → store)

**Qué se hizo:** Separar la aplicación en páginas (`pages/`), componentes UI reutilizables (`components/`) y lógica de estado/red (`store/`).

**Por qué:** Cada capa tiene una responsabilidad clara: las páginas orquestan la navegación y el flujo de negocio, los componentes solo se encargan de la presentación, y el store maneja la obtención y guardado de datos. Esto facilita el mantenimiento y hace que los componentes sean más fáciles de reutilizar y probar.

**Evidencia en el código:**
- `pages/index.vue` y `pages/results.vue` contienen la lógica de navegación y llamadas al store.
- `components/FilterSection.vue`, `components/CareerList.vue` y `components/SliderComparisons.vue` son componentes de presentación puros.
- `store/actions.ts` centraliza todas las llamadas a endpoints como `/filters`, `/degrees` y `/results`.

**Qué decir en la entrevista:**
“Organicé el proyecto por capas para separar responsabilidades: las páginas deciden qué mostrar, los componentes deciden cómo se ve, y el store decide de dónde vienen los datos. Si cambia un endpoint de la API, solo toco el store, no los componentes.”

## 4. Decisión técnica: Middleware de guardia para la ruta /results

**Qué se hizo:** Un middleware de ruta en `middleware/results.ts` que redirige a `/` si la ruta `/results` no recibe los query params `careerOne` y `careerTwo`.

**Por qué:** Evitar que el usuario aterrice directamente en la página de resultados sin haber seleccionado dos carreras primero, lo que rompería la tabla comparativa y forzaría el flujo de negocio correcto.

**Evidencia en el código:**
- `middleware/results.ts:1-5` implementa `defineNuxtRouteMiddleware` y usa `navigateTo("/")` cuando faltan los parámetros.
- `pages/results.vue:269-271` registra el middleware con `definePageMeta({ middleware: ["results"] })`.

**Qué decir en la entrevista:**
“Implementé un middleware de guardia para proteger la ruta de resultados. Si el usuario intenta entrar a `/results` sin haber elegido dos carreras, lo redirijo al inicio. Esto garantiza que la página de comparación siempre tenga los datos necesarios para renderizar.”

## 5. Decisión técnica: Puente entre páginas con sessionStorage y query params

**Qué se hizo:** Usar `sessionStorage` para pasar objetos complejos (`degreesList`, `results`, `comparedDegrees`, `comparadorDesc`) entre el home y la página de resultados, y query params para los IDs de las carreras seleccionadas.

**Por qué:** `sessionStorage` permite transportar datos estructurados sin saturar la URL, mientras que los query params hacen que la URL de resultados sea compartible y navegable directamente.

**Evidencia en el código:**
- `pages/index.vue:187-190` guarda `comparadorDesc`, `degreesList` y `results` en `sessionStorage`.
- `pages/index.vue:377-380` hace `router.push` con `query: { careerOne, careerTwo }`.
- `pages/results.vue:280-282` lee esos datos de `sessionStorage` al montar la página.

**Qué decir en la entrevista:**
“Combiné `sessionStorage` para pasar objetos complejos entre páginas y query params para los IDs de las carreras, de modo que el usuario pueda compartir el enlace de resultados y, al recargar, los datos sigan disponibles sin perder el estado.”

## 6. Decisión técnica: Formularios validados con vee-validate

**Qué se hizo:** Implementar el formulario de captura de leads en `pages/results.vue` con vee-validate, definiendo reglas personalizadas y mensajes de error en español.

**Por qué:** El público objetivo es hispanohablante, por lo que era necesario validar campos como nombre, apellido, email, celular (9 dígitos iniciando en 9), DNI (8 dígitos) y aceptación de términos, con mensajes claros en el idioma del usuario.

**Evidencia en el código:**
- `pages/results.vue:249-263` importa `Form`, `Field`, `defineRule` y `configure` de vee-validate.
- `pages/results.vue:439-502` define el array `dataForm` con campos tipo text, select, email y sus reglas.
- `pages/results.vue:724-759` registra reglas como `required`, `email`, `numeric`, `regex`, `alpha_spaces` y configura mensajes en español.

**Qué decir en la entrevista:**
“Usé vee-validate porque ofrece validación declarativa integrada con Vue 3. Personalicé los mensajes en español y agregué reglas específicas para DNI y celular peruano, lo que mejora la experiencia del usuario al capturar leads para admisiones.”

## 7. Decisión técnica: Slider de comparaciones con @splidejs/vue-splide

**Qué se hizo:** Integrar el componente `SliderComparisons.vue` usando `@splidejs/vue-splide` para mostrar las “Comparaciones Frecuentes” en el home.

**Por qué:** Necesitaba un carrusel táctil, responsive y fácil de configurar sin construir uno desde cero. Además, el slider cambia automáticamente entre modo loop y slide según si hay uno o varios elementos.

**Evidencia en el código:**
- `components/SliderComparisons.vue:48-49` importa `Splide` y `SplideSlide` de `@splidejs/vue-splide`.
- `components/SliderComparisons.vue:67-79` define las opciones del slider, incluyendo `type` dinámico y `arrows` condicionales.

**Qué decir en la entrevista:**
“Elegí Splide porque es un carrusel ligero y accesible que se integra bien con Vue 3. Me permitió mostrar las comparaciones frecuentes de forma responsive sin escribir lógica de deslizamiento manual.”

## 8. Decisión técnica: Analytics (GTM) solo en cliente

**Qué se hizo:** Crear un plugin Nuxt en `plugins/vue-gtm.client.js` que inicializa `vue-gtag-next` solo en el navegador y hace tracking de cambios de ruta.

**Por qué:** Como la aplicación es una SPA (`ssr: false`), el analytics solo necesita correr en el cliente. Usar el sufijo `.client` evita que el plugin se ejecute en el servidor y evita errores de hidratación.

**Evidencia en el código:**
- `plugins/vue-gtm.client.js:1-12` importa `VueGtag` y `trackRouter`, y usa `useRuntimeConfig().public.gtmContainerId`.
- `nuxt.config.ts:8-10` expone `gtmContainerId` en `runtimeConfig.public`.

**Qué decir en la entrevista:**
“Configuré Google Tag Manager como un plugin solo de cliente para hacer tracking de navegación y eventos sin afectar el rendimiento de carga inicial, ya que la aplicación no usa renderizado en servidor.”

## 9. Decisión técnica: Despliegue con Docker y GitHub Actions

**Qué se hizo:** Containerizar la aplicación con un `Dockerfile` basado en `node:lts-alpine`, orquestar con `docker-compose.yml` en el puerto 4000, y automatizar el despliegue con GitHub Actions en `.github/workflows/develop.yml`.

**Por qué:** Tener un entorno reproducible entre desarrollo y producción, y permitir que cada push a la rama `dev` construya la imagen y despliegue por SSH al servidor de desarrollo sin intervención manual.

**Evidencia en el código:**
- `Dockerfile:1` usa `FROM node:lts-alpine`, la línea 17 corre `npm run build` y las líneas 23-24 definen `NUXT_HOST` y `NUXT_PORT`.
- `docker-compose.yml:10-11` expone el puerto `4000:4000`.
- `.github/workflows/develop.yml:1-67` define los jobs `initialize`, `test` y `deployment`.

**Qué decir en la entrevista:**
“Contenerizar la aplicación con Docker garantiza que lo que corro en local sea idéntico a lo que corre en el servidor. El pipeline de GitHub Actions automatiza el build y el despliegue por SSH en cada push a `dev`, lo que acelera la entrega continua.”

## 10. Decisión técnica: UX — reset de scroll y límite de selección a 2 carreras

**Qué se hizo:** Resetear el scroll al cambiar de página mediante el hook `page:finish` en `app.vue`, y limitar la selección a exactamente dos carreras tanto en filtros como en la lista de carreras.

**Por qué:** Mejorar la experiencia de navegación (el usuario no queda a mitad de página al cambiar de vista) y reforzar la regla de negocio del comparador: comparar dos opciones, no más ni menos.

**Evidencia en el código:**
- `app.vue:9-11` usa `nuxtApp.hook("page:finish", ...)` para hacer `window.scrollTo(0, 0)`.
- `pages/index.vue:270` define `selectionLimitFilters = 2`.
- `components/CareerList.vue:69` define `maxSelectedCareer = 2`.

**Qué decir en la entrevista:**
“Agregué detalles de UX como el reset de scroll al cambiar de página y el límite estricto de dos carreras seleccionadas, porque el propósito del producto es comparar exactamente dos opciones y el usuario no debe perder el contexto al navegar.”

## 11. Qué cambiarías o qué limita la arquitectura actual (madurez técnica)

- **Versión de Nuxt obsoleta:** `package.json:13` usa `3.0.0-rc.12`, una release candidate antigua. Evaluaría migrar a una versión estable de Nuxt 3.
- **Sin SSR:** `nuxt.config.ts:12` tiene `ssr: false`, por lo que el SEO depende de `useHead` inyectado en el navegador, no de renderizado en servidor.
- **Puente frágil con sessionStorage:** `pages/results.vue:281-282` hace `JSON.parse` sin validar que exista el dato, lo que puede lanzar excepción si el storage está vacío.

---

# Preguntas técnicas más probables en la entrevista — Comparador de Carreras UPC

Aquí tienes las preguntas técnicas más probables que te harán sobre este proyecto, con la respuesta recomendada y la evidencia del código para que la cites si te piden detalles.

## 1. ¿Cómo se gestiona el estado global y cómo se consumen los datos de la API?

**Respuesta recomendada:**
Se usa un único store Pinia llamado `globalStore` que centraliza todo el estado de la aplicación (`dataFilters`, `dataDegrees`, `dataCommonComparisons`, `dataResults`, `dataLegalDocs`). Las acciones del store encapsulan las llamadas a la API mediante `useFetch` y guardan la respuesta directamente en el estado, por lo que los componentes solo consumen datos ya resueltos.

**Evidencia:**
- `store/index.ts:7` — `defineStore("globalStore", { state, getters, actions })`.
- `store/state.ts:17-22` — estado inicial con todos los campos en `null`.
- `store/actions.ts:17-48` — acciones como `getDataFilters`, `getDataDegrees`, `getDataResults` que llaman a endpoints como `/filters`, `/degrees` y `/results`.

**Límite honesto que puedes mencionar:**
“Todas las peticiones dependen de una única `baseUrl` de `runtimeConfig`, pero no hay una capa de interceptores ni manejo centralizado de errores de red; cada acción y componente maneja su propio `try/catch`.”

## 2. ¿Cómo evitas que un usuario acceda directamente a `/results` sin haber seleccionado dos carreras?

**Respuesta recomendada:**
Se implementó un middleware de ruta en `middleware/results.ts` que valida la presencia de los query params `careerOne` y `careerTwo`. Si faltan, redirige al inicio (`/`). La página `results.vue` registra ese middleware mediante `definePageMeta`.

**Evidencia:**
- `middleware/results.ts:1-5` — `defineNuxtRouteMiddleware` con `navigateTo("/")` cuando faltan los parámetros.
- `pages/results.vue:269-271` — `definePageMeta({ middleware: ["results"] })`.

**Límite honesto que puedes mencionar:**
“El middleware solo valida que existan los query params, pero no verifica que esos IDs correspondan a carreras reales en la API.”

## 3. ¿Cómo se comunican los datos entre la página de inicio y la de resultados?

**Respuesta recomendada:**
Se combina `sessionStorage` para pasar objetos complejos (`degreesList`, `results`, `comparedDegrees`, `comparadorDesc`) y query params para los IDs de las carreras seleccionadas. Así el usuario puede compartir el enlace de resultados y, al recargar, los datos siguen disponibles.

**Evidencia:**
- `pages/index.vue:187-190` — `sessionStorage.setItem` para guardar descripción, listado y resultados.
- `pages/index.vue:377-380` — `router.push` con `query: { careerOne, careerTwo }`.
- `pages/results.vue:280-282` — `sessionStorage.getItem` y `JSON.parse` al montar la página.

**Límite honesto que puedes mencionar:**
“En `pages/results.vue:281-282` se hace `JSON.parse` sin validar que el valor exista, lo que puede lanzar excepción si `sessionStorage` está vacío.”

## 4. ¿Cómo manejan los estilos y la identidad visual de la UPC?

**Respuesta recomendada:**
Se usa Tailwind CSS en modo JIT con `important: true`, y la paleta de marca está centralizada en `tailwind.config.js` (colores `upc-red`, `upc-purple`, `upc-blue`, `upc-gray`). Los componentes aplican estos estilos mediante `@apply` en bloques `<style lang="postcss" scoped>`.

**Evidencia:**
- `tailwind.config.js:3-4` — `important: true` y `mode: "jit"`.
- `tailwind.config.js:25-57` — definición de colores de marca UPC.
- `pages/index.vue:451-508` — estilos scoped con `@apply` y clases de utilidad.

**Límite honesto que puedes mencionar:**
“`tailwind.config.js:9` tiene una ruta con typo (`./asstes/` en lugar de `./assets/`), aunque no afecta en la práctica porque los estilos se importan directamente en los componentes.”

## 5. ¿Cómo validan el formulario de captura de leads en la página de resultados?

**Respuesta recomendada:**
Se usa `vee-validate` con `VForm`, `VField` y reglas personalizadas (`required`, `email`, `numeric`, `regex`, `alpha_spaces`). Los mensajes de error están configurados en español mediante `configure({ generateMessage })`, adaptados al público hispanohablante.

**Evidencia:**
- `pages/results.vue:249-263` — importación de `Form`, `Field`, `defineRule` y `configure`.
- `pages/results.vue:439-502` — definición de `dataForm` con campos de texto, select, email y sus reglas.
- `pages/results.vue:724-759` — registro de reglas y mensajes de validación en español.

**Límite honesto que puedes mencionar:**
“La validación del celular usa `regex:^[9]` y `max:9|min:9`, pero no hay máscara de input en tiempo real; el usuario puede escribir letras y el error solo se muestra al enviar.”

## 6. ¿Cómo despliegan el proyecto y qué hace el pipeline de CI/CD?

**Respuesta recomendada:**
La aplicación se conteneriza con Docker (`node:lts-alpine`), se construye con `npm run build` y se expone en el puerto 4000. El pipeline de GitHub Actions se dispara en push a la rama `dev`, construye la imagen y despliega por SSH al servidor de desarrollo en `/var/www/comparador-fe/`.

**Evidencia:**
- `Dockerfile:1-26` — imagen base, `npm install --legacy-peer-deps`, `npm run build`, `NUXT_PORT=4000`.
- `docker-compose.yml:1-11` — servicio web, mapeo `4000:4000`.
- `.github/workflows/develop.yml:1-67` — jobs `initialize`, `test` y `deployment` con SSH al servidor.

**Límite honesto que puedes mencionar:**
“El pipeline solo corre en pushes a `dev` y el job `test` solo construye y derriba el stack; no incluye tests unitarios ni de integración automatizados.”

## 7. ¿Cómo implementan el analytics con Google Tag Manager?

**Respuesta recomendada:**
Se creó un plugin de Nuxt solo de cliente (`plugins/vue-gtm.client.js`) que inicializa `vue-gtag-next` con el ID del contenedor GTM proveniente de `runtimeConfig.public.gtmContainerId` y hace tracking de cambios de ruta con `trackRouter(useRouter())`.

**Evidencia:**
- `plugins/vue-gtm.client.js:1-12` — importación de `VueGtag`, `trackRouter` y uso de `useRuntimeConfig().public`.
- `nuxt.config.ts:8-10` — `gtmContainerId` expuesto en `runtimeConfig.public`.

**Límite honesto que puedes mencionar:**
“Al ser un plugin `.client`, solo se ejecuta en el navegador, lo cual es correcto para una SPA, pero no captura eventos de renderizado en servidor (aunque `ssr` está desactivado).”

## 8. ¿Cómo manejan el SEO y las meta tags sociales (Open Graph, Twitter)?

**Respuesta recomendada:**
Cada página usa `useHead` para inyectar dinámicamente `titleTemplate`, meta tags de descripción, palabras clave, verificación de Facebook, y etiquetas `og:` y `twitter:` con título, descripción, URL e imagen.

**Evidencia:**
- `pages/index.vue:392-448` — bloque `useHead` con meta tags sociales y Open Graph.
- `pages/results.vue:767-823` — mismo patrón de `useHead` en la página de resultados.

**Límite honesto que puedes mencionar:**
“Como `ssr: false` en `nuxt.config.ts:12`, las meta tags se inyectan en el cliente; rastreadores que no ejecuten JavaScript no verán esas etiquetas dinámicas.”

## 9. ¿Cuáles son los principales riesgos o bugs que has identificado en el código?

**Respuesta recomendada:**
He detectado al menos tres puntos débiles: un typo en el filtro de campus (`campsus` en lugar de `campus`), una condición en el filtro de escuela que puede impedir la reejecución al vaciarse, y un `JSON.parse` sin validación de `null` en `sessionStorage`. Además, el proyecto usa Nuxt 3 en versión release candidate antigua.

**Evidencia:**
- `pages/index.vue:323` — `degreesParams.campsus` en lugar de `campus`.
- `pages/index.vue:297` — condición `degreesParams.school !== previousFilter || degreesParams.school === ""`.
- `pages/results.vue:281-282` — `JSON.parse(sessionStorage.getItem(...))` sin validar existencia.
- `package.json:13` — `nuxt: "3.0.0-rc.12"`.

**Límite honesto / mejora que podrías proponer:**
“Migraría a una versión estable de Nuxt 3, corregiría los typos y agregaría validación defensiva antes de parsear `sessionStorage`.”

## 10. ¿Qué cambiarías en la arquitectura si tuvieras que reescribir partes del proyecto?

**Respuesta recomendada:**
Separaría la lógica de llamadas a API del store Pinia en composables o servicios dedicados, para que el store solo maneje estado y no esté acoplado a `useFetch`. También agregaría tests unitarios para las acciones del store y los componentes críticos, y evaluaría habilitar SSR o prerenderizado para mejorar el SEO.

**Evidencia:**
- `store/actions.ts:17-48` — acciones que mezclan lógica de red y asignación de estado.
- `pages/index.vue:166-224` — lógica de negocio mezclada con presentación en la página.
- `nuxt.config.ts:12` — `ssr: false`.

**Mejora que podrías proponer:**
“Extraería las llamadas a API en composables (por ejemplo `useDegreesApi`, `useResultsApi`) y dejaría al store solo como contenedor de estado reactivo, facilitando pruebas y reutilización.”

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi Rol en el Proyecto

Fui desarrollador frontend responsable de la implementación de la aplicación web `@comparador`, una herramienta de comparación construida con Nuxt 3. Mi trabajo abarcó desde la estructura de páginas y componentes reutilizables hasta la gestión de estado global y la integración de formularios validados.

### Responsabilidades principales

- Desarrollo de las vistas principales (`index.vue` y `results.vue`) utilizando Nuxt 3 en modo SPA (`ssr: false`).
- Creación de componentes de interfaz reutilizables con Tailwind CSS: botones, campos de texto, checkboxes, dropdowns, modales, sliders y secciones de filtro.
- Gestión del estado global con Pinia (store con `state`, `actions` e interfaces tipadas en TypeScript).
- Implementación de formularios con validación usando Vee-Validate y sus reglas asociadas.
- Integración de carruseles y sliders comparativos con Splide.js (`@splidejs/vue-splide`).
- Configuración de analítica y seguimiento con vue-gtag-next (Google Tag Manager).
- Manejo de variables de entorno con `@nuxtjs/dotenv` y `runtimeConfig` en `nuxt.config.ts`.
- Diseño de transiciones entre páginas con `pageTransition` (modo `out-in`).
- Consumo de APIs y manejo de respuestas para mostrar resultados de comparación.

## Aprendizajes y Logros Técnicos

### Vue 3 y Composition API
Profundicé en el uso de `<script setup>`, `ref`, `reactive`, `computed` y `watch` para construir componentes reactivos y mantenibles.

### Nuxt 3
Aprendí a configurar una aplicación Nuxt 3 con módulos (Tailwind, Pinia, Dotenv), a manejar el enrutamiento basado en archivos en `pages/`, y a trabajar con `runtimeConfig` para variables de entorno públicas.

### Pinia
Implementé una store centralizada con TypeScript, separando estado, acciones e interfaces, lo que mejoró la previsibilidad y el tipado de los datos compartidos entre componentes.

### Tailwind CSS
Gané fluidez en la construcción de interfaces responsivas y personalizadas utilizando clases de utilidad, incluyendo el manejo de estados hover, focus y breakpoints responsivos.

### Validación de formularios
Integré Vee-Validate para validar campos de forma declarativa, mejorando la experiencia del usuario con mensajes de error claros y feedback en tiempo real.

### TypeScript
Apliqué tipado estático a props, emits, estados de Pinia y interfaces de datos, reduciendo errores en tiempo de ejecución y mejorando la documentación automática del código.

### Gestión de activos y transiciones
Configuré transiciones de página con Nuxt y trabajé con assets estáticos (imágenes, estilos) dentro de la estructura del proyecto.

### Despliegue y contenedores
Familiaricé con el uso de Dockerfile y docker-compose para empaquetar la aplicación, así como con los scripts de build, dev, generate y preview de Nuxt.

## Stack Tecnológico

- **Framework:** Nuxt 3 (Vue 3)
- **Estilos:** Tailwind CSS
- **Estado:** Pinia
- **Formularios:** Vee-Validate
- **Carrusel:** Splide.js
- **Analítica:** vue-gtag-next (GTM)
- **Variables de entorno:** @nuxtjs/dotenv
- **Lenguaje:** TypeScript
- **Contenedores:** Docker / Docker Compose

---

# rol seccion complementaria

## Mi rol

Fui el desarrollador frontend responsable del Comparador de Carreras de la UPC, una aplicación SPA construida con Nuxt 3. Mi trabajo abarcó desde la arquitectura de componentes hasta la integración con la API backend, el despliegue contenedorizado y la configuración del pipeline de CI/CD.

Responsabilidades principales

- Diseño e implementación de la interfaz de usuario con Vue 3 + Nuxt 3 (ssr: false) y Tailwind CSS en modo JIT.
- Construcción de componentes reutilizables: FilterSection, CareerList, SliderComparisons, Modal, BasicModal, TextField, DropdownField, entre otros.
- Gestión de estado global con Pinia (store/globalStore), centralizando datos de filtros, carreras, comparaciones frecuentes, resultados y documentos legales.
- Consumo de API REST externa mediante useFetch en acciones de Pinia (/filters, /degrees, /common-comparisons, /results, /legal-documents, /download-pdf, /send-email, /contact).
- Implementación del flujo de navegación entre el home y la página de resultados usando sessionStorage para objetos complejos y query params para los IDs de las carreras seleccionadas.
- Creación de un middleware de guardia (middleware/results.ts) que impide el acceso directo a /results sin haber seleccionado dos carreras.
- Validación de formularios de captura de leads con vee-validate, incluyendo reglas en español para DNI, celular, email y aceptación de términos.
- Integración de Google Tag Manager solo en cliente mediante plugin de Nuxt (vue-gtm.client.js).
- Containerización de la aplicación con Docker (node:lts-alpine, puerto 4000) y configuración de docker-compose.yml.
- Configuración del pipeline de GitHub Actions (.github/workflows/develop.yml) para build automático y despliegue por SSH al servidor de desarrollo en cada push a la rama dev.

Decisiones técnicas que tomé
Decisión	Justificación
Nuxt 3 como SPA (ssr: false)	La aplicación consume una API externa para casi toda su data; el modelo de cliente único simplificó el despliegue y el flujo interactivo de búsqueda y comparación.
Pinia con un único store	Evitar prop drilling entre páginas y componentes, y tener una única fuente de verdad tipada con TypeScript.
Tailwind con important: true y paleta UPC centralizada	Consistencia de marca (upc-red, upc-purple, upc-blue, upc-gray) y velocidad de construcción de UI sin CSS suelto por componente.
sessionStorage + query params	Pasar objetos complejos entre páginas sin saturar la URL, manteniendo enlaces compartibles y navegables.
Middleware de guardia en /results	Forzar el flujo de negocio: el usuario debe elegir dos carreras antes de ver la tabla comparativa.
Docker + GitHub Actions	Entornos reproducibles y despliegue automático en cada push a dev.

Aprendizajes clave

### Técnicos

- **Nuxt 3 en versión release candidate (3.0.0-rc.12):** aprendí a trabajar con una versión no estable, gestionar runtimeConfig, módulos oficiales y el ciclo de vida de una SPA sin SSR.
- **Estado global con Pinia:** comprendí cuándo centralizar datos y cuándo dejar estado local en componentes para evitar re-renders innecesarios.
- **Comunicación entre páginas sin URL sobrecargada:** usar sessionStorage para objetos grandes y query params solo para identificadores simples.
- **Validación de formularios en español con vee-validate:** adaptar reglas y mensajes al idioma del usuario mejora la experiencia de captura de leads.
- **Despliegue contenedorizado:** construir imágenes Docker optimizadas (--legacy-peer-deps) y automatizar el despliegue por SSH con GitHub Actions.

### Blandos y de criterio

- **Detectar límites de la arquitectura:** identifiqué typos (campsus en lugar de campus), JSON.parse sin validación de null en sessionStorage, y la falta de tests automatizados.
- **Honestidad técnica en entrevistas:** reconocer que Nuxt 3 RC12 es antigua y que, si iniciara el proyecto hoy, evaluaría una versión estable y posiblemente SSR para mejorar el SEO.
- **Documentar decisiones:** dejar claro por qué se eligió cada tecnología, no solo qué se usó, facilita el mantenimiento futuro y la incorporación de nuevos integrantes.

### Qué haría diferente hoy

1. Migrar a una versión estable de Nuxt 3 y evaluar habilitar SSR o prerenderizado para las páginas públicas.
2. Extraer las llamadas a API en composables dedicados, dejando al store Pinia solo como contenedor de estado.
3. Agregar tests unitarios para las acciones del store y los componentes críticos (CareerList, FilterSection, formulario de leads).
4. Corregir los typos conocidos y agregar validación defensiva antes de parsear datos de sessionStorage.
5. Implementar un sistema de componentes dinámico (`<component :is="...">`) si el catálogo de UI crece, evitando editar archivos centrales cada vez que se agregue un componente nuevo.