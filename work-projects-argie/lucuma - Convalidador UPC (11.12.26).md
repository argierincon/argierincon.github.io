# Onboarding - Convalidador UPC
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## 1. Resumen ejecutivo

Es el frontend (SPA) de una herramienta de convalidación de cursos para la UPC (Universidad Peruana de Ciencias Aplicadas). Un futuro estudiante ingresa sus datos académicos (institución de origen, carrera, carrera de interés en UPC) y el sistema simula cuántos cursos se le convalidarían, pudiendo descargar un PDF y enviarlo por correo.

Está construido con Nuxt 3 (RC12) como aplicación de lado del cliente puro (`ssr: false`), consumiendo una API backend externa.

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### El problema

El Convalidador de UPC resuelve la incertidumbre que enfrenta un futuro estudiante al querer transferir sus estudios previos a una carrera de la Universidad Peruana de Ciencias Aplicadas (UPC). Antes de esta herramienta, el aspirante no sabía cuántos cursos de su institución de origen se le convalidarían, cuáles cursos tendría que repetir, ni cuánto tiempo y dinero le tomaría completar su carrera en UPC. Esa falta de transparencia genera fricción en el proceso de admisión y puede hacer que un candidato desista de matricularse.

### ¿Es un problema real en el mercado?

Sí. La convalidación de créditos académicos es un punto crítico en todo el sector educativo superior, especialmente en universidades privadas con alta matrícula de transferencia. Los problemas reales que aborda son:

- **Falta de información temprana**: El estudiante solo entera de sus convalidaciones después de pasar por un proceso administrativo largo y presencial.
- **Costo de oportunidad**: Sin una simulación previa, el candidato no puede comparar ofertas académicas entre universidades ni planificar su inversión económica.
- **Carga operativa para la universidad**: Cada consulta de convalidación requiere intervención manual de admisiones y registros académicos, lo que genera cuellos de botella y tiempos de respuesta lentos.

### Solución que entrega este proyecto

Este frontend permite al aspirante, de forma autónoma y en línea:

1. Ingresar sus datos personales y académicos (institución de origen, carrera, carrera de interés en UPC).
2. Consultar en tiempo real al backend cuántos cursos se le convalidarían.
3. Visualizar el plan de estudios por semestre con los cursos convalidados vs. pendientes.
4. Descargar un PDF con los resultados y enviarlos por correo para iniciar el trámite formal.

Con esto, la universidad reduce la carga administrativa de primera instancia y el candidato toma una decisión informada antes de matricularse.

---

## 2. Estructura de directorios

```
PE-UPC-FE-CONVALIDADOR/
├── api.js                 # Capa de llamadas a la API backend (useFetch)
├── app.vue                # Componente raíz (layout default + transitions de página)
├── nuxt.config.ts         # Configuración de Nuxt
├── package.json           # Dependencias y scripts
├── tsconfig.json          # Extiende .nuxt/tsconfig.json
├── tailwind.config.js     # Tailwind JIT, colores UPC, fuentes personalizadas
├── .env                   # Variables de entorno (BASE_URL, GTM) - NO se sube a git
├── Dockerfile             # Imagen node:lts-alpine, build + start, puerto 3000
├── docker-compose.yml     # Servicio web (3000:3000)
├── azure-pipelines.yml    # CI/CD principal (trigger: develop, release)
├── azure-pipelines-stage-build.yml # Template: build + push a ECR
├── pages/                 # Rutas basadas en archivos (file-system routing)
├── components/            # Componentes Vue reutilizables
├── layouts/               # Layout default.vue
├── middleware/            # Guards de navegación (form.ts, result.ts)
├── plugins/               # vue-gtm.client.js (Google Tag Manager, solo cliente)
├── store/                 # Estado global con Pinia
├── assets/                # Imágenes, CSS, fuentes, SVGs
├── tempalteEmails/        # Plantillas HTML/CSS de email y PDF
├── .cdk-infra/            # Infraestructura AWS (CDK en TypeScript)
├── .nuxt/                 # Build generado (gitignorado)
└── .vscode/               # Configuración del editor
```

## 3. Arquitectura técnica

### Stack tecnológico

| Capa | Tecnología | Versión / notas |
|------|------------|-----------------|
| Framework | Nuxt 3 | 3.0.0-rc.12, modo SPA (`ssr: false`) |
| Lenguaje | Vue 3 + TypeScript | `<script setup>` (Composition API) |
| Estado | Pinia | Store único `globalStore` |
| Estilos | Tailwind CSS | JIT, `important: true`, paleta de colores UPC |
| Formularios | vee-validate v4 + `@vee-validate/rules` | Validaciones custom en español |
| Utilidades | `@vueuse/core` | `onClickOutside` |
| Analytics | `vue-gtag-next` | GTM (solo cliente) |
| HTTP | `useFetch` (composable de Nuxt) | Llamadas a la API backend |
| CI/CD | Azure Pipelines | Build Docker → ECR |
| Infra | AWS CDK | TypeScript, AppRunner alpha, ECS |

