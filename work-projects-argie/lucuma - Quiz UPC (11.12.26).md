# Onboarding - Quiz UPC
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## Informe del Proyecto: PE-UPC-FE-QUIZZ

### 1. Resumen Ejecutivo

PE-UPC-FE-QUIZZ es el frontend de una aplicación tipo quiz vocacional para la Universidad Peruana de Ciencias Aplicadas (UPC). Permite a los usuarios responder un cuestionario para obtener carreras recomendadas y dejar sus datos de contacto para admisiones.

Está construido como una SPA (Single Page Application) con Nuxt 3, consumiendo una API REST externa para obtener contenido dinámico (banner, preguntas, resultados, documentos legales) y enviando los datos del formulario de inscripción.

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### El problema

El proyecto PE-UPC-FE-QUIZZ resuelve dos problemas concretos de la Universidad Peruana de Ciencias Aplicadas (UPC):

1. **Orientación vocacional**: Estudiantes de secundaria o postulantes no saben qué carrera estudiar. Tienen dudas sobre sus intereses, disponibilidad de tiempo y perfil vocacional, y no cuentan con una herramienta guiada que los ayude a identificar carreras compatibles con su perfil.
2. **Captación de leads para admisiones**: El equipo de admisiones necesita capturar datos de contacto de interesados (nombre, email, celular, DNI, género, aceptación de términos y preferencias de marketing) para hacer seguimiento comercial y asesoramiento personalizado. Sin un formulario integrado al final del quiz, esos datos se pierden o se capturan de forma desordenada.

Además, el proyecto resuelve el problema de atribución de marketing: permite capturar parámetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) al enviar el formulario, para saber de qué campaña proviene cada lead.

### ¿Es un problema real en el mercado?

Sí. Es un problema muy común y crítico en el sector educativo superior, especialmente en universidades privadas que compiten por matrícula:

- **Mercado de edtech y orientación vocacional**: Existen pruebas vocacionales genéricas, pero una universidad necesita una herramienta alineada a su propio portafolio de carreras y a su proceso de admisión interno.
- **Captación de leads educativos**: El costo de adquisición de un estudiante (CAC) es alto. Tener un canal digital que califique al interesado y capture sus datos de contacto es esencial para el equipo de marketing y admisiones.
- **Medición de ROI en marketing**: Las instituciones invierten en publicidad digital y necesitan saber qué campaña genera más inscripciones. Sin parámetros UTM integrados al formulario, no pueden medir el retorno de cada fuente de tráfico.

Este frontend no es solo un "quiz bonito"; es una herramienta de negocio que conecta al usuario con la oferta académica de la universidad y entrega leads calificados al área de admisiones.

### Valor entregado

| Para el usuario | Para la universidad |
|-----------------|---------------------|
| Descubre carreras compatibles con su perfil | Captura datos de contacto calificados |
| Experiencia guiada y sin fricción | Mide ROI de campañas mediante UTM |
| Información clara sobre beneficios de cada carrera | Automatiza el flujo inicial de admisión |

Límite honesto que puedes mencionar:
"El proyecto está scoped a una sola institución (UPC) y depende de una API externa que no está en este repositorio, por lo que no es un marketplace general de carreras ni resuelve todo el embudo de matrícula, solo la etapa de orientación vocacional y captura de lead inicial."

Qué decir en la entrevista:
"Resuelve un problema real de admisiones educativas: ayudar a un estudiante indeciso a descubrir qué carrera le conviene mediante un cuestionario interactivo, y darle a la universidad un canal automatizado para capturar leads calificados con parámetros de marketing sin que un asesor tenga que atender cada consulta manualmente."

---

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado? — Complemento

### El problema

El proyecto PE-UPC-FE-QUIZZ resuelve dos problemas concretos de la Universidad Peruana de Ciencias Aplicadas (UPC):

1. **Orientación vocacional**: Estudiantes de secundaria o postulantes no saben qué carrera estudiar. Tienen dudas sobre sus intereses, disponibilidad de tiempo y perfil vocacional, y no cuentan con una herramienta guiada que los ayude a identificar carreras compatibles con su perfil.
2. **Captación de leads para admisiones**: El equipo de admisiones necesita capturar datos de contacto de interesados (nombre, email, celular, DNI, género, aceptación de términos y preferencias de marketing) para hacer seguimiento comercial y asesoramiento personalizado. Sin un formulario integrado al final del quiz, esos datos se pierden o se capturan de forma desordenada.

Además, el proyecto resuelve el problema de atribución de marketing: permite capturar parámetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) al enviar el formulario, para saber de qué campaña proviene cada lead.

### ¿Es un problema real en el mercado?

Sí. Es un problema muy común y crítico en el sector educativo superior, especialmente en universidades privadas que compiten por matrícula:

- **Mercado de edtech y orientación vocacional**: Existen pruebas vocacionales genéricas, pero una universidad necesita una herramienta alineada a su propio portafolio de carreras y a su proceso de admisión interno.
- **Captación de leads educativos**: El costo de adquisición de un estudiante (CAC) es alto. Tener un canal digital que califique al interesado y capture sus datos de contacto es esencial para el equipo de marketing y admisiones.
- **Medición de ROI en marketing**: Las instituciones invierten en publicidad digital y necesitan saber qué campaña genera más inscripciones. Sin parámetros UTM integrados al formulario, no pueden medir el retorno de cada fuente de tráfico.

Este frontend no es solo un "quiz bonito"; es una herramienta de negocio que conecta al usuario con la oferta académica de la universidad y entrega leads calificados al área de admisiones.

### Valor entregado

| Para el usuario | Para la universidad |
|-----------------|---------------------|
| Descubre carreras compatibles con su perfil | Captura datos de contacto calificados |
| Experiencia guiada y sin fricción | Mide ROI de campañas mediante UTM |
| Información clara sobre beneficios de cada carrera | Automatiza el flujo inicial de admisión |

Límite honesto que puedes mencionar:
"El proyecto está scoped a una sola institución (UPC) y depende de una API externa que no está en este repositorio, por lo que no es un marketplace general de carreras ni resuelve todo el embudo de matrícula, solo la etapa de orientación vocacional y captura de lead inicial."

Qué decir en la entrevista:
"Resuelve un problema real de admisiones educativas: ayudar a un estudiante indeciso a descubrir qué carrera le conviene mediante un cuestionario interactivo, y darle a la universidad un canal automatizado para capturar leads calificados con parámetros de marketing sin que un asesor tenga que atender cada consulta manualmente."

---

### 2. Entorno de Ejecución

#### 2.1 Stack Tecnológico

| Capa | Tecnología | Versión |
|------|------------|---------|
| Framework | Nuxt | 3.0.0-rc.12 |
| Lenguaje | TypeScript / Vue 3 | Composition API (`<script setup>`) |
| Estilos | Tailwind CSS (JIT) | `@nuxtjs/tailwindcss` ^6.1.2 |
| Gestión de estado | Pinia | ^2.0.11 (`@pinia/nuxt`) |
| Validación de formularios | vee-validate | ^4.7.3 + `@vee-validate/rules` |
| Utilidades Vue | @vueuse/core | ^9.13.0 |
| Analítica / Marketing | vue-gtag-next (GTM) | Plugin cliente |
| Variables de entorno | @nuxtjs/dotenv | ^1.4.1 |
| Runtime | Node.js LTS Alpine | Docker |

#### 2.2 Scripts Disponibles (package.json)

```
npm run dev     # Servidor de desarrollo (http://localhost:3000)
npm run build   # Build para producción
npm run preview # Vista previa del build de producción
npm run start   # Servidor de producción (nuxt start)
npm run generate# Generación estática (nuxt generate)
```

#### 2.3 Docker

