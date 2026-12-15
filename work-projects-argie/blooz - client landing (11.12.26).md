# Blooz — Landing de Clientes y Onboarding de la Plataforma de Delivery
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## a. ¿Qué es, qué hace y para qué sirve este proyecto?

**Blooz** es el frontend público (landing / sitio de clientes) de la plataforma de entrega a domicilio y logística urbana Blooz (**blooz.pe**). Es una aplicación cliente construida con **Nuxt.js 2** y **Vue 2**, desplegada como sitio estático (`target: 'static'`, `ssr: false`).

### ¿Qué hace?

Es el punto de entrada y captación del negocio: permite a visitantes y empresas cotizar envíos, registrarse como clientes (empresas) o como repartidores ("bloozer"), hacer pedidos, consultar planes y acceder al panel de usuario autenticado (`/app/*`). Se conecta a una API backend (**onboarding-api.blooz.pe**) para autenticación, creación de órdenes, cálculo de precios, seguimiento y gestión de catálogo.

### Para qué sirve

Servir de capa de presentación y onboarding multiempresa del ecosistema Blooz, soportando tres perfiles principales:

- **Cliente / empresa:** solicita envíos, gestiona sucursales y pedidos.
- **Bloozer / repartidor:** se postula, gestiona su vehículo y rutas de entrega.
- **Tomador de pedidos / administrador:** opera el panel de despacho y administración.

---

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Blooz resuelve el problema de logística de última milla desordenada y costosa para empresas y comercios locales, especialmente en Perú:

1. **Falta de una puerta de entrada digital unificada:** comercios que necesitan enviar pedidos no tienen una forma estandarizada de cotizar, crear órdenes y hacer seguimiento sin depender de WhatsApp o llamadas.
2. **Onboarding fragmentado:** no hay un flujo sencillo para que una empresa se registre como cliente ni para que un repartidor independiente se una a la red de entregas.
3. **Visibilidad y trazabilidad limitada:** clientes y repartidores carecen de un panel donde consultar estado de pedidos, rutas y entregas en tiempo real.
4. **Captación de demanda:** la landing funciona como canal de adquisición (SEO, Google Tag Manager, Facebook Pixel) para convertir visitantes en clientes o repartidores.

### ¿Es un problema real en el mercado?

Sí. La entrega de última milla es uno de los cuellos de botella más costosos y críticos del comercio electrónico y el retail local en Latinoamérica. Existe demanda real de plataformas que conecten comercios con repartidores de forma eficiente, con cálculo de precios por distrito, trazabilidad de pedidos y gestión de flotas. Blooz apunta a ese nicho con un modelo SaaS/plataforma de delivery para empresas peruanas.

---

## c. Estructura, arquitectura y entorno de ejecución

### Pila tecnológica

| Capa | Tecnología |
|------|------------|
| Framework | Nuxt.js 2.14.12 (modo SPA estático, `ssr: false`, `target: 'static'`) |
| Vue | Vue 2.6.12 |
| Lenguaje | JavaScript (ES6+, no TypeScript) |
| UI Framework | Buefy (Bulma), `@neneos/nuxt-animate.css` |
| Estilos | SCSS (Sass), `nuxt-sass-resources-loader` |
| Estado | Vuex (store central en `store/index.js` + módulos por dominio) |
| HTTP | Axios (`@nuxtjs/axios`) + instancias `api` / `publicApi` |
| Autenticación | `@nuxtjs/auth-next` (estrategia local, token tipo Token) |
| Validación de formularios | `vee-validate` + `vee-validate/dist/rules` |
| Mapas | Google Maps JS API (`@googlemaps/js-api-loader`) |
| Tiempo real | Pusher (`vue-pusher`) |
| Fechas | Moment.js (`@nuxtjs/moment`) |
| Analítica / Marketing | Google Tag Manager, Facebook Pixel |
| Alertas | SweetAlert2 |
| Lint / Format | ESLint + Prettier |
| Pruebas E2E | WebdriverIO 6 (Mocha) |

### Arquitectura y flujo de ejecución

1. **Entrada por subdominio (multitenancy):** El middleware global `middleware/domain.js` lee `window.location.host`, toma el primer segmento (`parts[0]`) y lo guarda en el store como `domain`. Ese valor se usa para consultar la página del sitio (`/sitepage/view/${domain}`) y para construir la URL del backend dinámicamente (`utils/baseUrl.js` → `getBaseURL()` resuelve `localhost`, `-apidev.blooz.*` o `-api.blooz.*` según el host).
2. **Renderizado:** Es una SPA estática generada con `nuxt generate`. No hay SSR; el render ocurre en el navegador.
3. **Capa de servicios:** `services/api.js` expone instancias Axios (`api` autenticada, `publicApi` pública) con interceptores que inyectan el `baseURL` por request. `services/backend.js` concentra toda la lógica de llamadas al backend (auth, órdenes, pagos, distritos, rates, postulación de clientes/repartidores, etc.).
4. **Estado global:** Vuex en `store/index.js` maneja token, usuario, dominio, ciudad, direcciones, rutas, pedidos, marcadores de mapa, etc.
5. **Enrutamiento:** Páginas en `pages/` (rutas automáticas de Nuxt). Área privada bajo `pages/app/` (pedidos, rutas, sucursales, admin). Middleware de ruta `domain` aplicado globalmente; middleware `authenticated.js` para rutas protegidas.
6. **Plugins:** `auth.js` (interceptor de auth), `global.js`, `pusher.js`, `draggable.js`, `validate.js`, `nuxt-client-init.js`.
7. **Componentes:** `components/public/` (secciones de landing: Banner, HowItWorks, WhyChooseUs, OurClients, ShippingCalculator), `components/app/`, `components/inputs/`, `components/maps/`, `components/modals/`, `components/tables/`.
8. **Utilidades:** `utils/` con helpers de mapas, distritos, precios, monedas, marcas de vehículos, localStorage, etc.