### Flujo de navegación

- **`pages/index.vue` (Home):** Carga datos de inicio (banner, título), obtiene "RTBs" (razones para estudiar), navega al formulario.
- **`pages/convalidador-form.vue`:** Formulario de 2 pasos:
  - Paso 1: datos personales (nombre, apellidos, género, email, celular, DNI, ciudad) + checkboxes Términos y Marketing.
  - Paso 2: selección de institución de origen, carrera de origen y carrera de interés en UPC.
  - Al enviar: POST al backend, obtiene resultados de convalidación y navega a resultados.
- **`pages/resultado-simulacion.vue`:** Muestra cursos convalidados (tabla por semestres), permite descargar PDF y enviar resultados por email.

### Middleware (guards de ruta)

- **`middleware/form.ts`:** Redirige a `/` si no existe `sessionStorage.hasDataForm`.
- **`middleware/result.ts`:** Redirige a `/` si no existe `sessionStorage.hasResult`.

Se aplican vía `definePageMeta({ middleware: [...] })` en cada página.

### Store (Pinia)

Ubicado en `store/`:

- `index.ts` — `defineStore` `globalStore`
- `state.ts` — Estado: `dataHomePage`, `dataRtbs`, `dataLegalDocs`, `dataCities`, `dataSelectors`, `dataConvalidateResult`, `isLoadingData`
- `actions.ts` — Acciones asíncronas que consumen la API mediante `useFetch`
- `interfaces/IConvalidador.ts` — Interfaces TypeScript (`HomePage`, `Rtbs`, `Cities`, `Selectors`, `ConvalidateResult`, `LegalDocs`, etc.)

### Capa API (`api.js`)

Tres funciones expuestas que llaman al backend (baseUrl desde runtime config):

| Función | Endpoint | Método |
|---------|----------|--------|
| `postSendDataForm` | `/contact` | POST |
| `postDownloadPdf` | `/download-pdf` | POST |
| `postSendEmail` | `/send-email` | POST |

Endpoints consumidos desde el store: `/home`, `/rtbs`, `/legal-documents`, `/ubigeo/ciudades`, `/selectors?region`, `/convalidate?origin_degree=...&upc_degree=...`

## 4. Entorno de ejecución y despliegue

### Desarrollo local

```bash
npm install          # o yarn / pnpm install --shamefully-hoist
npm run dev          # nuxt dev -> http://localhost:3000
npm run build        # nuxt build
npm run preview      # nuxt preview
npm start            # nuxt start (producción local)
```

### Docker

- **`Dockerfile`:** `node:lts-alpine`, instala dependencias (`--legacy-peer-deps`), hace `npm run build`, expone puerto 3000, variables `NUXT_HOST=0.0.0.0`, `NUXT_PORT=3000`, `NODE_ENV=production`.
- **`docker-compose.yml`:** servicio web, mapeo `3000:3000`, imagen `${REPO}upc-convalidador-front${TAG}`, comando `npm run build && npm start`.

### CI/CD (Azure Pipelines)

Trigger: ramas `develop` y `release`.

`azure-pipelines.yml` llama al template `azure-pipelines-stage-build.yml` con:

- Repositorio ECR: `ue1-ecr-upc-convalidador-fe`
- Credenciales AWS: `aws-ecr-dev`
- Cuenta AWS: `770066342538`
- Región: `us-east-1`

El template hace: Docker build, `ECRPushImage`, guarda metadatos (repo, imagen, tag) y publica artefactos docker + `.cdk-infra`.

### Infraestructura (`.cdk-infra/`)

Proyecto separado de AWS CDK (TypeScript) con:

- `cdk.json` — app ejecutada con `ts-node`, contexto CDK (AppRunner, ECS, IAM, S3, etc.)
- `lib/cdk-infra-stack.ts` — definición del stack
- `bin/cdk-infra.ts` — punto de entrada
- `@aws-cdk/aws-apprunner-alpha` — sugiere despliegue en AWS App Runner

Tests con Jest + `ts-jest`

## 5. Variables de entorno (`.env`)

```
NUXT_PUBLIC_BASE_URL=https://convalidador-be-dev-upc.stage01.link
NUXT_PUBLIC_GTM_CONTAINER_ID=GTM-NFTQJJL
```

Están expuestas al cliente vía `runtimeConfig.public`. El archivo está en `.gitignore` (no se versiona).

## 6. Observaciones destacables