- **Dockerfile:** Imagen `node:lts-alpine`, instala dependencias con `--legacy-peer-deps`, corre `npm run build` y expone el puerto 3000 (`NUXT_HOST=0.0.0.0`, `NUXT_PORT=3000`). Incluye el script `wait` para dependencias de servicios.
- **docker-compose.yml:** Servicio web, mapeo de puertos `3200:3000`, imagen parametrizada con `${REPO}upc-quiz-front${TAG}`. Comando: `npm run build && npm start`.

#### 2.4 Configuración Clave (nuxt.config.ts)

- **SSR desactivado** (`ssr: false`) → aplicación completamente renderizada en cliente.
- **Transiciones de página:** `out-in` con clase `page`.
- **Runtime config público:** `baseUrl` (API) y `gtmContainerId` (Google Tag Manager).
- **Módulos:** `@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@nuxtjs/dotenv`.
- **TypeScript:** extiende la configuración generada por Nuxt (`.nuxt/tsconfig.json`).

### 3. Arquitectura y Estructura de Directorios

```
PE-UPC-FE-QUIZZ/
├── api.js                    # Utilidad de llamadas a la API (useFetch)
├── app.vue                   # Componente raíz (layout default + transiciones)
├── nuxt.config.ts            # Configuración de Nuxt 3
├── tailwind.config.js        # Tailwind JIT, marca UPC (colores, fuentes)
├── tsconfig.json             # TypeScript (extiende .nuxt/tsconfig)
├── Dockerfile                # Imagen Node Alpine + build
├── docker-compose.yml        # Orquestación (puerto 3200:3000)
├── package.json              # Dependencias y scripts
├── .github/                  # CI/CD (si aplica)
├── assets/
│   ├── css/                  # fonts.css, tailwind.css
│   ├── fonts/                # Solano, Zizou (tipografía UPC)
│   ├── svgs/                 # footer-shape.svg, horizontal-shape.svg
│   └── *.png                 # Imágenes, iconos, fondos
├── public/                   # Assets estáticos (iconos, logoWASC)
├── components/               # Componentes Vue reutilizables
│   ├── Icon/                 # Componente Icon + subcomponentes
│   ├── tabsView/             # Tab1.vue … Tab6.vue (pasos del quiz)
│   ├── Button.vue, LButton.vue, LButtonOutline.vue
│   ├── CardAcordion.vue, LStepbySteps.vue, LTabs.vue, LTabItem.vue
│   ├── DropdownField.vue, TextField.vue, VTextField.vue
│   ├── CheckboxTyC.vue, CheckboxMkt.vue (términos y marketing)
│   ├── Footer.vue, Modal.vue, MsgModal.vue, Spinner.vue, YoutubePlayer.vue
│   └── …
├── layouts/
│   └── default.vue           # Layout único: header + <slot />
├── middleware/               # Guardias de ruta (sessionStorage)
│   ├── quiz.ts               # Requiere hasQuestions → /quiz
│   ├── result.ts             # Requiere hasResult o quizResult → /result
│   └── start.ts              # Requiere canStart → /start-quiz
├── plugins/
│   └── vue-gtm.client.js     # Google Tag Manager (solo cliente)
├── pages/                    # Rutas basadas en archivos
│   ├── index.vue             # Home / banner inicial (/)
│   ├── start-quiz.vue        # Pantalla de inicio del quiz (/start-quiz)
│   ├── quiz.vue              # Cuestionario + formulario de datos (/quiz)
│   └── result.vue            # Resultados y carreras compatibles (/result)
└── store/                    # Pinia (gestión de estado global)
    ├── index.ts              # useGlobalStore (defineStore)
    ├── state.ts              # Estado inicial (datos API, opciones quiz, selección)
    ├── actions.ts            # Acciones asíncronas (useFetch a endpoints)
    └── interfaces/
        └── IQuizz.ts         # Tipos TypeScript (HomePage, StartPage, QuizQuestions, QuizResult, LegalDocs)
```

### 4. Flujo de Navegación (Quiz)

```
┌─────────┐     click    ┌─────────────┐     click    ┌─────────┐
│   /     │ ───────────► │ /start-quiz │ ───────────► │  /quiz  │
│ (Home)  │   canStart   │  (Inicio)   │   hasQuestions│ (Quiz)  │
└─────────┘              └─────────────┘              └─────┬────┘
                                                             │ submit form
                                                             ▼
                                                        ┌─────────────┐
                                                        │   /result   │
                                                        │ (Resultados)│
                                                        └─────────────┘
```

**Guardias de ruta (middleware):**

- `/start-quiz` → requiere `sessionStorage.canStart`
- `/quiz` → requiere `sessionStorage.hasQuestions`
- `/result` → requiere `sessionStorage.hasResult` o `sessionStorage.quizResult`

Si no se cumple la condición, redirige a `/`.

### 5. Capa de Datos y API

#### 5.1 Utilidad API (api.js)

```javascript
export const postSendDataForm = async (baseUrl, payload) => {
  const { data, error } = await useFetch(`${baseUrl}/participant`, {
    method: "POST", body: payload, initialCache: false,
  });
  return { data: data.value, error: error.value };
};
```

#### 5.2 Endpoints consumidos (vía Pinia store `actions.ts`)

| Endpoint | Acción | Uso |
|----------|--------|-----|
| `GET /home` | `getDataHomePage` | Banner de inicio (`index.vue`) |
| `GET /start` | `getDataStartPage` | Pantalla de inicio del quiz (`start-quiz.vue`) |
| `GET /questions` | `getDataQuestions` | Preguntas del cuestionario (`start-quiz.vue`) |
| `GET /results?ids=[...]` | `getDataResult` | Carreras compatibles (`quiz.vue`) |
| `GET /legal-documents` | `getDataLegalDocs` | Términos y políticas de privacidad (`quiz.vue`) |
| `POST /participant` | `postSendDataForm` | Envío de formulario de inscripción (`quiz.vue`) |

Todas las llamadas usan `useFetch` de Nuxt y la `baseUrl` proviene de `runtimeConfig.public.baseUrl` (configurado vía `.env`).

#### 5.3 Almacenamiento en cliente

Se usa intensivamente `sessionStorage` para persistir estado entre páginas del quiz:

- `canStart`, `hasQuestions`, `hasResult`, `quizResult`
- `questions` (JSON de las preguntas)
- `imgBannerQuiz`, `descBannerQuiz` (SEO/Open Graph)

### 6. Gestión de Estado (Pinia)

**Store:** `globalStore` (`store/index.ts`)

- **State** (`state.ts`): Datos de la API (`dataHomePage`, `dataStartPage`, `dataQuestions`, `dataResults`, `dataLegalDocs`), opciones del quiz (`myInterests`, `duringDay`, `whenToStart`), selecciones del usuario (`*Selected`), `currentScreen`, `seniorYear`.
- **Actions** (`actions.ts`): Cinco acciones `getData*` que llaman a la API y guardan en el state, más `resetSelected()` para limpiar selecciones.
- **Interfaces** (`IQuizz.ts`): Tipos TypeScript para tipar las respuestas de la API.

### 7. Diseño y Estilos

- **Tailwind CSS** en modo JIT con `@important: true` (utilidades con prioridad alta).
- **Paleta de marca UPC** definida en `tailwind.config.js`:
  - `upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black` (escala 100-900).
- **Tipografía:** Solano, Public Sans, Zizou_Zizou (fuentes locales en `assets/fonts/`).
- **Transiciones de página:** CSS en `app.vue` (`page-enter-active`, `page-leave-active`, desplazamiento X + opacidad).

### 8. SEO y Analítica