### Entorno de ejecución

- **Node.js 14** (requisito indicado en README).
- **Desarrollo:** `npm run dev` → Nuxt en `localhost:3000` con hot-reload.
- **Producción:** `npm run build` + `npm run export` (genera sitio estático en `dist/`), servible por cualquier servidor estático/CDN.
- **Variables de entorno:** URLs del backend en `utils/baseUrl.js`; IDs de GTM (`G-K1JTJ9VDH8`), Facebook Pixel (`651754152008293`) y clave de Google Maps embebida en `nuxt.config.js`.
- **Despliegue objetivo:** sitios estáticos por subdominio/tenant bajo `blooz.pe` y entornos dev (`*.apidev.blooz.*`).

### Rutas principales públicas

| Página | Propósito |
|--------|-----------|
| `/` | Landing principal (banner, cómo funciona, por qué elegirnos, clientes/testimonios) |
| `/cotizar` / `/cotiza-aqui` | Calculador de envíos (ShippingCalculator) |
| `/login` | Inicio de sesión |
| `/postular-negocio` | Registro de empresa/cliente (formulario multipaso con vee-validate) |
| `/postular-bloozer` | Registro de repartidor (formulario multipaso, datos de vehículo, documentos) |
| `/hacer-pedidos` | Landing de creación de pedidos |
| `/planes` | Planes/SaaS |
| `/preguntas-frecuentes` | FAQ |
| `/promos` | Promociones |
| `/tracking/*` | Seguimiento de órdenes |
| `/exito-negocio` / `/exito-repartidor` | Páginas de éxito post-registro |
| `/app/*` | Panel privado autenticado (pedidos, rutas, sucursales, historial, admin) |

### Notas de madurez

- Proyecto con dependencias antiguas (Vue 2, Nuxt 2, Node 14) → candidato a migración a versiones actuales.
- Algunas claves de API y IDs de analítica están hardcodeadas en `nuxt.config.js`; convendría moverlas a variables de entorno.
- Cuenta con suite de pruebas E2E (WebdriverIO) en `test/` y `wdio.conf.js`.

---

## d. Onboarding: Guía para nuevos integrantes en client-landing (Blooz)

### 1. Qué es este proyecto

Es el frontend público (landing y sitio de clientes) de la plataforma de delivery Blooz (blooz.pe). Construido con Nuxt.js 2 + Vue 2 (JavaScript, no TypeScript), desplegado como sitio estático (`ssr: false`, `target: 'static'`).

Sirve como puerta de entrada y onboarding del ecosistema: visitantes pueden cotizar envíos, empresas se registran como clientes, repartidores se postulan como "bloozer", y usuarios autenticados acceden a un panel privado (`/app/*`). Se conecta a una API backend (**onboarding-api.blooz.pe**).

### 2. Entorno y requisitos

- **Node.js 14** (versión indicada en el README; usar nvm o n para manejarla).
- **Instalar dependencias:** `npm install`.
- **Ejecutar en desarrollo:** `npm run dev` (levanta Nuxt en `localhost:3000` con hot-reload).
- **Build para producción:** `npm run build` + `npm run export` (genera estático en `dist/`).
- **Lint:** `npm run lint` o `npm run lint:fix`.
- **Pruebas E2E:** `npm run test:e2e` (WebdriverIO + Mocha, ver `wdio.conf.js`).

### 3. Estructura clave de carpetas

| Carpeta | Qué contiene |
|---------|--------------|
| `pages/` | Rutas automáticas de Nuxt. Público en raíz; área privada bajo `pages/app/`. |
| `components/` | Componentes reutilizables: `public/` (landing), `app/`, `inputs/`, `maps/`, `modals/`, `tables/`. |
| `store/` | Estado global Vuex (`store/index.js`) y módulos por dominio (`createOrder/`, `dayRoutes/`, etc.). |
| `services/` | Capa de API: `api.js` (instancias Axios), `backend.js` (todas las llamadas al backend), `map/`. |
| `plugins/` | Inicialización de Nuxt: `auth.js`, `global.js`, `pusher.js`, `draggable.js`, `validate.js`, `nuxt-client-init.js`. |
| `middleware/` | `domain.js` (multitenencia por subdominio), `authenticated.js` (protección de rutas). |
| `layouts/` | Layouts por tipo de página (`default.vue`, `layout-login.vue`, `layout-app.vue`, etc.). |
| `utils/` | Helpers: `baseUrl.js`, `localStorageKeys.js`, mapas, distritos, precios, marcas de vehículos, etc. |
| `assets/` | SCSS (`scss/main.scss`), fuentes, imágenes. |
| `static/` | Archivos estáticos servidos tal cual (`favicon.ico`, imágenes). |

### 4. Arquitectura y conceptos críticos

#### Multitenencia por subdominio

El middleware global `middleware/domain.js` lee `window.location.host`, toma el primer segmento (`parts[0]`) y lo guarda en el store como `domain`. Ese valor se usa para:

- Consultar la página del sitio en el backend (`/sitepage/view/${domain}`).
- Resolver la URL del backend dinámicamente en `utils/baseUrl.js` (`getBaseURL()` distingue `localhost`, `-apidev.blooz.*` y `-api.blooz.*`).

Cuando trabajes en local, ten en cuenta que la URL del backend cambia según el host.

#### Renderizado

Es una SPA estática. No hay SSR; todo renderiza en el navegador. Se genera con `nuxt generate` y se sirve desde cualquier servidor estático/CDN.

#### Capa de servicios