- **SSR desactivado:** Es una SPA 100% renderizada en cliente (`ssr: false`). El SEO se maneja con `useHead()` y meta tags en cada página.
- **Persistencia inter-páginas:** Usa `sessionStorage` (`hasDataForm`, `hasResult`, `results`, `email`, datos del banner) para pasar información entre páginas y como condición de los middleware.
- **Validaciones:** Mensajes de error en español configurados manualmente en `convalidador-form.vue`.
- **GTM:** Plugin de cliente únicamente (`vue-gtm.client.js`), inicializado con el container ID del `.env`.
- **Tipado:** TypeScript con interfaces centralizadas en `store/interfaces/IConvalidador.ts`.
- **Build artifacts:** `.nuxt/` y `dist/` están gitignored; se generan en el pipeline de CI/CD.

---

## Puntos clave para un nuevo integrante

### 1. Setup y ejecución

- `npm install` → `npm run dev` (localhost:3000). Es Nuxt 3 en modo SPA (`ssr: false`).
- El `.env` no está en git; pedir las variables (`BASE_URL`, `GTM`) al equipo.
- No hay tests unitarios en el frontend; el CDK sí tiene Jest.

### 2. Arquitectura principal

- Rutas por archivo en `pages/`: `index` (home), `convalidador-form` (formulario 2 pasos), `resultado-simulacion`.
- Estado global con Pinia en `store/` (`useGlobalStore`); lógica de API en `api.js` vía `useFetch`.
- Middleware de ruta (`form.ts`, `result.ts`) protege páginas usando `sessionStorage` (`hasDataForm`, `hasResult`).

### 3. Estilo y componentes

- Tailwind CSS con `important: true` y paleta de colores UPC (`upc-red`, `upc-purple`, etc.).
- Componentes reutilizables en `components/`; formularios con `vee-validate` (mensajes en español hardcodeados).
- Fuentes personalizadas (`solano`, `zizou`, `public-sans`) en `assets/fonts`.

### 4. Despliegue

- Docker: `node:lts-alpine`, build + start, puerto 3000.
- CI/CD en Azure Pipelines: build imagen Docker → push a ECR (`ue1-ecr-upc-convalidador-fe`).
- Infra AWS separada en `.cdk-infra/` (CDK TypeScript, AppRunner alpha).

### 5. Reglas importantes

- No commitear `.env`, `.nuxt/`, `node_modules`, `dist`.
- Navegación entre páginas depende de `sessionStorage`; limpiarlo en `onUnmounted`.
- SEO se gestiona con `useHead()` en cada página (SSR desactivado).

---

# Defensa en entrevista técnica — Convalidador UPC

## ¿Qué es este proyecto y para qué sirve?

**Elevator pitch**
Es el frontend (SPA) del Convalidador de UPC, una herramienta que le permite a un futuro estudiante simular cuántos cursos de su carrera de origen se le convalidarían al ingresar a una carrera de la Universidad Peruana de Ciencias Aplicadas. Captura sus datos personales y académicos, consulta el backend, muestra los resultados convalidados por semestre y le permite descargar un PDF o enviarlo por correo.

**Flujo de usuario (qué resuelve)**
1. **Home:** carga información institucional y botón de inicio.
2. **Formulario de 2 pasos:** datos personales (nombre, DNI, email, teléfono, ciudad) + aceptación de Términos y marketing; luego selección de institución de origen, carrera de origen y carrera de interés en UPC.
3. **Resultado de simulación:** lista de cursos convalidados vs. totales por semestre, con opciones de descargar PDF o enviar resultados por email.

**Stack y decisiones técnicas para defender**

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Framework | Nuxt 3 (Vue 3, Composition API, `<script setup>`) | SPA con `ssr: false`; renderizado 100% en cliente ideal para un portal de admisión sin necesidad de SEO crítico por ruta. |
| Estado | Pinia | Store centralizado (`globalStore`) para compartir datos entre páginas sin props drilling. |
| Estilos | Tailwind CSS (JIT, `important: true`) | Rápido desarrollo de UI, paleta de marca UPC (`upc-red`, `upc-purple`, etc.) y diseño responsivo. |
| Formularios | vee-validate v4 | Validaciones declarativas con mensajes en español (`required`, `email`, `numeric`, `regex`). |
| HTTP | `useFetch` de Nuxt | Llamadas nativas al backend REST (`/home`, `/rtbs`, `/convalidate`, `/contact`, `/send-email`, etc.). |
| Analítica | `vue-gtag-next` (GTM) | Tracking de conversiones solo en cliente. |
| CI/CD | Azure Pipelines + Docker + ECR | Imagen `node:lts-alpine`, build en pipeline y push a ECR. |
| Infra | AWS CDK (TypeScript) | Definición de infraestructura como código (probablemente App Runner / ECS). |

**Arquitectura y puntos fuertes**
- Rutas basadas en archivo en `pages/` (`index`, `convalidador-form`, `resultado-simulacion`).
- Middleware de navegación (`form.ts`, `result.ts`) que valida `sessionStorage` (`hasDataForm`, `hasResult`) para evitar saltarse pasos del flujo.
- Persistencia entre páginas vía `sessionStorage` (datos del banner, resultados, email), útil en SPA sin SSR.
- Tipado centralizado en `store/interfaces/IConvalidador.ts` (interfaces de `HomePage`, `Rtbs`, `Selectors`, `ConvalidateResult`, etc.).
- SEO manual con `useHead()` en cada página (meta tags, Open Graph, Twitter Cards).