- **`useHead`** en `index.vue` y `result.vue`: `titleTemplate` "UPC Quiz", meta description, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`), Twitter Cards, verificación de dominio de Facebook.
- **Google Tag Manager:** plugin `vue-gtm.client.js` que inicializa `vue-gtag-next` con el `gtmContainerId` del runtime config y hace `trackRouter` para rastrear cambios de ruta.
- **UTM parameters:** capturados de `route.query` (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) y enviados en el payload del formulario.

### 9. Formularios y Validación

- **vee-validate** (`VForm`, `VField`, `ErrorMessage`) + `@vee-validate/rules` en `quiz.vue`.
- **Reglas definidas:** `required`, `email`, `numeric`, `max`, `min`, `regex`, `alpha_spaces`.
- **Mensajes de error** en español.
- **Campos:** nombres, apellidos, género (select), email, celular (regex: inicia en 9, 9 dígitos), DNI (8 dígitos).
- **Checkboxes:** Términos y Condiciones (`CheckboxTyC`) y Propósitos Adicionales/Marketing (`CheckboxMkt`).

### 10. Puntos de Atención / Observaciones

1. **Versión de Nuxt:** `3.0.0-rc.12` es un release candidate antiguo (2022). Se recomienda evaluar migración a una versión estable de Nuxt 3.
2. **SSR desactivado:** todo se renderiza en cliente; el SEO depende de `useHead` y renderizado JS (puede afectar indexación en motores que no ejecutan JS).
3. **Dependencias de sesión:** el flujo del quiz depende totalmente de `sessionStorage`; recargar la página o cambiar de pestaña puede romper el flujo (redirige a `/`).
4. **Tipado:** `store/actions.ts` usa `String` (objeto wrapper) en lugar de `string` (primitivo) en los parámetros de las acciones.
5. **Tailwind content:** `./asstes/**/*.css` tiene un typo (debería ser `./assets/`), aunque no parece afectar los CSS actuales.
6. **Docker:** `--legacy-peer-deps` sugiere posibles conflictos de dependencias con versiones antiguas.
7. **No hay tests visibles** en el repositorio.

### 11. Comandos para Iniciar

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (puerto 3000)
npm run dev

# Build de producción
npm run build

# Con Docker
docker-compose up --build
# Acceder en http://localhost:3200
```

**Variables de entorno requeridas (`.env`):**

- `NUXT_PUBLIC_BASE_URL` → URL del backend API
- `NUXT_PUBLIC_GTM_CONTAINER_ID` → ID del contenedor de Google Tag Manager

---

## Puntos clave para un nuevo integrante

### 1. Setup y ejecución

- `npm install` → `npm run dev` (localhost:3000). Es Nuxt 3 en modo SPA (`ssr: false`).
- El `.env` no está en git; pedir las variables (`NUXT_PUBLIC_BASE_URL`, `NUXT_PUBLIC_GTM_CONTAINER_ID`) al equipo.
- No hay tests unitarios en el frontend.

### 2. Arquitectura principal

- Rutas por archivo en `pages/`: `index` (home), `start-quiz` (inicio), `quiz` (cuestionario + formulario), `result` (resultados).
- Estado global con Pinia en `store/` (`useGlobalStore`); lógica de API en `api.js` vía `useFetch`.
- Middleware de ruta (`quiz.ts`, `result.ts`, `start.ts`) protege páginas usando `sessionStorage` (`hasQuestions`, `hasResult`, `canStart`).

### 3. Estilo y componentes

- Tailwind CSS con `important: true` y paleta de colores UPC (`upc-red`, `upc-purple`, etc.).
- Componentes reutilizables en `components/`; formularios con `vee-validate` (mensajes en español).
- Fuentes personalizadas (`solano`, `zizou`, `public-sans`) en `assets/fonts`.

### 4. Despliegue

- Docker: `node:lts-alpine`, build + start, puerto 3000 (mapeado a 3200 en docker-compose).
- CI/CD en GitHub Actions (si aplica en `.github/`).
- Infraestructura: despliegue parametrizado con `${REPO}upc-quiz-front${TAG}`.

### 5. Reglas importantes

- No commitear `.env`, `.nuxt/`, `node_modules`, `dist`.
- Navegación entre páginas depende de `sessionStorage`; limpiarlo en `onUnmounted` cuando sea necesario.
- SEO se gestiona con `useHead()` en cada página (SSR desactivado).

---

# Guía de Onboarding — PE-UPC-FE-QUIZZ

## 1. Qué es este proyecto

Es el frontend del quiz vocacional de UPC (Universidad Peruana de Ciencias Aplicadas). Un usuario responde un cuestionario y recibe carreras compatibles, además de dejar sus datos para ser contactado por admisiones.

Es una SPA (Single Page Application) hecha con Nuxt 3 (versión release candidate antigua), renderizada completamente en el cliente (`ssr: false`).

## 2. Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Framework | Nuxt 3 (3.0.0-rc.12) |
| Lenguaje | TypeScript + Vue 3 (Composition API, `<script setup>`) |
| Estilos | Tailwind CSS (JIT, `important: true`) |
| Estado global | Pinia (`useGlobalStore`) |
| Formularios | vee-validate + `@vee-validate/rules` |
| Utilidades | `@vueuse/core` |
| Analítica | `vue-gtag-next` (Google Tag Manager) |
| Variables de entorno | `@nuxtjs/dotenv` |
| Contenedor | Docker (Node Alpine) |

## 3. Primeros pasos

### Instalación y ejecución local

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo .env (ver ejemplo abajo)
cp .env.example .env   # si existe, si no crearlo manualmente

# 3. Servidor de desarrollo (puerto 3000)
npm run dev
```

### Variables de entorno (`.env`)

```
NUXT_PUBLIC_BASE_URL=https://api-del-backend.com
NUXT_PUBLIC_GTM_CONTAINER_ID=GTM-XXXXXX
```

Estas se leen desde `runtimeConfig.public` en el código (`useRuntimeConfig().public.baseUrl`).

### Con Docker

```bash
docker-compose up --build
```

Acceso: `http://localhost:3200`

## 4. Arquitectura en resumen

| Carpeta / Archivo | Responsabilidad |
|-------------------|-----------------|
| `pages/` | Rutas por archivo (`index`, `start-quiz`, `quiz`, `result`) |
| `middleware/` | Guardias de ruta basados en `sessionStorage` |
| `store/` | Pinia: estado global, acciones API y tipos TS |
| `components/` | Componentes Vue reutilizables (tabs, botones, modales, etc.) |
| `layouts/` | Layout único (`default.vue`: header + `<slot />`) |
| `api.js` | Helpers de fetch (`useFetch`) |
| `plugins/` | Google Tag Manager (cliente only) |
| `assets/` | Imágenes, fuentes (Solano, Zizou), CSS, SVGs |

### Flujo de navegación del quiz

`/` (Home) → `/start-quiz` → `/quiz` → `/result`

Cada ruta tiene un middleware que valida `sessionStorage`. Si falta la clave, redirige a `/`:

| Ruta | Clave requerida en `sessionStorage` |
|------|-------------------------------------|
| `/start-quiz` | `canStart` |
| `/quiz` | `hasQuestions` |
| `/result` | `hasResult` o `quizResult` |

**Importante:** todo el estado del flujo vive en `sessionStorage`. Si el usuario recarga la página o cambia de pestaña, puede perder el progreso y ser redirigido al inicio.

## 5. Cómo se consume la API

Todas las peticiones usan `useFetch` de Nuxt y la `baseUrl` viene de `runtimeConfig.public.baseUrl`.

### Endpoints principales (definidos en `store/actions.ts`)

- `GET /home` — datos del banner de inicio
- `GET /start` — datos de pantalla de inicio del quiz
- `GET /questions` — preguntas del cuestionario
- `GET /results?ids=[...]` — carreras compatibles
- `GET /legal-documents` — términos y políticas de privacidad
- `POST /participant` — envío del formulario de inscripción (`api.js`)

El store Pinia (`globalStore`) guarda las respuestas y expone acciones `getData*` para cada endpoint.