- `services/api.js`: crea instancias Axios `api` (con auth) y `publicApi` (sin auth), con interceptores que inyectan el `baseURL` por request.
- `services/backend.js`: concentra toda la lógica de llamadas al endpoint (auth, órdenes, cálculo de precios, distritos, pagos, postulación de clientes/repartidores, admin, etc.). Si necesitas consumir un endpoint nuevo, probablemente se agregue aquí.

#### Autenticación

- Usa `@nuxtjs/auth-next` con estrategia local.
- El token se envía como header `Token <token>`.
- Se persiste en cookies vía `js-cookie`.
- Los redirects de auth están configurados en `nuxt.config.js` (`auth.redirect`).

#### Formularios

- Los registros de cliente (`postular-negocio.vue`) y repartidor (`postular-bloozer.vue`) son formularios multipaso con `vee-validate` (`ValidationObserver`) y validación por campo.
- Cada paso define una estructura de campos con `type`, `rules`, `model`, `label`, etc.

#### Mapas y servicios externos

- Google Maps JS API (clave embebida en `nuxt.config.js`).
- Pusher para tiempo real (`vue-pusher`).
- Google Tag Manager y Facebook Pixel para marketing/analítica.
- SweetAlert2 para alertas.

### 5. Páginas y rutas más importantes

| Ruta | Propósito |
|------|-----------|
| `/` | Landing principal |
| `/cotizar`, `/cotiza-aqui` | Calculador de envíos |
| `/login` | Inicio de sesión |
| `/postular-negocio` | Registro de empresa/cliente |
| `/postular-bloozer` | Registro de repartidor |
| `/hacer-pedidos` | Landing de pedidos |
| `/planes` | Planes SaaS |
| `/tracking/*` | Seguimiento de órdenes |
| `/exito-negocio`, `/exito-repartidor` | Páginas de éxito |
| `/app/*` | Panel privado autenticado (pedidos, rutas, sucursales, historial, admin) |

### 6. Gotchas y puntos de atención

1. **Dependencias antiguas:** Vue 2, Nuxt 2, Node 14, `node-sass`. No instales paquetes que requieran Node moderno sin verificar compatibilidad.
2. **Claves hardcodeadas:** La clave de Google Maps, ID de GTM y Facebook Pixel están en `nuxt.config.js`. Considera moverlas a variables de entorno.
3. **No es TypeScript:** Todo es JavaScript. No esperes tipado estático.
4. **Multitenencia:** Si pruebas rutas en local, el comportamiento del backend puede variar según el host (`localhost` vs `blooz.pe`).
5. **Estilos:** SCSS global en `assets/scss/main.scss` + mixins cargados por `nuxt-sass-resources-loader`. Muchos componentes usan scoped SCSS con variables CSS (`--color-primary`, `--font-bold`, etc.).
6. **ESLint + Prettier:** Hay reglas estrictas (`eslint-plugin-vue`, `eslint-plugin-prettier`). Ejecuta `npm run lint:fix` antes de commitear.
7. **Vuex:** El store central (`store/index.js`) tiene mucho estado (token, user, ciudad, direcciones, rutas, marcadores). Evita crear estado duplicado en componentes si ya existe en el store.

### 7. Primeros pasos recomendados

1. Clona el repo y corre `npm install` con Node 14.
2. Corre `npm run dev` y navega a `localhost:3000`.
3. Revisa `nuxt.config.js` para entender módulos, auth y rutas.
4. Lee `services/backend.js` para ver qué endpoints existen.
5. Explora `pages/postular-negocio.vue` y `pages/postular-bloozer.vue` para entender el patrón de formularios multipaso.
6. Ejecuta `npm run lint` para familiarizarte con el estilo de código.

---

## e. Defensa Técnica: client-landing de Blooz — Plataforma de Delivery de Última Milla

### ¿Qué es?

Es el frontend público y de onboarding de Blooz, una plataforma de logística de última milla y delivery para comercios y empresas en Perú. Está construido con Nuxt.js 2 sobre Vue 2 (JavaScript), desplegado como una aplicación de página única estática (`ssr: false`, `target: 'static'`), lista para servirse desde cualquier CDN o servidor estático.

### ¿Qué hace?

Funciona como capa de presentación y captación del ecosistema Blooz. Entre sus responsabilidades principales están:

- **Landing pública y multitenant:** detecta el subdominio del visitante, carga la página correspondiente desde el backend y renderiza secciones dinámicas (banner, cómo funciona, por qué elegirnos, testimonios).
- **Cotización de envíos:** calculadora de precios de delivery con integración a Google Maps para validación de direcciones y distritos.
- **Onboarding de clientes y repartidores:** formularios multipaso con validación (vee-validate) para registro de empresas (`/postular-negocio`) y repartidores/bloozers (`/postular-bloozer`), incluyendo carga de documentos y firma de términos.
- **Panel privado autenticado:** área `/app/*` donde clientes, tomadores de pedidos y administradores gestionan órdenes, rutas, sucursales, pagos y catálogo.
- **Seguimiento de órdenes:** páginas de tracking y estados de entrega en tiempo real mediante Pusher.
- **Marketing y analítica:** integración con Google Tag Manager, Facebook Pixel y SEO para captación de demanda.

### ¿Para qué sirve?

Sirve como puerta de entrada digital unificada que resuelve el problema de la logística de última milla fragmentada en el comercio local:

- Permite a comercios cotizar, crear pedidos y hacer seguimiento sin depender de WhatsApp o llamadas.
- Estandariza el onboarding de empresas y repartidores independientes en una red de entregas.
- Ofrece trazabilidad y visibilidad de pedidos y rutas a clientes, repartidores y administradores.
- Actúa como canal de adquisición (SEO, GTM, Pixel) para convertir visitantes en usuarios de la plataforma.

### Stack y decisiones técnicas relevantes (para hablar en entrevista)