**Guion corto para la entrevista**

"Este proyecto es el frontend del Convalidador de UPC, una herramienta para que aspirantes simulen cuántos cursos de sus estudios previos se convalidan al entrar a una carrera de la universidad. El usuario llena un formulario de dos pasos con datos personales y académicos, el sistema consulta una API REST y muestra los resultados por semestre, con opción de descargar un PDF o enviarlos por correo. Está construido con Nuxt 3 en modo SPA, Pinia para estado global, Tailwind CSS y vee-validate para formularios en español. Se despliega con Docker vía Azure Pipelines a ECR, y la infraestructura en AWS se gestiona con CDK. Las decisiones clave fueron SSR desactivado por ser un portal de admisión, middlewares protegidos por sessionStorage para controlar el flujo, y tipado centralizado en Pinia."

Si te preguntan por el backend, di que este repo solo consume una API externa cuya URL viene en `.env` (`NUXT_PUBLIC_BASE_URL`).

---

# 5 Decisiones técnicas reales — Convalidador UPC

Aquí tienes 5 decisiones técnicas reales de este proyecto, escritas con la estructura que pediste, listas para usar en la entrevista:

## 1. Decisión técnica: SPA puro con SSR desactivado

**Qué se hizo:** Configurar Nuxt 3 como aplicación de cliente único (`ssr: false`) en lugar de renderizado del lado del servidor.

**Por qué:** Es un portal de admisión/convalidación donde el SEO por ruta no es crítico; al desactivar SSR simplificamos el despliegue (no necesitamos servidor Node en runtime para renderizar HTML) y el contenido se entrega estático al cliente.

**Evidencia en el código:** `nuxt.config.ts:12` → `ssr: false`.

**Qué decir en la entrevista:** “Opté por una arquitectura SPA porque la prioridad era la interactividad del formulario y un despliegue sencillo, no el indexado orgánico de cada ruta.”

**Límite honesto:** “Si el proyecto requiriera posicionamiento en buscadores por cada carrera o resultado, cambiaría a SSR o usaría `nuxt generate` para pre-renderizar rutas.”

## 2. Decisión técnica: Estado centralizado con Pinia (useGlobalStore)

**Qué se hizo:** Crear un único store global (`store/index.ts`) que concentra todo el estado: datos del home, RTBs, documentos legales, ciudades, selectores y resultados de convalidación, con acciones asíncronas que consumen `useFetch`.

**Por qué:** Evitar prop drilling entre páginas y permitir que las acciones de API vivan junto al estado que mutan, además de facilitar el acceso a los datos desde cualquier ruta.

**Evidencia en el código:** `store/index.ts:1-11`, `store/state.ts:10-28`, `store/actions.ts:1-51`.

**Qué decir en la entrevista:** “Centralicé todo el estado en un solo store de Pinia para que cualquier página acceda a los datos sin pasar props manualmente, y la lógica de carga de datos esté acoplada al estado que modifica.”

**Límite honesto:** “Si el proyecto crece mucho, dividiría el store por dominio (`homeStore`, `formStore`, `resultStore`) para evitar un ‘god store’ difícil de mantener.”

## 3. Decisión técnica: sessionStorage como puente entre páginas y middleware de guardia

**Qué se hizo:** Guardar flags (`hasDataForm`, `hasResult`) y objetos (`results`, `email`, datos del banner) en `sessionStorage`, y usar middleware de ruta (`form.ts`, `result.ts`) que redirigen a `/` si faltan esos datos.

**Por qué:** En una SPA sin servidor necesitamos persistir el progreso del flujo entre recargas y evitar que el usuario acceda directamente al resultado sin haber enviado el formulario.

**Evidencia en el código:** `middleware/form.ts:1-5`, `middleware/result.ts:1-5`, `pages/convalidador-form.vue:451-452`, `pages/resultado-simulacion.vue:117-123`.

**Qué decir en la entrevista:** “Uso `sessionStorage` como puente entre páginas y middleware para forzar el orden del flujo: home → formulario → resultados, impidiendo saltos directos a etapas que no corresponden.”

**Límite honesto:** “`sessionStorage` se borra al cerrar la pestaña y no es seguro para datos sensibles; en producción movería la validación de estado al backend o usaría un mecanismo más robusto.”

## 4. Decisión técnica: Capa de API aislada en api.js

**Qué se hizo:** Crear un archivo `api.js` con funciones exportadas (`postSendDataForm`, `postDownloadPdf`, `postSendEmail`) que encapsulan `useFetch` y devuelven `{ data, error }` normalizados.

**Por qué:** Centralizar los endpoints y el manejo de errores, evitar repetir `useFetch` en cada componente y facilitar cambios si la URL del backend varía.