## 6. Gestión de estado (Pinia)

Un único store: `useGlobalStore` (`store/index.ts`).

- `state.ts`: datos de la API, opciones del quiz, selecciones del usuario, `currentScreen`, `seniorYear`.
- `actions.ts`: llamadas asíncronas a la API + `resetSelected()`.
- `interfaces/IQuizz.ts`: tipos TypeScript de las respuestas.

Para usarlo en un componente:

```typescript
import { useGlobalStore } from "~~/store";
const store = useGlobalStore();
```

## 7. Estilos y marca UPC

- Tailwind CSS en modo JIT. Las utilidades tienen `!important` por defecto (`important: true`).
- Colores de marca definidos en `tailwind.config.js`: `upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black`.
- Tipografías locales: Solano, Public Sans, Zizou_Zizou (`assets/fonts/`).
- Las clases se escriben con la directiva `@apply` dentro de bloques `<style lang="postcss" scoped>`.

## 8. Formularios y validación

En `pages/quiz.vue` se usa vee-validate:

- Reglas: `required`, `email`, `numeric`, `max`, `min`, `regex`, `alpha_spaces`.
- Mensajes de error en español configurados manualmente en `configure({ generateMessage })`.
- Campos: nombres, apellidos, género (select), email, celular (regex: empieza en 9, 9 dígitos), DNI (8 dígitos).
- Checkboxes obligatorios: Términos y Condiciones + Propósitos de marketing.

Los parámetros UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) se capturan de `route.query` y se envían en el payload del formulario.

## 9. SEO y analítica

- `useHead` en `index.vue` y `result.vue`: title "UPC Quiz", meta descripción, Open Graph y Twitter Cards.
- Google Tag Manager: inicializado en `plugins/vue-gtm.client.js` solo en cliente. El ID viene de `runtimeConfig.public.gtmContainerId`.

## 10. Puntos críticos / advertencias para el nuevo integrante

1. **Nuxt versión antigua:** `3.0.0-rc.12` es un release candidate de 2022. Algunas APIs actuales de Nuxt 3 estable pueden no aplicarse directamente.
2. **SSR desactivado:** `ssr: false`. Todo se renderiza en cliente. El SEO depende de `useHead` y de que los motores ejecuten JS.
3. **Dependencia total de `sessionStorage`:** el flujo del quiz se rompe si se limpia el storage o se recarga la página a mitad del cuestionario.
4. **TypeScript:** en `store/actions.ts` se usa `String` (objeto wrapper) en lugar de `string` (primitivo) en parámetros. Funciona, pero no es idiomático.
5. **Typo en Tailwind:** `tailwind.config.js` tiene `./asstes/**/*.css` (debería ser `assets`). No parece afectar actualmente, pero corregir si se agregan estilos nuevos.
6. **No hay tests** en el repositorio.
7. **Docker:** usa `--legacy-peer-deps` en `npm install`, lo que sugiere posibles conflictos de versiones entre dependencias.

## 11. Comandos útiles

```
npm run dev     # desarrollo (localhost:3000)
npm run build   # build de producción
npm run preview # preview del build
npm run start   # servidor de producción
```

## 12. Checklist de los primeros días

- Clonar el repo y crear `.env` con `BASE_URL` y `GTM_ID`.
- Correr `npm install` y `npm run dev` sin errores.
- Recorrer el flujo completo del quiz: Home → Start → Quiz → Resultado.
- Revisar `store/actions.ts` para entender qué datos devuelve cada endpoint.
- Revisar `middleware/` para entender las redirecciones.
- Revisar `tailwind.config.js` para conocer los colores/tipografía de marca.
- Preguntar al equipo si hay planes de migrar de Nuxt RC a una versión estable.

---

# Defensa Técnica del Proyecto: PE-UPC-FE-QUIZZ

## 1. Pitch de elevador

PE-UPC-FE-QUIZZ es el frontend del quiz vocacional de la Universidad Peruana de Ciencias Aplicadas (UPC). Es una aplicación web tipo Single Page Application (SPA) construida con Nuxt 3 y Vue 3 cuyo objetivo es ayudar a estudiantes de secundaria o profesionales a descubrir qué carrera universitaria les conviene más, mediante un cuestionario interactivo, y capturar sus datos de contacto para que el equipo de admisiones los asesore.

En resumen: es una herramienta de captación de leads y orientación vocacional para la UPC.

## 2. Problema que resuelve

| Problema | Solución del proyecto |
|----------|----------------------|
| Estudiantes no saben qué carrera estudiar | Quiz con preguntas segmentadas por intereses, disponibilidad, personalidad y vocación |
| UPC necesita captar prospectos para admisiones | Formulario integrado al final del quiz que envía datos a un backend |
| Falta de medición de campañas de marketing | Captura de parámetros UTM e integración con Google Tag Manager |
| Experiencia fragmentada entre páginas | SPA con transiciones suaves y navegación controlada por middleware |

## 3. Arquitectura técnica

### Stack principal

- **Nuxt 3** (3.0.0-rc.12) — framework Vue con renderizado del lado del cliente (`ssr: false`)
- **Vue 3** Composition API con `<script setup>`
- **Pinia** — gestión de estado global (`useGlobalStore`)
- **Tailwind CSS** (JIT) — estilos utilitarios con paleta de marca UPC
- **vee-validate** — validación de formularios en español
- **@vueuse/core** — utilidades reactivity (clics fuera de elemento, etc.)
- **vue-gtag-next** — analítica con Google Tag Manager

### Estructura por capas

| Carpeta / Archivo | Responsabilidad |
|-------------------|-----------------|
| `pages/` | Rutas por archivo: `/`, `/start-quiz`, `/quiz`, `/result` |
| `middleware/` | Guardias de ruta basados en `sessionStorage` |
| `store/` | Pinia: estado, acciones API y tipos TypeScript |
| `components/` | Componentes reutilizables (tabs, modales, formularios, etc.) |
| `api.js` | Helpers de fetch con `useFetch` |
| `plugins/` | Google Tag Manager (solo cliente) |

## 4. Flujo de negocio del usuario

1. **Landing (`/`):** Banner con llamado a la acción.
2. **Inicio del quiz (`/start-quiz`):** Pantalla de bienvenida y carga de preguntas.
3. **Cuestionario (`/quiz`):** 6 pasos tipo stepper con preguntas de interés, disponibilidad, personalidad, motivaciones y vocación. Al finalizar, se muestra un modal con formulario de datos personales (nombre, email, celular, DNI, género, términos y marketing).
4. **Resultado (`/result`):** Carreras recomendadas compatibles con su perfil y opción de contacto con asesor de admisiones.

### Control de navegación

Cada ruta tiene un middleware que valida claves en `sessionStorage` (`canStart`, `hasQuestions`, `hasResult`). Si el usuario no cumple el requisito, se redirige al inicio. Esto protege el flujo secuencial del quiz.

## 5. Decisiones técnicas que defendería en una entrevista

### SSR desactivado (`ssr: false`)

- **Por qué:** El contenido depende de datos dinámicos de una API externa y el estado del usuario vive en el cliente (`sessionStorage`). No había beneficio en renderizar en servidor para este caso de uso.
- **Trade-off:** El SEO depende de JavaScript, pero se mitiga con `useHead` para metaetiquetas Open Graph y Twitter Cards.

### Estado en `sessionStorage`

- **Por qué:** Permite que el usuario navegue entre `/start-quiz`, `/quiz` y `/result` sin perder el progreso del cuestionario, sin necesidad de un backend de sesiones.
- **Riesgo conocido:** Si el usuario recarga la página o cambia de pestaña, el flujo puede romperse y redirigir al inicio. Es una limitación aceptable para un MVP de captación de leads.

### Pinia para estado global