| Capa | Tecnología | Decisión / Justificación |
|------|------------|--------------------------|
| Framework | Nuxt.js 2 / Vue 2 | SPA estática para despliegue rápido en CDN y bajo costo de infraestructura. |
| Estado | Vuex | Store centralizado para token, usuario, dominio, ciudad, direcciones y estado de mapa. |
| HTTP | Axios (`api` y `publicApi`) | Interceptores que resuelven la URL del backend dinámicamente por entorno (dev, test, prod). |
| Autenticación | `@nuxtjs/auth-next` | Estrategia local con token tipo `Token`, persistido en cookies. |
| Validación | `vee-validate` | Formularios multipaso reactivos con validación por campo y reglas reutilizables. |
| Mapas | Google Maps JS API | Validación de direcciones, distritos y cálculo de zonas de cobertura. |
| Tiempo real | Pusher | Notificaciones y actualización de estado de rutas y pedidos. |
| Estilos | SCSS + Buefy | Sistema de diseño consistente con Bulma y variables CSS personalizadas. |
| Pruebas | WebdriverIO + Mocha | Suite E2E para flujos críticos de registro y checkout. |

### Conceptos clave que definen el proyecto

1. **Multitenencia por subdominio:** un middleware global extrae el subdominio del host y lo usa para consultar el sitio y resolver la URL del API (`getBaseURL()` en `utils/baseUrl.js`).
2. **Arquitectura de servicios:** `services/api.js` expone instancias Axios separadas para endpoints autenticados y públicos; `services/backend.js` concentra toda la lógica de llamadas al backend.
3. **Renderizado estático:** no hay SSR, lo que simplifica el despliegue y reduce costos, aunque requiere manejar cuidadosamente la hidratación y los datos iniciales (`asyncData`).
4. **Formularios dominantes:** gran parte del valor del producto está en los flujos de registro multipaso (`postular-negocio.vue`, `postular-bloozer.vue`) con estado local y validación en tiempo real.

### Cierre para la entrevista

"Este proyecto me permitió trabajar en un frontend de comercio real con desafíos de multitenencia, autenticación JWT, formularios complejos, integración con mapas y despliegue estático. Mi enfoque sería mantener la calidad del código con ESLint/Prettier, asegurar cobertura de pruebas E2E en flujos críticos y preparar el terreno para una eventual migración desde Vue 2/Nuxt 2 a una versión moderna del framework."

---

## f. Decisiones técnicas del proyecto client-landing (Blooz) para entrevista

### 1. Decisión técnica: Multitenencia por subdominio con resolución dinámica de URLs de backend

**Qué se hizo:**
El middleware global `middleware/domain.js` lee `window.location.host`, toma el primer segmento del dominio (`parts[0]`) y lo guarda en el store Vuex como `domain`. El utilitario `utils/baseUrl.js` expone `getBaseURL()`, que resuelve la URL del backend según el host (`localhost`, `*-apidev.blooz.*` o `*-api.blooz.*`). La página principal (`pages/index.vue`) usa `store.state.domain` para consumir el endpoint `/sitepage/view/${domain}`.

**Por qué:**
Permitir que varios comercios o clientes operen bajo subdominios distintos del mismo frontend, cada uno con su propia página y backend, sin duplicar código ni desplegar instancias separadas por cliente.

**Evidencia en el código:**
- `middleware/domain.js:1-5`
- `utils/baseUrl.js:11-33`
- `pages/index.vue:33-34`

**Qué decir en la entrevista:**
"Implementé multitenencia por subdominio: el middleware detecta el subdominio, lo guarda en el store y tanto el frontend como la capa de servicios resuelven dinámicamente qué sitio y qué backend consultar según ese dominio."

**Límite honesto (muestra madurez):**
"Si el proyecto crece a miles de subdominios con configuraciones muy distintas, este enfoque de un solo dominio en el store y URLs por patrón de host podría necesitar un servicio de configuración centralizada o un dashboard de tenants."

---

### 2. Decisión técnica: Capa de servicios centralizada con Axios (instancias autenticada y pública)

**Qué se hizo:**
`services/api.js` crea dos instancias Axios: `api` (con token de autenticación) y `publicApi` (sin auth). Ambas tienen interceptores de request que asignan `config.baseURL = baseURL.getBaseURL()` en cada petición. `services/backend.js` concentra todos los endpoints del negocio (auth, órdenes, pagos, distritos, postulación de clientes/repartidores, admin, etc.).

**Por qué:**
Evitar duplicar lógica de URLs, headers y tokens en cada componente. Centralizar la comunicación con el backend y facilitar cambios de entorno (desarrollo, prueba, producción) desde un solo lugar.

**Evidencia en el código:**
- `services/api.js:1-45`
- `services/backend.js:1-870`

**Qué decir en la entrevista:**
"Creé una capa de servicios centralizada con Axios. Hay una instancia pública y otra autenticada, y un interceptor que inyecta la URL del backend según el entorno. Todo el negocio de llamadas a la API vive en `backend.js`, no disperso en los componentes."

**Límite honesto (muestra madurez):**
"A medida que crece, `backend.js` se vuelve un archivo muy grande (870 líneas). Lo siguiente sería separarlo en módulos por dominio (orders, profile, payments) o usar un cliente generado desde OpenAPI."

---

### 3. Decisión técnica: Formularios multipaso dinámicos con vee-validate y estructura declarativa

**Qué se hizo:**
`pages/postular-negocio.vue` y `pages/postular-bloozer.vue` definen un array `structure` con objetos de campo (`position`, `type`, `model`, `rules`, `label`, `options`, etc.). El template recorre el array con `v-for` y `v-show="field.position === activeField"`, renderizando el input según `field.type` (`text`, `select`, `checkbox`, `radio`, `file`, `address`, `inputtag`, `datepicker`, `autocomplete`).