**Evidencia en el código:** `api.js:1-27`, consumo en `pages/convalidador-form.vue:180` y `pages/resultado-simulacion.vue:101`.

**Qué decir en la entrevista:** “Aislé las llamadas HTTP en `api.js` para que los componentes solo se ocupen de la lógica de vista, no de cómo se construye la URL o se parsea la respuesta.”

**Límite honesto:** “No incluye interceptores de axios ni reintentos automáticos; si la API crece, migraría a un cliente HTTP con interceptores de token y lógica de retry.”

## 5. Decisión técnica: Validaciones de formulario en español con vee-validate

**Qué se hizo:** Configurar vee-validate v4 con reglas (`required`, `email`, `numeric`, `regex`, `alpha_spaces`) y mensajes de error personalizados en español mediante `configure({ generateMessage })`.

**Por qué:** Brindar una experiencia de usuario localizada y consistente, con validación declarativa en el template (`:rules="item.rules"`) sin lógica imperativa por campo.

**Evidencia en el código:** `pages/convalidador-form.vue:472-507`, reglas aplicadas en líneas 245, 279, 288, 297.

**Qué decir en la entrevista:** “Implementé validaciones declarativas con mensajes en español para que el usuario entienda inmediatamente qué corregir, sin escribir lógica de validación imperativa en cada campo.”

**Límite honesto:** “Los mensajes están hardcodeados en el componente; para escalar los extraería a un archivo de i18n o constantes de mensajes.”

**Consejo para la entrevista:** Elige las 3 o 4 que mejor recuerdes y habla primero del problema de negocio (flujo del candidato, marca UPC, entorno de admisión) y luego de la decisión técnica. Eso demuestra que no programaste “por programar”, sino que resolviste necesidades reales.

---

# 5 Decisiones técnicas adicionales — Convalidador UPC

Aquí tienes 5 decisiones técnicas más, con la misma estructura, para que tengas un total de 10 y puedas elegir las que mejor domines:

## 6. Decisión técnica: <ClientOnly> para el formulario con vee-validate

**Qué se hizo:** Envolver el `<VForm>` de vee-validate dentro de `<ClientOnly>` en `pages/convalidador-form.vue`.

**Por qué:** vee-validate depende del `window` y del DOM del navegador; al envolverlo en `<ClientOnly>` evitamos errores de hidratación en Nuxt (aunque SSR esté desactivado, el componente se monta solo en cliente) y garantizamos que las reglas de validación se inicialicen correctamente.

**Evidencia en el código:** `pages/convalidador-form.vue:37-96` (`<ClientOnly>` envuelve `<VForm>`).

**Qué decir en la entrevista:** “Usé `<ClientOnly>` para aislar la librería de formularios y asegurar que solo se renderice en el navegador, evitando problemas de hidratación y manteniendo el formulario funcional.”

**Límite honesto:** “Si en el futuro necesitaramos SSR, tendría que buscar una alternativa de validación compatible con servidor o cargar vee-validate de forma condicional.”

## 7. Decisión técnica: useHead() dinámico en cada página para SEO y Open Graph

**Qué se hizo:** Llamar a `useHead()` dentro de `index.vue` y `resultado-simulacion.vue` para inyectar título, descripción, imágenes y meta tags de Facebook y Twitter, obteniendo parte del contenido de `sessionStorage`.

**Por qué:** Como el proyecto es SPA (`ssr: false`), no hay renderizado del servidor que genere metas estáticas; inyectarlos en el cliente permite que al compartir el enlace en redes sociales se vea el preview correcto de cada página.

**Evidencia en el código:** `pages/index.vue:64-120`, `pages/resultado-simulacion.vue:254-310`.

**Qué decir en la entrevista:** “Implementé meta tags dinámicos con `useHead()` para compensar la falta de SSR y asegurar que las redes sociales muestren el banner y descripción correctos al compartir la simulación.”

**Límite honesto:** “Los crawlers que no ejecuten JavaScript no verán esos metas; si el SEO se volviera crítico, pasaría a SSR o pre-renderizado con `nuxt generate`.”

## 8. Decisión técnica: Selects encadenados y dependientes en el formulario

**Qué se hizo:** En el paso 2 del formulario, la lista de grados de origen depende de la institución seleccionada, y la lista de semestres se genera dinámicamente según el `num_semesters` del grado elegido, todo mediante `watch` sobre los `ref` de selección.

**Por qué:** El backend devuelve datos jerárquicos (instituciones → grados → ciclos), y el frontend debe reflejarlos en cascada sin recargar la página, guiando al usuario en una selección válida.

**Evidencia en el código:** `pages/convalidador-form.vue:363-391` (`watch` sobre `originInstitutionSelected` y `originCareerSelected`).

**Qué decir en la entrevista:** “Construí selectores dependientes en cascada para que el usuario solo vea opciones válidas según lo que eligió antes, evitando combinaciones inválidas de institución y carrera.”