- Centraliza los datos de la API (`dataHomePage`, `dataQuestions`, `dataResults`, etc.) y las selecciones del usuario, evitando prop drilling entre componentes profundos.

### Vee-validate + reglas en español

- Formulario de inscripción con validación estricta (email, celular con regex que inicia en 9, DNI de 8 dígitos, términos obligatorios). Los mensajes de error están localizados.

### Captura de UTM y GTM

- Los parámetros de campaña (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) se leen de la URL y se envían en el payload del formulario. Esto permite al equipo de marketing medir el ROI de cada fuente de tráfico.

## 6. Endpoints de la API consumidos

| Endpoint | Método | Propósito |
|----------|--------|-----------|
| `/home` | GET | Datos del banner inicial |
| `/start` | GET | Contenido de pantalla de inicio |
| `/questions` | GET | Preguntas del cuestionario |
| `/results?ids=[...]` | GET | Carreras compatibles según respuestas |
| `/legal-documents` | GET | Términos y políticas de privacidad |
| `/participant` | POST | Envío del formulario de inscripción |

## 7. Puntos de mejora que mencionaría (mentalidad senior)

1. **Versión de Nuxt:** Usa `3.0.0-rc.12` (release candidate antiguo). Candidato a migración a una versión estable de Nuxt 3.
2. **Tests:** No hay pruebas unitarias ni de integración visibles. Se podrían agregar con Vitest o Playwright.
3. **Resiliencia del flujo:** El uso exclusivo de `sessionStorage` hace frágil la experiencia ante recargas. Se podría persistir en una base de datos o `localStorage` con recuperación.
4. **TypeScript:** Algunos parámetros usan `String` en lugar de `string`. Pequeña limpieza tipada.
5. **Docker:** Usa `--legacy-peer-deps`, indicando posibles conflictos de dependencias que valdría la pena resolver.

## 8. Conclusión para el entrevistador

"Es un proyecto completo de frontend con flujo de negocio definido, gestión de estado centralizada, validación de formularios, analítica de marketing y despliegue contenedorizado con Docker. Demuestra capacidad para trabajar con el ecosistema Vue/Nuxt, consumir APIs REST, manejar estado del cliente y aplicar decisiones de arquitectura con sus trade-offs claros."