**Por qué:**
Permitir que la definición y el orden de los campos de registro los maneje el dato (JSON/estructura) y no el template. Un mismo patrón de formulario sirve para múltiples flujos (cliente, repartidor) sin reescribir la vista.

**Evidencia en el código:**
- `pages/postular-negocio.vue:234-502 y 30-185`
- `pages/postular-bloozer.vue:267-591 y 27-208`

**Qué decir en la entrevista:**
"Diseñé un motor de formularios multipaso declarativo: cada campo es un objeto en un array `structure`, y el componente renderiza dinámicamente el input correspondiente según el tipo. Esto desacopla la definición del formulario de la vista."

**Límite honesto (muestra madurez):**
"La lógica de renderizado con `v-if` por tipo está repetida en ambos formularios (negocio y bloozer). Podría extraerse a un componente `FieldRenderer` único para evitar duplicación."

---

### 4. Decisión técnica: Store Vuex centralizado como única fuente de verdad

**Qué se hizo:**
`store/index.js` define el estado global (`token`, `user`, `domain`, `city`, `direcciones`, `rutas`, marcadores de mapa, paquetes, etc.) con mutations y actions para cada dominio (`SET_TOKEN`, `SET_AUTH`, `SET_CITY`, `SET_ADDRESS`, `SET_CURRENT_BUSINESS_ID`, etc.). Incluye `nuxtClientInit` para restaurar la sesión desde cookies al iniciar el cliente.

**Por qué:**
Tener una única fuente de verdad para autenticación, contexto de dominio activo, ciudad seleccionada y estado de navegación, accesible desde cualquier página o componente sin pasar props por niveles.

**Evidencia en el código:**
- `store/index.js:1-289`

**Qué decir en la entrevista:**
"Usé Vuex como almacén central para todo el estado transversal: token, usuario, dominio activo, ciudad, direcciones y estado de rutas. Así cualquier componente accede a la misma información sin prop drilling."

**Límite honesto (muestra madurez):**
"El store central tiene muchas responsabilidades y se vuelve difícil de mantener. En una versión futura separaría en módulos por dominio (auth, orders, map, profile) con `namespaced: true`."

---

### 5. Decisión técnica: SPA estática sin SSR (Nuxt generate)

**Qué se hizo:**
`nuxt.config.js` configura `ssr: false` y `target: 'static'`. Los scripts de build son `nuxt build` + `nuxt export` / `nuxt generate`. El sitio se despliega como archivos estáticos.

**Por qué:**
Reducir el costo de infraestructura (no se necesita un servidor Node corriendo), desplegar en cualquier CDN y aprovechar que el contenido es mayormente público y de captación (landing, cotización, registros).

**Evidencia en el código:**
- `nuxt.config.js:15-16`
- `package.json` scripts (`build`, `export`, `generate`)

**Qué decir en la entrevista:**
"Elegí una arquitectura SPA estática con Nuxt generate porque el landing es principalmente público y no requiere renderizado por servidor. Esto permite desplegar en un CDN con cero costo de servidor y alta disponibilidad."

**Límite honesto (muestra madurez):**
"La desventaja es que no hay renderizado por servidor nativo para SEO dinámico y no es ideal para páginas con contenido altamente personalizado por usuario sin llamadas adicionales desde el cliente."

---

### 6. Decisión técnica: Layouts especializados por contexto de usuario

**Qué se hizo:**
`layouts/` contiene `default.vue`, `layout-login.vue`, `layout-postulate.vue`, `layout-app.vue`, `layout-order-taker.vue` y `layout-app-new.vue`. Cada página declara su layout (por ejemplo, `pages/postular-negocio.vue` usa `layout: 'layout-postulate'`). El middleware `domain` se aplica globalmente en el router.

**Por qué:**
Separar visual y estructuralmente la experiencia pública (landing, login, postulación) de la experiencia privada autenticada (panel de pedidos, rutas, administración), evitando condicionales de navegación en cada página.

**Evidencia en el código:**
- `layouts/` (`default.vue`, `layout-login.vue`, `layout-postulate.vue`, `layout-app.vue`)
- `pages/postular-negocio.vue:222`
- `nuxt.config.js:160` (`router.middleware: 'domain'`)

**Qué decir en la entrevista:**
"Creé layouts específicos por contexto: uno para la landing pública, otro para login, otro para formularios de postulación y uno para el panel privado. Esto permite tener menús, cabezales y flujos de navegación distintos sin condicionales en cada página."

**Límite honesto (muestra madurez):**
"Hay varios layouts muy similares (`layout-app.vue` y `layout-app-new.vue`) que podrían consolidarse para evitar mantenimiento duplicado."

---

## 5. PREGUNTAS TÉCNICAS

### 1. ¿Cómo funciona la multitenencia por subdominio en este proyecto?

**Respuesta recomendada:**
El middleware global `middleware/domain.js` lee `window.location.host`, toma el primer segmento del dominio (`parts[0]`) y lo guarda en el store Vuex como `domain`. Ese dominio se usa para consultar la página del sitio en el backend (`/sitepage/view/${domain}`) y para resolver la URL de la API dinámicamente mediante `utils/baseUrl.js` (`getBaseURL`), que distingue entre `localhost`, entornos de desarrollo (`*-apidev.blooz.*`) y producción (`*-api.blooz.*`).

**Evidencia en el código:**
- `middleware/domain.js:1-5`
- `utils/baseUrl.js:11-33`
- `pages/index.vue:33-37`

**Límite honesto que puedes mencionar:**
"Si un cliente necesita configuraciones muy específicas por tenant que no sigan el patrón de subdominio, este enfoque requeriría un servicio de configuración centralizada o un panel de administración de tenants."

---

### 2. ¿Cómo está implementada la autenticación y cómo se maneja el token?