**Límite honesto:** “La lógica de filtrado vive en el componente; si crecen más niveles de dependencia, la movería a un composable o al store para no ensuciar el componente de vista.”

## 9. Decisión técnica: Google Tag Manager solo en cliente (`.client.js`)

**Qué se hizo:** Crear `plugins/vue-gtm.client.js` (sufijo `.client`) que inicializa `vue-gtag-next` y hace `trackRouter(useRouter())`.

**Por qué:** El sufijo `.client` le dice a Nuxt que ejecute ese plugin únicamente en el navegador, evitando intentos de acceder a `window` o `document` durante el renderizado del servidor y respetando la arquitectura SPA.

**Evidencia en el código:** `plugins/vue-gtm.client.js:1-12`.

**Qué decir en la entrevista:** “Aislé el analytics en un plugin de cliente para que GTM solo se active en el navegador y no cause errores en entornos de renderizado del servidor.”

**Límite honesto:** “Si necesitaramos eventos de servidor o medición sin cookies, GTM solo en cliente no cubriría esos casos.”

## 10. Decisión técnica: Design system de marca en tailwind.config.js

**Qué se hizo:** Definir en Tailwind una paleta de colores propia de UPC (`upc-red`, `upc-purple`, `upc-blue`, `upc-gray`, `upc-black`), fuentes personalizadas (`solano`, `zizou`, `public-sans`) y utilidades como `screen-full` y `md-h`.

**Por qué:** Centralizar los tokens de diseño de la universidad evita colores hardcodeados en los componentes y permite cambiar la identidad visual en un solo archivo si la marca se actualiza.

**Evidencia en el código:** `tailwind.config.js:15-64` (colores y `fontFamily`).

**Qué decir en la entrevista:** “Extraje los colores y fuentes de la marca UPC a Tailwind como un sistema de tokens, para que la UI sea consistente y fácil de mantener sin clases mágicas dispersas.”

**Límite honesto:** “Tener `important: true` global puede generar conflictos de especificidad si se integran componentes de librerías externas con estilos propios.”

Con estas 10 decisiones tienes material suficiente para una entrevista técnica sólida. Te recomiendo elegir 4 o 5 que realmente hayas tocado y explicarlas con la estructura que te pediste, siempre cerrando con el “límite honesto” para mostrar madurez técnica.

---

# 8 Preguntas técnicas probables — Convalidador UPC

Aquí tienes 8 preguntas técnicas probables para la entrevista, con respuestas, evidencia y límites honestos, siguiendo tu estructura:

## 1. ¿Cómo evitas que un usuario acceda directamente a la página de resultados sin haber llenado el formulario?

**Respuesta recomendada:**
Uso middleware de ruta en Nuxt. `middleware/result.ts` verifica si existe `sessionStorage.getItem("hasResult")`; si no está, redirige a la home (`/`). De forma similar, `middleware/form.ts` valida `hasDataForm` antes de permitir entrar al formulario. Estas reglas se aplican con `definePageMeta({ middleware: ["result"] })` en cada página protegida.

**Evidencia:**
- `middleware/result.ts:1-5` — `if (!window.sessionStorage.getItem("hasResult")) return navigateTo("/")`.
- `middleware/form.ts:1-5` — misma lógica para `hasDataForm`.
- `pages/resultado-simulacion.vue:142-144` — `definePageMeta({ middleware: ["result"] })`.

**Límite honesto que puedes mencionar:**
“`sessionStorage` se borra al cerrar la pestaña y es de cliente, por lo que un usuario avanzado podría manipularlo. Para mayor seguridad, validaría el estado también en el backend antes de entregar resultados sensibles.”

## 2. ¿Cómo se comparte el estado entre páginas sin pasar props manualmente?

**Respuesta recomendada:**
Con Pinia. Definí un único store global llamado `globalStore` que concentra `dataHomePage`, `dataRtbs`, `dataConvalidateResult`, entre otros. Las páginas acceden con `useGlobalStore()` y mutan el estado desde acciones asíncronas que consumen `useFetch`.

**Evidencia:**
- `store/index.ts:1-11` — `defineStore("globalStore", {...})`.
- `store/state.ts:10-28` — definición de `ConvalidadorState`.
- `pages/index.vue:24` — `const globalState = useGlobalStore();`.

**Límite honesto que puedes mencionar:**
“Si el proyecto crece, este store podría convertirse en un ‘god store’ difícil de mantener. Lo dividiría por dominio: `homeStore`, `formStore`, `resultsStore`.”

## 3. ¿Por qué está desactivado el SSR y qué implicancia tiene eso?

**Respuesta recomendada:**
Porque es un portal de admisión orientado a formularios interactivos, no a contenido indexable por buscadores. Al poner `ssr: false` en Nuxt, la aplicación se renderiza 100% en el cliente, lo que simplifica el despliegue y elimina la necesidad de un servidor Node renderizando HTML en cada request.