## 9. Comandos clave para demostrar el proyecto

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Build de producción
docker-compose up --build  # http://localhost:3200
```

---

# Defensa Técnica — PE-UPC-FE-QUIZZ

A continuación presento las decisiones técnicas que tomé al desarrollar este proyecto, el porqué de cada una, dónde están evidenciadas en el código, qué diría en una entrevista y el límite honesto de cada solución.

## 1. Decisión técnica: Renderizado 100% en cliente (ssr: false)

**Qué se hizo:**
Configuré Nuxt 3 con `ssr: false` en `nuxt.config.ts` para que la aplicación funcione como una SPA pura, sin renderizado del lado del servidor.

**Por qué:**
El contenido del quiz proviene de una API externa (`baseUrl`) y el estado del flujo del usuario vive en `sessionStorage`. Para este caso de uso (captación de leads y cuestionario vocacional), no había ventaja en generar HTML en el servidor; al desactivar SSR simplifiqué la arquitectura y evitqué problemas de hidratación con datos que solo existen en el navegador.

**Evidencia en el código:**
- `nuxt.config.ts:12` → `ssr: false`.
- `pages/index.vue`, `pages/start-quiz.vue`, `pages/quiz.vue` y `pages/result.vue` dependen de `useRuntimeConfig().public.baseUrl` y de `sessionStorage` para renderizar.

**Qué decir en la entrevista:**
“Decidí desactivar el SSR porque la aplicación es un flujo de cliente a cliente: consume una API externa y guarda el progreso del quiz en `sessionStorage`. No tenía sentido renderizar en servidor si el contenido final lo genera el navegador. Eso me permitió centrarme en una SPA rápida y sin complejidad de hidratación.”

**Límite honesto (muestra madurez):**
“El trade-off es que el SEO depende de que los motores de búsqueda ejecuten JavaScript. Lo mitigué usando `useHead` para definir metaetiquetas, Open Graph y Twitter Cards, pero si el proyecto necesita indexación profunda, habría que evaluar SSR o prerenderizado con `nuxt generate`.”

## 2. Decisión técnica: Flujo del quiz controlado por sessionStorage + middleware de rutas

**Qué se hizo:**
Persistí claves en `sessionStorage` (`canStart`, `hasQuestions`, `hasResult`, `quizResult`, `questions`) y creé middlewares de ruta (`middleware/start.ts`, `middleware/quiz.ts`, `middleware/result.ts`) que validan esas claves antes de permitir el acceso a cada pantalla. Si falta la clave, el usuario redirige a `/`.

**Por qué:**
El quiz es secuencial (Inicio → Cuestionario → Resultado). Al guardar el progreso en `sessionStorage`, el usuario puede navegar entre páginas sin perder sus respuestas y sin necesidad de un backend de sesiones. El middleware actúa como guardia de ruta para evitar que alguien entre directamente a `/result` sin haber respondido el cuestionario.

**Evidencia en el código:**
- `middleware/start.ts:2` → `if (!window.sessionStorage.getItem("canStart")) return navigateTo("/");`
- `middleware/quiz.ts:2` → `if (!window.sessionStorage.getItem("hasQuestions")) return navigateTo("/");`
- `middleware/result.ts:2` → valida `hasResult` o `quizResult`
- `pages/start-quiz.vue:47-51` → guarda `questions` y `hasQuestions`
- `pages/quiz.vue:386-390` → guarda `quizResult` y `hasResult` antes de navegar a `/result`

**Qué decir en la entrevista:**
“Implementé un sistema de navegación guiada por `sessionStorage`. Cada paso del quiz deja una ‘huella’ en el almacenamiento del navegador, y los middlewares impiden saltarse pasos. Así logré un flujo controlado sin tener que crear endpoints de sesión en el backend.”

**Límite honesto (muestra madurez):**
“Esta solución es frágil si el usuario recarga la página a mitad del quiz o cambia de pestaña: al perderse el `sessionStorage`, el middleware lo redirige al inicio. Si el proyecto creciera, migraría el estado a una base de datos o a `localStorage` con lógica de recuperación.”

## 3. Decisión técnica: Store Pinia centralizado (globalStore)

**Qué se hizo:**
Creé un único store Pinia llamado `useGlobalStore` que separa estado (`state.ts`), acciones (`actions.ts`) y tipos TypeScript (`interfaces/IQuizz.ts`). Las acciones llaman a la API con `useFetch` y guardan las respuestas en el estado global.

**Por qué:**
Necesitaba que los datos de la API (banner, preguntas, resultados, documentos legales) y las selecciones del usuario estuvieran disponibles en varias páginas sin pasar props manualmente por cada componente. Pinia me permitió centralizar eso y tipar las respuestas con TypeScript para evitar errores de datos.

**Evidencia en el código:**
- `store/index.ts:7` → `export const useGlobalStore = defineStore("globalStore", {...})`
- `store/state.ts:4-83` → estado inicial con `dataHomePage`, `dataQuestions`, `dataResults`, selecciones del usuario, `currentScreen`, etc.
- `store/actions.ts:10-41` → acciones `getDataHomePage`, `getDataStartPage`, `getDataQuestions`, `getDataResult`, `getDataLegalDocs`
- `store/interfaces/IQuizz.ts` → tipos `HomePage`, `StartPage`, `QuizQuestions`, `QuizResult`, `LegalDocs`

**Qué decir en la entrevista:**
“Usé Pinia como única fuente de verdad. Todas las páginas leen del mismo store, lo que elimina prop drilling y hace que el estado del quiz sea predecible. Además, definí interfaces TypeScript para que las respuestas de la API estén tipadas y el IDE me ayude a detectar errores temprano.”

**Límite honesto (muestra madurez):**
“Tener todo en un solo `globalStore` funciona para este proyecto pequeño, pero si creciera sería un monolito de estado. Lo siguiente sería separarlo en stores por dominio (por ejemplo, `quizStore`, `userStore`, `apiStore`) para mejorar la mantenibilidad.”

## 4. Decisión técnica: Validación de formulario con vee-validate y mensajes en español

**Qué se hizo:**
En `pages/quiz.vue` integré vee-validate (`VForm`, `VField`, `ErrorMessage`) con reglas de `@vee-validate/rules` (`required`, `email`, `numeric`, `max`, `min`, `regex`, `alpha_spaces`) y configuré `generateMessage` para devolver mensajes de error en español.

**Por qué:**
El formulario de inscripción captura datos sensibles (nombre, email, celular, DNI, género, aceptación de términos y marketing). Necesitaba validación estricta y mensajes claros para el usuario final en Perú, además de asegurar que los datos enviados al backend cumplan con el formato esperado.

**Evidencia en el código:**
- `pages/quiz.vue:181-195` → importación de vee-validate y reglas
- `pages/quiz.vue:251-313` → definición de `dataForm` con reglas por campo
- `pages/quiz.vue:412-447` → `defineRule` y `configure({ generateMessage })` con mensajes como “es requerido”, “no cumple con el formato”, “debe empezar por 9”

**Qué decir en la entrevista:**
“Implementé validación del lado del cliente con vee-validate, localizando los mensajes al español. Cada campo tiene reglas específicas (por ejemplo, el celular debe iniciar con 9 y tener 9 dígitos, el DNI 8 dígitos), y el formulario no se envía hasta que todo es válido.”

**Límite honesto (muestra madurez):**
“Las reglas y mensajes están definidos dentro de la página del quiz. Si necesito reutilizar este formulario en otra vista, tendría que duplicar la lógica de validación. Lo ideal sería extraer las reglas a un archivo de utilidades o un componente de formulario genérico.”

## 5. Decisión técnica: Captura de parámetros UTM en el payload de inscripción

**Qué se hizo:**
En `pages/quiz.vue`, antes de enviar el formulario al endpoint `/participant`, leo los parámetros de consulta de la URL (`utm_source`, `utm_medium`, `utm_campaign`, `utm_id`) mediante `route.query` y los agrego al objeto `payload`.

**Por qué:**
El equipo de marketing necesita saber de qué campaña proviene cada lead (redes sociales, banners, email, etc.). Al enviar los UTM junto con los datos del usuario, pueden medir el retorno de inversión de cada fuente de tráfico sin cambiar el backend.

**Evidencia en el código:**
- `pages/quiz.vue:354-359`
```javascript
payload.Source = route.query?.utm_source ? route.query?.utm_source : "";
payload.utmMedium = route.query?.utm_medium ? route.query?.utm_medium : "";
payload.utmCampaignName = route.query?.utm_campaign ? route.query?.utm_campaign : "";
payload.utmId = route.query?.utm_id ? route.query?.utm_id : "";
```

**Qué decir en la entrevista:**
“Añadí captura de parámetros UTM al momento de enviar el formulario. Así, cuando un usuario llega desde una campaña pagada, esa información viaja con sus datos de contacto y el equipo de marketing puede atribuir correctamente cada inscripción.”

**Límite honesto (muestra madurez):**
“Los UTM se capturan solo en el momento del `submit`. Si el usuario navega por varias páginas antes de inscribirse y los parámetros se pierden de la URL, esa información no se guarda. Una mejora sería persistir los UTM en `sessionStorage` al entrar al sitio y enviarlos al final.”

## 6. Decisión técnica: Google Tag Manager solo en cliente mediante plugin de Nuxt

**Qué se hace:**
Creé el plugin `plugins/vue-gtm.client.js` que inicializa `vue-gtag-next` con el `gtmContainerId` proveniente de `runtimeConfig.public` y ejecuta `trackRouter` para rastrear cambios de ruta. Está marcado como `.client.js` para que solo corra en el navegador.

**Por qué:**
Necesitaba analítica y seguimiento de conversiones (páginas vistas, eventos del quiz) sin afectar el rendimiento ni generar llamadas innecesarias en el servidor. Como la app es `ssr: false`, el plugin de cliente es el lugar natural para integrar GTM.

**Evidencia en el código:**
- `plugins/vue-gtm.client.js:1-12` → importación de `VueGtag`, `trackRouter`, `defineNuxtPlugin`, uso de `useRuntimeConfig().public.gtmContainerId`
- `nuxt.config.ts:6-10` → `runtimeConfig.public.gtmContainerId: ""`

**Qué decir en la entrevista:**
“Integré Google Tag Manager a través de un plugin de Nuxt que solo se ejecuta en el cliente. El ID del contenedor viene de variables de entorno, y `trackRouter` nos permite rastrear cada cambio de ruta del SPA sin configuración manual en cada página.”

**Límite honesto (muestra madurez):**
“Al ser un plugin de cliente, eventos que ocurren antes de la hidratación completa de Vue no se capturan. Si el proyecto necesita seguimiento muy temprano (por ejemplo, impresiones inmediatas en el primer pintado), habría que evaluar incluir el script de GTM directamente en el HTML.”

## Resumen para la entrevista

Si te preguntan por el proyecto en general, puedes decir:

“PE-UPC-FE-QUIZZ es el frontend del quiz vocacional de la UPC. Lo construí con Nuxt 3 y Vue 3 como una SPA con renderizado en cliente, usando Pinia para el estado global, vee-validate para formularios, Tailwind CSS con la identidad visual de la UPC y Google Tag Manager para analítica. El flujo del quiz se controla con `sessionStorage` y middlewares de ruta, y el formulario final captura datos del lead junto con parámetros UTM para que el equipo de admisiones y marketing puedan hacer seguimiento de cada inscripción.”

Esto demuestra que entiendes no solo qué hiciste, sino por qué lo hiciste y cuáles son los límites de tus decisiones, lo cual es exactamente lo que busca un entrevistador técnico.

---

# Preguntas Técnicas Posibles y Respuestas Recomendadas — PE-UPC-FE-QUIZZ

## 1. ¿Por qué desactivaste el renderizado del servidor (ssr: false) en Nuxt?

**Respuesta recomendada:**
Lo desactivé porque la aplicación es una SPA pura que consume una API externa y depende del estado del cliente (`sessionStorage`) para el flujo del quiz. No había beneficio en generar HTML en el servidor si todo el contenido se carga dinámicamente en el navegador. Con `ssr: false` simplifico la arquitectura y evito problemas de hidratación con datos que solo existen en el cliente.

**Evidencia:**
- `nuxt.config.ts:12` → `ssr: false`.
- `pages/index.vue:21-22`, `pages/start-quiz.vue:28-29`, `pages/quiz.vue:206-207` → lectura de `useRuntimeConfig().public.baseUrl` en cliente.
- `pages/quiz.vue:386-390` → escritura en `sessionStorage` antes de navegar a `/result`.

**Límite honesto / Mejora:**
“El trade-off es que el SEO depende de que los motores ejecuten JavaScript. Lo mitigué con `useHead` para metaetiquetas Open Graph y Twitter Cards, pero si se necesitara indexación profunda, evaluaría `nuxt generate` o volver a activar SSR con `nuxt serve`.”

## 2. ¿Cómo controlas que el usuario no se salte pasos del quiz?

**Respuesta recomendada:**
Uso `sessionStorage` para guardar huellas de progreso (`canStart`, `hasQuestions`, `hasResult`, `quizResult`) y middlewares de ruta en Nuxt que validan esas claves antes de renderizar cada página. Si falta la clave, el middleware redirige a `/`. Así el flujo es secuencial: Inicio → Start Quiz → Quiz → Resultado.

**Evidencia:**
- `middleware/start.ts:1-5` → valida `canStart`.
- `middleware/quiz.ts:1-5` → valida `hasQuestions`.
- `middleware/result.ts:1-8` → valida `hasResult` o `quizResult`.
- `pages/start-quiz.vue:47-51` → guarda `questions` y `hasQuestions`.
- `pages/quiz.vue:386-390` → guarda `quizResult` y `hasResult`.

**Límite honesto / Mejora:**
“Si el usuario recarga la página o cambia de pestaña a mitad del quiz, el `sessionStorage` se pierde y el middleware lo redirige al inicio. Si el proyecto creciera, migraría el estado a una base de datos o a `localStorage` con lógica de recuperación.”

## 3. ¿Cómo manejas el estado global de la aplicación?

**Respuesta recomendada:**
Usé Pinia con un único store llamado `useGlobalStore`. Separé el estado (`state.ts`), las acciones asíncronas (`actions.ts`) y los tipos TypeScript (`interfaces/IQuizz.ts`). Las acciones llaman a la API con `useFetch` y guardan las respuestas en el estado global para que cualquier página las lea sin prop drilling.

**Evidencia:**
- `store/index.ts:7-11` → definición del store con `defineStore`.
- `store/state.ts:4-83` → estado inicial con datos de API, selecciones del usuario y `currentScreen`.
- `store/actions.ts:10-41` → acciones `getDataHomePage`, `getDataQuestions`, `getDataResult`, etc.
- `pages/quiz.vue:202` → `const globalStore = useGlobalStore();`

**Límite honesto / Mejora:**
“Tener todo en un solo `globalStore` funciona para este proyecto pequeño, pero es un monolito de estado. Si creciera, lo separaría en stores por dominio (por ejemplo, `quizStore`, `userStore`, `apiStore`) para mejorar la mantenibilidad.”

## 4. ¿Cómo validas el formulario de inscripción en la página del quiz?

**Respuesta recomendada:**
Integré vee-validate con `VForm`, `VField` y `ErrorMessage`, junto con reglas de `@vee-validate/rules` (`required`, `email`, `numeric`, `max`, `min`, `regex`, `alpha_spaces`). Configuré `generateMessage` para devolver mensajes de error en español y adapté reglas específicas, como que el celular deba iniciar con 9 y tener 9 dígitos, y el DNI 8 dígitos.

**Evidencia:**
- `pages/quiz.vue:181-195` → importación de vee-validate y reglas.
- `pages/quiz.vue:251-313` → definición de `dataForm` con reglas por campo.
- `pages/quiz.vue:412-447` → `defineRule` y `configure({ generateMessage })` con mensajes localizados.

**Límite honesto / Mejora:**
“Las reglas y mensajes están definidos dentro de la página del quiz. Si necesito reutilizar este formulario en otra vista, tendría que duplicar la lógica. Lo ideal sería extraer las reglas a un archivo de utilidades o un componente de formulario genérico.”

## 5. ¿Cómo se consumen los datos de la API y de dónde viene la URL base?

**Respuesta recomendada:**
Todas las peticiones usan `useFetch` de Nuxt y la URL base proviene de `runtimeConfig.public.baseUrl`, configurada vía variables de entorno (`.env`). En `api.js` hay un helper para `POST /participant`, y en el store Pinia hay acciones para cada endpoint GET (`/home`, `/start`, `/questions`, `/results`, `/legal-documents`).

**Evidencia:**
- `api.js:1-8` → `postSendDataForm` con `useFetch(${baseUrl}/participant)`.
- `store/actions.ts:11,15,19,23,30` → llamadas a `/home`, `/start`, `/questions`, `/results`, `/legal-documents`.
- `nuxt.config.ts:8` → `runtimeConfig.public.baseUrl: ""`.
- `pages/index.vue:21-22`, `pages/start-quiz.vue:28-29`, `pages/quiz.vue:206-207` → lectura de la URL base.

**Límite honesto / Mejora:**
“No hay una capa de servicios separada; las llamadas están dispersas entre `api.js` y el store. Si el proyecto crecía, crearía un servicio centralizado de API con interceptores de errores y reintentos.”

## 6. ¿Cómo integraste Google Tag Manager y por qué solo en cliente?

**Respuesta recomendada:**
Creé un plugin de Nuxt (`plugins/vue-gtm.client.js`) que inicializa `vue-gtag-next` con el `gtmContainerId` proveniente de `runtimeConfig.public` y ejecuta `trackRouter(useRouter())` para rastrear cambios de ruta. Está marcado como `.client.js` para que solo corra en el navegador, ya que GTM es una herramienta de analítica del lado del cliente.

**Evidencia:**
- `plugins/vue-gtm.client.js:1-12` → importación de `VueGtag`, `trackRouter`, `defineNuxtPlugin`, uso de `useRuntimeConfig().public.gtmContainerId`.
- `nuxt.config.ts:6-10` → `runtimeConfig.public.gtmContainerId: ""`.

**Límite honesto / Mejora:**
“Al ser un plugin de cliente, eventos que ocurren antes de la hidratación completa de Vue no se capturan. Si se necesitara seguimiento inmediato en el primer pintado, habría que incluir el script de GTM directamente en el HTML.”

## 7. ¿Qué harías si necesitas agregar una nueva pantalla o paso al quiz?

**Respuesta recomendada:**
Crearía un nuevo archivo en `pages/` (por ejemplo, `pages/nuevo-paso.vue`), agregaría un middleware si requiere validación de sesión previa, y actualizaría el store con las nuevas acciones o estado si fuera necesario. También agregaría la navegación correspondiente con `navigateTo()` desde la página anterior.

**Evidencia:**
- `pages/` → `index.vue`, `start-quiz.vue`, `quiz.vue`, `result.vue` (rutas basadas en archivos).
- `middleware/` → `quiz.ts`, `result.ts`, `start.ts` (guardias de ruta).
- `pages/quiz.vue:392` → `navigateTo("/result")` como ejemplo de navegación programática.

**Límite honesto / Mejora:**
“Actualmente no hay un sistema dinámico de pasos; cada pantalla es estática. Si el quiz tuviera muchos pasos o configurables, implementaría un paso dinámico basado en un JSON de configuración y un componente genérico de paso.”

## 8. ¿Qué limitaciones tiene el uso de sessionStorage en el flujo del quiz?

**Respuesta recomendada:**
`sessionStorage` se limpia al cerrar la pestaña del navegador y no se comparte entre pestañas. Si el usuario recarga la página o cambia de pestaña a mitad del cuestionario, los middlewares detectan que falta la clave y lo redirigen al inicio, rompiendo el flujo.

**Evidencia:**
- `middleware/start.ts:2` → `if (!window.sessionStorage.getItem("canStart")) return navigateTo("/");`.
- `middleware/quiz.ts:2` → `if (!window.sessionStorage.getItem("hasQuestions")) return navigateTo("/");`.
- `middleware/result.ts:2-7` → validación de `hasResult` y `quizResult`.
- `pages/quiz.vue:230-236` → `onUnmounted` limpia claves de `sessionStorage`.

**Límite honesto / Mejora:**
“Esta solución es frágil ante recargas. Una mejora sería persistir el progreso en una base de datos vinculado a un ID de sesión o usuario, o usar `localStorage` con lógica de recuperación para que el usuario pueda continuar donde lo dejó.”

## 9. ¿Por qué usaste Tailwind CSS con important: true y cómo se definen los colores de marca?

**Respuesta recomendada:**
Activé `important: true` en `tailwind.config.js` para que las utilidades de Tailwind tengan prioridad sobre otros estilos y evitar conflictos de especificidad en componentes reutilizables. Definí los colores de marca UPC (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black`) con escalas de 100 a 900 en el `theme.extend.colors` de Tailwind, y las fuentes Solano, Public Sans y Zizou_Zizou en `theme.extend.fontFamily`.