**Respuesta recomendada:**
Se usa el módulo `@nuxtjs/auth-next` con estrategia local. El token se almacena en cookies vía `js-cookie` y se envía en el header `Authorization` como `Token <token>`. El store central (`store/index.js`) maneja `SET_TOKEN` y `SET_AUTH`, y `nuxtClientInit` restaura la sesión al iniciar el cliente leyendo la cookie. Los redirects de login/logout están configurados en `nuxt.config.js` bajo `auth.redirect`.

**Evidencia en el código:**
- `nuxt.config.js:129-157` (configuración de auth)
- `store/index.js:62-93` (mutations de auth)
- `store/index.js:178-203` (actions de auth)
- `plugins/auth.js:1-11` (interceptor de baseURL para auth)

**Límite honesto que puedes mencionar:**
"El token vive en cookies y el estado de auth en Vuex; si se necesita escalar a múltiples clientes OAuth o SSO, habría que migrar a una estrategia distinta de auth-next."

---

### 3. ¿Cómo funcionan los formularios multipaso de registro (cliente y repartidor)?

**Respuesta recomendada:**
Ambos formularios (`postular-negocio.vue` y `postular-bloozer.vue`) usan `vee-validate` con `ValidationObserver`. Definen un array `structure` donde cada objeto representa un campo con posición, tipo, reglas, modelo, opciones y validación. El template renderiza condicionalmente según `activeField` y el tipo de campo (`text`, `select`, `checkbox`, `radio`, `file`, `address`, `inputtag`, `datepicker`, `autocomplete`), mostrando un paso a la vez.

**Evidencia en el código:**
- `pages/postular-negocio.vue:234-502` (estructura de campos)
- `pages/postular-negocio.vue:30-185` (template con `v-for` y `v-show`)
- `pages/postular-bloozer.vue:267-591` (estructura de campos repartidor)

**Límite honesto que puedes mencionar:**
"La lógica de renderizado por tipo de campo está duplicada entre ambos formularios. Se podría extraer a un componente `FieldRenderer` único para evitar repetición."

---

### 4. ¿Cómo está organizada la capa de servicios y comunicación con el backend?

**Respuesta recomendada:**
`services/api.js` crea dos instancias Axios: `api` (autenticada, con token) y `publicApi` (sin auth). Ambas tienen interceptores de request que asignan `config.baseURL` dinámicamente desde `baseURL.getBaseURL()`. `services/backend.js` concentra todos los endpoints del negocio (auth, órdenes, pagos, distritos, postulación, admin, etc.) y expone funciones que usan `api.request` o `publicApi` según requieran autenticación.

**Evidencia en el código:**
- `services/api.js:1-45`
- `services/backend.js:1-870`

**Límite honesto que puedes mencionar:**
"`backend.js` es un archivo muy grande (870 líneas) con responsabilidades mezcladas. Idealmente se separaría en módulos por dominio (orders, profile, payments, postulants) para facilitar mantenimiento."

---

### 5. ¿Por qué eligieron una arquitectura SPA estática en lugar de SSR con Nuxt?

**Respuesta recomendada:**
`nuxt.config.js` está configurado con `ssr: false` y `target: 'static'`. Esto genera un sitio estático con `nuxt generate` / `nuxt export`, desplegable en cualquier CDN o servidor estático sin necesidad de un servidor Node corriendo. Es adecuado porque el landing es principalmente público y de captación, y reduce costos de infraestructura.

**Evidencia en el código:**
- `nuxt.config.js:15-16`
- `package.json` (scripts `build`, `export`, `generate`)

**Límite honesto que puedes mencionar:**
"La desventaja es la falta de renderizado por servidor para SEO dinámico y contenido personalizado por usuario, que requiere llamadas adicionales desde el cliente tras la hidratación."

---

### 6. ¿Cómo se gestiona el estado global de la aplicación?

**Respuesta recomendada:**
Mediante Vuex en `store/index.js`. Almacena token, usuario, dominio activo, ciudad, direcciones, distritos disponibles, rutas, pedidos, marcadores de mapa y estado de UI (menús, pasos de formulario). Cada dominio del estado tiene sus mutations (`SET_*`) y actions correspondientes, y se inicializa desde cookies en `nuxtClientInit`.

**Evidencia en el código:**
- `store/index.js:1-289`

**Límite honesto que puedes mencionar:**
"El store central es monolítico y acumula muchas responsabilidades. A futuro se modularía con `namespaced: true` separando auth, orders, map y profile en módulos independientes."

---

### 7. ¿Cómo se integran los mapas de Google y qué utilidades las acompañan?

**Respuesta recomendada:**
La API de Google Maps se carga mediante un script externo en `nuxt.config.js` (`head.script`) con clave embebida. En `utils/` existen helpers para el mapa: `districtCoordinates.js`, `mapAdminCenters.js`, `mapStyles/`, `markers/`, `setMapControls.js`, `svgMarkersMap.js`, `InfoWindowTemplate.js` y `featuresGoogleMap.js`, que apoyan la visualización de distritos, rutas y marcadores.

**Evidencia en el código:**
- `nuxt.config.js:48-52` (script Google Maps)
- `utils/` (archivos relacionados con mapas)

**Límite honesto que puedes mencionar:**
"La clave de Google Maps está hardcodeada en `nuxt.config.js`. Debería moverse a variables de entorno para no exponer credenciales en el repositorio."

---

### 8. ¿Cómo se diferencian las áreas públicas de las privadas y qué layouts se usan?

**Respuesta recomendada:**
Las rutas públicas (landing, login, cotizar, postular) usan layouts como `default.vue`, `layout-login.vue` y `layout-postulate.vue`. El área privada autenticada (`/app/*`) usa `layout-app.vue`, `layout-app-new.vue`, `layout-order-taker.vue`, etc. Cada página declara su layout y el middleware `domain.js` se aplica globalmente al router para establecer el tenant.