**Evidencia:**
- `nuxt.config.ts:12` — `ssr: false`.

**Límite honesto que puedes mencionar:**
“Los crawlers que no ejecuten JavaScript no verán el contenido renderizado. Si el SEO por carrera o resultado se volviera crítico, cambiaría a SSR o usaría `nuxt generate` para pre-renderizar rutas estáticas.”

## 4. ¿Cómo se centralizan las llamadas a la API backend?

**Respuesta recomendada:**
Creé una capa de API aislada en `api.js` con funciones como `postSendDataForm`, `postDownloadPdf` y `postSendEmail`. Todas usan `useFetch` de Nuxt y devuelven `{ data, error }` normalizados. Los componentes solo importan estas funciones y no escriben URLs ni lógica de fetch directamente.

**Evidencia:**
- `api.js:1-27` — las tres funciones expuestas.
- `pages/convalidador-form.vue:180` — `import { postSendDataForm } from "~~/api";`.
- `store/actions.ts:11-48` — uso de `useFetch` para endpoints como `/home`, `/rtbs`, `/convalidate`.

**Límite honesto que puedes mencionar:**
“Actualmente no tiene interceptores de autenticación ni reintentos automáticos. Si la API crece, migraría a un cliente HTTP (axios o fetch con wrapper) que maneje tokens y errores globales.”

## 5. ¿Cómo funcionan los selectores encadenados del formulario (institución → carrera → semestres)?

**Respuesta recomendada:**
Cuando el usuario selecciona una institución, un `watch` sobre `originInstitutionSelected` filtra los grados de origen desde `dataSelectors.origin_degrees`. Al seleccionar una carrera, otro `watch` lee `num_semesters` y genera la lista de semestres dinámicamente. Los datos se cargan con `getSelectors(api)` al avanzar al paso 2.

**Evidencia:**
- `pages/convalidador-form.vue:347-401` — `handleNextStep` carga selectores y los `watch` de líneas 363 y 377.
- `store/actions.ts:31-36` — `getSelectors` consume `${baseUrl}/selectors?region`.

**Límite honesto que puedes mencionar:**
“La lógica de filtrado vive dentro del componente de vista. Si aparecen más niveles de dependencia, la extraería a un composable o al store para no ensuciar el template.”

## 6. ¿Cómo validas el formulario y por qué los mensajes están en español?

**Respuesta recomendada:**
Uso vee-validate v4 con `<VForm>` y `<VField>`. Definí reglas (`required`, `email`, `numeric`, `regex`, `alpha_spaces`) y personalicé los mensajes con `configure({ generateMessage })` para que aparezcan en español (“es requerido”, “no cumple con el formato”, etc.). Además envolví el formulario en `<ClientOnly>` porque depende del `window` del navegador.

**Evidencia:**
- `pages/convalidador-form.vue:472-507` — `configure` con mensajes en español.
- `pages/convalidador-form.vue:37-96` — `<ClientOnly>` envolviendo `<VForm>`.
- `pages/convalidador-form.vue:245,279,288,297` — reglas aplicadas a los campos.

**Límite honesto que puedes mencionar:**
“Los mensajes están hardcodeados en el componente. Para escalar, los movería a un sistema de i18n o a un archivo de constantes de mensajes.”

## 7. ¿Qué hace el plugin vue-gtm.client.js y por qué termina en .client?

**Respuesta recomendada:**
Inicializa Google Tag Manager con `vue-gtag-next` usando el `gtmContainerId` del runtime config y hace `trackRouter(useRouter())` para seguir cambios de ruta. El sufijo `.client` le indica a Nuxt que ejecute el plugin únicamente en el navegador, evitando errores de acceso a `window` o `document` en entornos de servidor.

**Evidencia:**
- `plugins/vue-gtm.client.js:1-12` — definición del plugin y `trackRouter`.

**Límite honesto que puedes mencionar:**
“Al estar solo en cliente, eventos que ocurran antes de la hidratación o mediciones de servidor no se capturan. Si se necesita analítica más completa, evaluaría una solución híbrida.”

## 8. ¿Cómo se despliega este proyecto y qué rol cumple Docker?

**Respuesta recomendada:**
Se construye una imagen Docker con `node:lts-alpine` que instala dependencias, ejecuta `npm run build` y levanta `npm start` en el puerto 3000. Azure Pipelines builda la imagen, la pushea a ECR (`ue1-ecr-upc-convalidador-fe`) y despliega la infraestructura con AWS CDK (probablemente App Runner). En local se puede probar con `docker-compose` mapeando el puerto 3000.

**Evidencia:**
- `Dockerfile:1-27` — build, `npm start`, `NUXT_PORT=3000`.
- `docker-compose.yml:1-11` — servicio web, puertos `3000:3000`.
- `azure-pipelines.yml:1-19` — trigger en `develop`/`release` y template de build/push a ECR.