**Evidencia:**
- `tailwind.config.js:3` → `important: true`.
- `tailwind.config.js:25-57` → definición de colores de marca UPC.
- `tailwind.config.js:20-24` → definición de fuentes.
- `pages/index.vue:126-132` → uso de clases como `text-upc-purple-500`, `font-solano`.

**Límite honesto / Mejora:**
“El `important: true` puede generar conflictos si se integran librerías de terceros con estilos propios. También hay un typo en el `content` de Tailwind: `./asstes/**/*.css` en lugar de `./assets/`, aunque no afecta los archivos actuales.”

## 10. ¿Qué harías diferente si tuvieras que reescribir este proyecto hoy?

**Respuesta recomendada:**
Migraría de Nuxt 3.0.0-rc.12 (release candidate antiguo) a una versión estable de Nuxt 3. Separaría el store Pinia en módulos por dominio, agregaría pruebas unitarias y de integración (Vitest/Playwright), y crearía una capa de servicios centralizada para la API con manejo de errores y reintentos. También reconsideraría el uso de `sessionStorage` para el flujo del quiz en favor de una persistencia más robusta.

**Evidencia:**
- `package.json:13` → `"nuxt": "3.0.0-rc.12"`.
- `store/index.ts:7` → único store `globalStore`.
- `api.js:1-8` → helper de API suelto.
- Ausencia de carpetas `tests/` o `spec/` en el repositorio.