**Evidencia en el código:**
- `layouts/` (`default.vue`, `layout-login.vue`, `layout-postulate.vue`, `layout-app.vue`)
- `pages/app/` (`historial.vue`, `mis-pedidos.vue`, `mis-rutas.vue`, etc.)
- `nuxt.config.js:159-161` (`router.middleware: 'domain'`)

**Límite honesto que puedes mencionar:**
"Hay layouts muy similares (`layout-app.vue` y `layout-app-new.vue`) que podrían consolidarse para evitar mantenimiento duplicado."

---

### 9. ¿Qué estrategia de pruebas tiene el proyecto?

**Respuesta recomendada:**
Cuenta con pruebas E2E usando WebdriverIO 6 con Mocha, configurado en `wdio.conf.js`. La carpeta `test/` contiene las pruebas de extremo a extremo. Para ejecutarlas se usa `npm run test:e2e`.

**Evidencia en el código:**
- `wdio.conf.js`
- `package.json:14` (`"test:e2e": "wdio wdio.conf.js"`)
- `test/` (directorio de pruebas)

**Límite honesto que puedes mencionar:**
"No se ven pruebas unitarias ni de integración en el código revisado; solo E2E. Se recomendaría agregar pruebas unitarias de servicios y componentes críticos."

---

### 10. ¿Cuáles son las principales limitaciones técnicas o deuda técnica del proyecto?

**Respuesta recomendada:**
El proyecto depende de versiones antiguas: Node 14, Nuxt 2.14.12, Vue 2.6.12 y `node-sass`. Además, tiene credenciales hardcodeadas (clave Google Maps, IDs de GTM y Facebook Pixel) en `nuxt.config.js`, un store monolítico, y servicios centralizados en un archivo grande. Finalmente, no usa TypeScript.

**Evidencia en el código:**
- `package.json:18-43` (dependencias)
- `nuxt.config.js:50` (clave Google Maps embebida)
- `nuxt.config.js:102-111` (IDs GTM/Facebook)

**Límite honesto que puedes mencionar:**
"Una migración a Nuxt 3/Vue 3 o un framework moderno implicaría reescribir gran parte de la composición de componentes y la configuración de build."

---

# COMMITS

## Resumen de contribución

- **Total de commits:** 145
- **Commits directos (no-merge):** solo 5
- **Merge commits:** 140 (aprueba/integra PRs de otros)

## Tus 5 commits directos (no-merge)

| Commit | Mensaje | Qué indica |
|--------|---------|------------|
| `c54ed3bc` | Revert "Issue 839 clean local enviroment" | Revertiste un cambio de limpieza de entorno local |
| `34bafed5` | Revert "Dev" | Revertiste cambios de la rama `dev` |
| `55dcc354` | Rename ourClients.vue to OurClients.vue | Renombraste componente (consistencia de mayúsculas) |
| `5828edac` | Rename header.vue to Header.vue | Renombraste componente |
| `b8eed047` | Rename footer.vue to Footer.vue | Renombraste componente |

## Tu rol principal en este repo

Tu participación se concentra en **mergear pull requests** (aprobar e integrar el trabajo de otros desarrolladores). A través de tus merges se puede ver que trabajaste en temas como:

- **Rutas y express:** `issue-856-handle-express-route`, `issue-855-handle-delivery-route`, `fix-pickup-district`
- **Panel de rutas/día:** `issue-869-detail-page-route-day`, `issue-860-finish-forced`
- **Panel de órdenes:** `issue-798-edit-routes`
- **Dialogo de confirmación:** `hotfix-dev-866-dialog-confirm`, `hotfix-testing-866-dialog-confirm`
- **Datos de bloozer:** `fix-bloozer-data-for-express-`

## Observación para una entrevista

Si te preguntan sobre tu contribución directa al código, tienes poco "huella" individual en este repositorio (5 commits no-merge, todos menores: renames y reverts). Tu rol visible fue más de **integración/revisión** (mergear PRs) que de desarrollo de features propias en esta rama específica.

Si querés fortalecer tu narrativa, podés enfocarte en:

1. Los temas de PRs que mergeaste (rutas express, panel de órdenes, pickup/distrito).
2. Tu experiencia revisando y aprobando código de terceros.
3. Que el grueso del desarrollo de features (componentes de mapa, formularios, warehouse, rates, tracking) lo hiciste bajo otros autores o en ramas que luego se mergearon.

---

## Liderazgo Técnico: Revisión y Aprobación de Código (Merge de PRs)

### Qué significa hacer merge de un pull request

Hacer merge no es solo aceptar cambios y presionar un botón. Es actuar como gatekeeper de calidad: decidir qué código entra a la rama principal y, por ende, qué llega a producción. En este proyecto, el 96% de mis commits (140 de 145) fueron merges de pull requests, lo que indica que mi rol no fue solo escribir código, sino validar, integrar y responsabilizarme del código de otros desarrolladores.

### Qué implica revisar código de terceros

Cuando revisas un PR de un compañero, evalúas múltiples capas:

1. **Funcionalidad:** ¿Resuelve el problema del issue? ¿Cubre los casos de borde?
2. **Arquitectura:** ¿Respeta la estructura del proyecto (pages, components, store, services)? ¿No crea lógica dispersa o duplicada?
3. **Calidad de código:** ¿Hay `console.log`, código comentado, variables sin usar? ¿Sigue el estilo de ESLint/Prettier?
4. **Seguridad:** ¿No expone claves, tokens ni datos sensibles? ¿Valida entradas de usuario?
5. **Rendimiento:** ¿No introduce bucles innecesarios, llamadas redundantes a la API o renderizados costosos?
6. **Pruebas:** ¿Los flujos críticos están cubiertos por las pruebas E2E (WebdriverIO)?