**Límite honesto que puedes mencionar:**
“El `Dockerfile` hace build dentro de la imagen, lo que aumenta el tamaño de la imagen final. Una mejora sería multi-stage build para separar dependencias de desarrollo del runtime.”

---

# Resumen del proyecto para entrevista

Este proyecto resuelve un problema real de admisión universitaria: la falta de transparencia en la convalidación de cursos. Antes, un aspirante a la UPC no sabía cuántos créditos de su institución previa se le reconocerían hasta pasar por un trámite manual y lento. Con este portal, el candidato simula su convalidación en línea, ve el plan de estudios por semestre y puede descargar los resultados. Eso reduce la carga operativa de admisiones y le da al estudiante la información que necesita para decidir matricularse. Desde lo técnico, elegí una arquitectura SPA con estado centralizado en Pinia y middleware de ruta para guiar ese flujo sin fricción, priorizando la experiencia del usuario sobre el SEO, que no era crítico para este caso de uso.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi Rol en el Proyecto

Fui desarrollador frontend responsable de la implementación de la aplicación web @convalidador, una herramienta construida con Nuxt 3. Mi trabajo abarcó desde la estructura de páginas y componentes reutilizables hasta la gestión de estado global, integración de formularios validados y manejo de APIs de validación.

Responsabilidades principales

- Desarrollo de vistas principales con Nuxt 3 en modo SPA (ssr: false).
- Creación de componentes de interfaz reutilizables con Tailwind CSS: botones, campos de texto, checkboxes, dropdowns, modales, sliders y secciones de filtro.
- Gestión del estado global con Pinia (store con state, actions e interfaces tipadas en TypeScript).
- Implementación de formularios con validación usando Vee-Validate y sus reglas asociadas.
- Integración de carruseles y sliders comparativos con Splide.js (@splidejs/vue-splide).
- Configuración de analítica y seguimiento con vue-gtag-next (Google Tag Manager).
- Manejo de variables de entorno con @nuxtjs/dotenv y runtimeConfig en nuxt.config.ts.
- Diseño de transiciones entre páginas con pageTransition (modo out-in).
- Consumo de APIs y manejo de respuestas para mostrar resultados de validación.
- Trabajo con plantillas de correo electrónico en tempalteEmails/.

Aprendizajes y Logros Técnicos

### Vue 3 y Composition API
Profundicé en el uso de <script setup>, ref, reactive, computed y watch para construir componentes reactivos y mantenibles.

### Nuxt 3
Aprendí a configurar una aplicación Nuxt 3 con módulos (Tailwind, Pinia, Dotenv), a manejar el enrutamiento basado en archivos en pages/, y a trabajar con runtimeConfig para variables de entorno públicas.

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

Fui responsable del desarrollo del frontend del Convalidador de UPC. Mi trabajo abarcó:

- Construir la SPA con Nuxt 3 y Vue 3 (Composition API), incluyendo las tres rutas principales: home, formulario de convalidación y resultados.
- Implementar el estado global con Pinia (useGlobalStore) centralizando datos del home, RTBs, selectores, documentos legales y resultados de convalidación.
- Desarrollar el formulario de dos pasos con validaciones en español usando vee-validate, incluyendo selectores encadenados (institución → carrera → semestres).
- Crear la capa de llamadas a la API en api.js consumiendo el backend REST mediante useFetch.
- Configurar Tailwind CSS con la paleta de marca UPC y componentes reutilizables (botones, modales, tablas, dropdowns).
- Configurar middlewares de ruta para proteger el flujo de navegación basado en sessionStorage.
- Integrar Google Tag Manager solo en cliente para seguimiento de conversiones.
- Preparar el proyecto para contenedorización con Docker y despliegue vía Azure Pipelines a ECR.

Aprendizajes clave

### Arquitectura SPA sin SSR

Aprendí cuándo conviene desactivar el renderizado del servidor y cómo compensar el SEO y el uso de window/document con `<ClientOnly>` y `useHead()` dinámico.

### Manejo de estado en Pinia

Entendí la importancia de centralizar el estado para evitar prop drilling, pero también los riesgos de crear un "god store" si no se divide por dominio a medida que crece la app.

### Flujos multi-paso en SPA

Implementé guardia de rutas con middlewares y persistencia inter-páginas mediante sessionStorage, conociendo sus limitaciones de seguridad y persistencia.

### Validaciones de formularios

Configuré vee-validate con reglas y mensajes localizados, separando la lógica de validación de la vista.

### Despliegue contenedorizado

Trabajé con Dockerfile, docker-compose y pipelines de Azure que pushean imágenes a ECR, comprendiendo el ciclo de build → push → despliegue en AWS.

### Toma de decisiones técnicas con trade-offs

Aprendí a justificar cada decisión (SSR off, sessionStorage, dispatcher estático, etc.) mencionando no solo el beneficio, sino también el límite honesto y cómo evolucionaría la solución si el proyecto crece.