**Límite honesto / Mejora:**
“Estas son mejoras evolutivas, no errores del MVP actual. El proyecto cumple su propósito de captación de leads y quiz vocacional, pero tiene espacio para profesionalizarse si pasa a producción masiva.”

---

# Resumen para la entrevista

Este proyecto resuelve un problema real del sector educativo: ayudar a estudiantes indecisos a encontrar una carrera compatible con su perfil y, al mismo tiempo, capturar leads calificados para el equipo de admisiones de la universidad. En el mercado actual, las instituciones privadas enfrentan altos costos de captación y necesitan medir el retorno de cada campaña de marketing; este frontend permite guiar al usuario por un flujo de quiz vocacional, capturar sus datos de contacto junto con parámetros UTM y entregarlos al área de admisiones para hacer seguimiento comercial, lo cual impacta directamente en la conversión de inscritos.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi Rol en el Proyecto

Fui desarrollador frontend responsable de la implementación de la aplicación @quizz, una herramienta de cuestionarios/quiz construida con Nuxt 3. Mi trabajo abarcó desde las vistas del flujo del quiz (inicio, preguntas, resultados) hasta los componentes reutilizables, gestión de estado global y formularios validados.

Responsabilidades principales

- Desarrollo de las vistas del flujo del quiz en pages/: index.vue, start-quiz.vue, quiz.vue y result.vue.
- Creación de componentes de interfaz reutilizables con Tailwind CSS: botones, campos de texto, checkboxes, dropdowns, modales, pestañas (tabs), pasos (step-by-step), reproductor de YouTube y secciones RTB.
- Gestión del estado global con Pinia (store con state, actions e interfaces tipadas en TypeScript).
- Implementación de formularios con validación usando Vee-Validate y sus reglas asociadas.
- Manejo de variables de entorno con @nuxtjs/dotenv y runtimeConfig en nuxt.config.ts (baseUrl, gtmContainerId).
- Configuración de transiciones entre páginas con pageTransition (modo out-in).
- Integración de analítica con vue-gtag-next (Google Tag Manager) vía @vueuse/core.
- Consumo de APIs para cargar preguntas del quiz y enviar resultados.

Aprendizajes y Logros Técnicos

### Vue 3 y Composition API
Profundicé en el uso de <script setup>, ref, reactive, computed y watch para construir componentes reactivos y manejar el estado del quiz (respuestas, puntaje, progreso).

### Nuxt 3
Configuré una aplicación Nuxt 3 en modo SPA (ssr: false) con módulos (Tailwind, Pinia, Dotenv), enrutamiento basado en archivos en pages/ y runtimeConfig para variables de entorno públicas.

### Pinia
Implementé una store centralizada con TypeScript, separando estado, acciones e interfaces, para manejar el flujo del quiz y los datos compartidos entre componentes.

### Tailwind CSS
Gané fluidez en la construcción de interfaces responsivas y personalizadas utilizando clases de utilidad, incluyendo estados hover, focus y breakpoints responsivos.

### Validación de formularios
Integré Vee-Validate para validar campos de forma declarativa, mejorando la experiencia del usuario con mensajes de error claros y feedback en tiempo real.

### TypeScript
Apliqué tipado estático a props, emits, estados de Pinia e interfaces de datos, reduciendo errores en tiempo de ejecución.

### Gestión de activos multimedia
Trabajé con un componente YoutubePlayer para integrar videos dentro del flujo del quiz y gestionar su reproducción.

### Despliegue y contenedores
Familiaricé con Dockerfile y docker-compose para empaquetar la aplicación, así como con los scripts de build, dev, generate, start y preview de Nuxt.

## Stack Tecnológico

- **Framework:** Nuxt 3 (Vue 3)
- **Estilos:** Tailwind CSS
- **Estado:** Pinia
- **Formularios:** Vee-Validate
- **Utilidades:** @vueuse/core
- **Analítica:** vue-gtag-next (GTM)
- **Variables de entorno:** @nuxtjs/dotenv
- **Lenguaje:** TypeScript
- **Contenedores:** Docker / Docker Compose

---

# rol seccion complementaria

## Mi rol

Fui el desarrollador frontend responsable de la arquitectura e implementación completa de PE-UPC-FE-QUIZZ, el quiz vocacional de la Universidad Peruana de Ciencias Aplicadas (UPC). Mis responsabilidades incluyeron:

- Diseñar la estructura de la aplicación con Nuxt 3 y Vue 3 (Composition API, <script setup>).
- Implementar el flujo de navegación del quiz controlado por sessionStorage y middlewares de ruta para evitar saltarse pasos.
- Construir el store centralizado con Pinia para manejar estado global, llamadas a la API y selecciones del usuario.
- Desarrollar componentes reutilizables con Tailwind CSS siguiendo la identidad visual de la UPC (colores, tipografías, componentes custom).
- Integrar validación de formularios con vee-validate y mensajes de error en español.
- Conectar el frontend con la API REST mediante useFetch y variables de entorno (runtimeConfig).
- Implementar Google Tag Manager para analítica y capturar parámetros UTM en el formulario de inscripción.
- Preparar el despliegue con Docker y docker-compose.

Aprendizajes principales

- **Toma de decisiones técnicas con trade-offs:** Aprendí a justificar por qué usar ssr: false y sessionStorage, reconociendo sus beneficios (flujo rápido, sin backend de sesiones) y sus limitaciones (pérdida de estado al recargar, SEO dependiente de JS).
- **Gestión de estado en SPA:** Entendí cuándo conviene un store centralizado (Pinia) y cuándo puede convertirse en un monolito si no se separa por dominios a medida que crece el proyecto.
- **Validación de formularios en producción:** Implementé reglas complejas con vee-validate y localización de mensajes, priorizando la experiencia del usuario en español.
- **Analítica y marketing digital:** Capturé parámetros UTM y conecté GTM para medir el ROI de campañas, comprendiendo la importancia de atribuir cada lead a su fuente de tráfico.
- **Contenedorización:** Configuré Docker y Docker Compose para build y ejecución consistente en distintos entornos.
- **Madurez en el código:** Identifiqué áreas de mejora que propondría en una evolución del proyecto: migrar de Nuxt 3.0.0-rc.12 a una versión estable, separar el store por dominios, agregar pruebas automatizadas y crear una capa de servicios centralizada para la API.