### Qué decir en la entrevista

"En este proyecto mi rol trascendió el desarrollo individual. Fui responsable de revisar y aprobar pull requests de otros desarrolladores antes de mergear a `dev`. Eso significaba actuar como filtro de calidad: validar que el código respetara la arquitectura de Nuxt/Vue, que los servicios de backend estuvieran bien aislados, que los formularios tuvieran validación con `vee-validate` y que no hubiera datos sensibles expuestos. Aprobar un PR significa asumir que ese código es seguro, mantenible y listo para producción."

### Límite honesto (madurez)

"Hacer merge de muchos PRs demuestra confianza del equipo en mi criterio, pero no reemplaza la necesidad de escribir código propio. Mi desafío personal es equilibrar la revisión de código de otros con el desarrollo de features propias, para no convertirme solo en un integrador y seguir creciendo como desarrollador técnico."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol

En el proyecto Blooz (client-landing) fungí como Desarrollador Frontend, responsable de la construcción y mantenimiento del sitio público y landing de onboarding de la plataforma de entrega.

Entre mis responsabilidades destacan:

- Desarrollo de vistas públicas y de onboarding con Nuxt.js 2 (SSR deshabilitado, modo estático).
- Implementación del flujo de autenticación con @nuxtjs/auth-next (login, recuperación de cuenta, estrategias locales).
- Integración de Google Maps y servicios de mapas para cotización y seguimiento de pedidos.
- Creación de formularios validados con vee-validate y componentes UI con Buefy y nuxt-buefy.
- Consumo de APIs REST mediante Axios y manejo de estado global con Vuex (módulos: createOrder, dayRoutes, MapWithInput, routeFlows).
- Integración de analítica y marketing: Google Tag Manager, Facebook Pixel.
- Escritura y mantenimiento de pruebas end-to-end con WebdriverIO.
- Estilado con SCSS (resources loader, mixins globales) y Animate.css mediante @neneos/nuxt-animate.css.

## Aprendizajes

Durante este proyecto consolidé y adquirí los siguientes conocimientos:

- Nuxt.js 2 y generación estática: configuración de rutas, middlewares globales (domain), plugins, módulos y build para despliegue estático (target: static, ssr: false).
- Autenticación en frontend: manejo de tokens, redirecciones condicionales por rol (cliente, repartidor, negocio, admin) y protección de rutas.
- Integración de mapas: uso de Google Maps JavaScript API y Places para geolocalización y cálculo de rutas.
- Gestión de estado con Vuex: organización de módulos de store para flujos complejos como creación de órdenes y seguimiento de rutas en tiempo real.
- Formularios y validación: implementación de validaciones reactivas con vee-validate y UX de formularios con Buefy.
- Analítica y marketing: despliegue de píxeles de conversión (Facebook Pixel) y contenedores de GTM para tracking de eventos.
- Pruebas E2E: escritura de escenarios automatizados con WebdriverIO para validar flujos críticos del usuario.
- Optimización de build: transpilación de librerías (vee-validate), extracción de CSS y configuración de ESLint/Prettier para mantener calidad de código.

---

# rol seccion complementaria

## Mi rol en el proyecto

Mi participación en client-landing de Blooz tuvo dos vertientes:

1. **Desarrollo frontend:** Contribuí en la construcción de la interfaz pública y de clientes de la plataforma de delivery. Trabajé con Nuxt.js 2, Vue 2 y JavaScript, implementando componentes de landing (Banner, HowItWorks, WhyChooseUs, OurClients), formularios multipaso de registro (cliente y repartidor) con vee-validate, integración con Google Maps, y conexión a la API backend mediante Axios.

2. **Liderazgo técnico y revisión de código:** Del total de 145 commits asociados a mi usuario, 140 fueron merges de pull requests y solo 5 commits directos (renombres de componentes y reverts). Esto indica que mi rol principal no fue escribir código de forma individual, sino revisar, validar y aprobar el código de terceros antes de que entrara a la rama principal. Actué como gatekeeper de calidad: evalué arquitectura, funcionalidad, seguridad, estilos (ESLint/Prettier) y cobertura de pruebas E2E con WebdriverIO.

## Aprendizajes clave

### Técnicos

- **Multitenencia por subdominio:** Implementar un middleware que resuelva el tenant desde el host y direccione dinámicamente la URL del backend.
- **SPA estática con Nuxt generate:** Desplegar aplicaciones sin servidor Node, usando CDN, con implicaciones en SEO e hidratación de datos.
- **Capa de servicios centralizada:** Separar la lógica de API en services/api.js e services/backend.js para evitar dispersar llamadas HTTP por los componentes.
- **Formularios declarativos multipaso:** Construir motores de formularios donde la estructura de campos vive en datos y no en templates hardcodeados.
- **Estado global con Vuex:** Manejar autenticación, dominio activo, ciudad, direcciones y estado de UI en un store centralizado.

### De liderazgo y revisión de código

- **Code review como control de calidad:** Evaluar PRs no solo por si "funciona", sino por si respeta la arquitectura, si hay código muerto, variables sin usar o datos sensibles expuestos.
- **Responsabilidad sobre código ajeno:** Aprobar un merge significa asumir que ese código es mantenible y seguro para producción.
- **Equilibrio entre revisar y escribir:** Reconocer que ser el integrador de PRs es valioso, pero no sustituye la necesidad de seguir desarrollando features propias para crecer técnicamente.

## Límite honesto

Aunque mergear muchos PRs demuestra confianza del equipo en mi criterio, mi huella directa de código escrito en este repositorio es pequeña (5 commits no-merge). En futuros roles busco equilibrar la revisión de código de otros con el desarrollo activo de funcionalidades propias, para no quedar estancado solo como integrador.