# Blooz-webapp — Análisis del proyecto
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## ¿Qué es, qué hace y para qué sirve?

**Blooz-webapp** es el frontend (cliente web) de Blooz, una plataforma de delivery de última milla (*last-mile delivery*) enfocada en empresas (B2B). Está construido con **Nuxt.js 2 + Vue 2** y consume una API REST propia (backend alojado en `apidev.blooz.pe`).

Sirve como canal web para tres perfiles de usuario:

| Perfil | Qué puede hacer |
|--------|-----------------|
| **Cliente / Empresa** | Registrarse, solicitar envíos/pedidos, calcular precios, seguir el estado de sus pedidos, gestionar sucursales, pagar planes SaaS. |
| **Bloozer / Repartidor** | Registrarse como repartidor, ver y gestionar sus rutas de entrega, cambiar el estado de los paquetes, recibir alertas en tiempo real. |
| **Administrador** | Panel de control para gestionar empresas, repartidores, distritos, matrices de tarifas, planes, historiales de órdenes y rutas. |

### Funcionalidades clave

- **Cotizador de envíos** (`cotiza-aqui.vue`, `ShippingCalculator`)
- **Registro multietapa** con validación (`vee-validate`) para negocios y repartidores, con integración a Google Places / Maps para direcciones
- **Autenticación JWT** con `@nuxtjs/auth-next`
- **Seguimiento/tracking de pedidos en tiempo real** (Pusher)
- **Mapa interactivo** (Leaflet / Google Maps) para rutas y destinos
- **Panel de administración** con dashboards, órdenes, rutas del día, matriz de tarifas
- **Exportación de reportes a Excel**

## ¿Qué problema resuelve este proyecto?

### Última milla ineficiente y costosa para empresas en Perú

Sí, es un problema real y significativo en el mercado.

**El problema**

Las empresas (comercios, restaurantes, tiendas, farmacias, etc.) que necesitan enviar productos a sus clientes enfrentan:

1. **Falta de control operacional:** No tienen visibilidad de dónde está el repartidor ni en qué estado va cada entrega.
2. **Altos costos logísticos:** Mantener flota propia de repartidores es caro y difícil de escalar.
3. **Experiencia de cliente pobre:** El cliente final no puede rastrear su pedido, genera incertidumbre y llamadas de seguimiento.
4. **Gestión manual de rutas:** Los repartidores optimizan rutas a mano, lo que genera ineficiencia, tiempos muertos y entregas tardías.
5. **Dificultad para escalar:** Conforme crece el volumen de pedidos, el proceso manual colapsa.

### ¿Es real en el mercado?

Sí. El mercado de delivery y logística de última milla en Latinoamérica (y especialmente Perú) está en expansión acelerada post-pandemia. Plataformas como Rappi, Glovo, Uber Eats y Didi Food resuelven el delivery B2C, pero hay un vacío claro en el segmento **B2B y entrega programada para negocios**: empresas que necesitan envíos propios, con marca blanca, control de flota y rutas optimizadas.

Blooz se posiciona en ese nicho: une a empresas que envían con repartidores independientes (*bloozers*) mediante una plataforma tecnológica que da trazabilidad, automatización y control. Es comparable a un **"Rappi corporativo"** o un sistema de gestión de flota de entregas.

## Estructura, arquitectura y entorno de ejecución

### Estructura de directorios

```text
Blooz-webapp/
├── pages/              # Rutas de Nuxt (file-based routing)
│   ├── index.vue       # Landing pública
│   ├── hacer-pedidos.vue
│   ├── cotiza-aqui.vue # Cotizador de envíos
│   ├── login.vue / login-bloozer.vue
│   ├── postular-negocio.vue   # Registro empresa (multietapa)
│   ├── postular-bloozer.vue   # Registro repartidor (multietapa)
│   ├── tracking/_id.vue        # Seguimiento de pedido
│   ├── app/            # Zona autenticada (cliente, repartidor)
│   │   ├── mis-pedidos.vue
│   │   ├── mis-rutas.vue
│   │   ├── historial.vue
│   │   ├── mi-cuenta.vue
│   │   └── admin/      # Panel administrador (19 vistas)
│   └── landing/        # Landing pages públicas
├── components/         # Componentes Vue
│   ├── public/         # Componentes de landing (Banner, Footer, ShippingCalculator, etc.)
│   ├── app/            # Componentes de zona privada (NavBar, RouteTracking, ModalRating, etc.)
│   ├── maps/           # Mapas (Leaflet/Google Maps)
│   ├── inputs/         # Inputs reutilizables con validación
│   ├── modals/, tables/
├── layouts/            # Layouts: default, layout-app, layout-login, layout-postulate, layout-web
├── store/              # Vuex store (auth, direcciones, rutas, estados UI)
├── services/           # Capa de API (api.js + backend.js con ~80 endpoints)
├── plugins/            # Plugins Nuxt (leaflet, pusher, validate, global, etc.)
├── middleware/         # authenticated.js (protege rutas privadas)
├── utils/              # Utilidades (baseUrl, distritos, coordenadas, datos demo, etc.)
├── assets/             # SCSS, imágenes, fuentes
├── static/             # Archivos estáticos (favicon, imágenes)
├── test/e2e/           # Tests E2E con WebdriverIO
├── nuxt.config.js      # Configuración principal de Nuxt
└── package.json        # Dependencias y scripts
```

### Arquitectura

- **Framework:** Nuxt.js 2 (`mode: "spa"`, `target: "static"`) — aplicación de página única desplegable como sitio estático.
- **Frontend:** Vue 2 + Vuex para manejo de estado global.
- **UI Framework:** Buefy (componentes sobre Bulma CSS) + animate.css.
- **Comunicación con backend:** Axios (instancias `api` y `publicApi`), conectado a `https://apidev.blooz.pe/api/`.
- **Autenticación:** `@nuxtjs/auth-next` con estrategia local, token tipo `Token <jwt>`, guardado en cookies.
- **Mapas:** Google Maps JavaScript API + Leaflet (`vue2-leaflet`), con autocompletado de direcciones (`vue-geo-suggest`, `vue-place-autocomplete`).
- **Validación de formularios:** `vee-validate` con validadores personalizados.
- **Tiempo real:** `vue-pusher` (Pusher) para notificaciones/alertas de estado de órdenes.
- **Gráficos:** ApexCharts (`vue-apexcharts`).
- **Otros:** SweetAlert2 (notificaciones), moment (fechas), lodash, js-cookie, Facebook Pixel, Google Tag Manager.

### Entorno de ejecución

| Aspecto | Detalle |
|---------|---------|
| **Runtime** | Node.js |
| **Gestor de paquetes** | npm / yarn |
| **Puerto desarrollo** | `localhost:3000` (`npm run dev`) |
| **Build producción** | `npm run build` + `npm run export` (genera sitio estático) |
| **Lint** | `npm run lint` (ESLint) |
| **Tests E2E** | `npm run test:e2e` (WebdriverIO + Mocha) |
| **Backend objetivo** | API en `apidev.blooz.pe` (ambiente de pruebas); configurable para localhost o móvil |
| **Despliegue** | Estático (puede subirse a S3/Bucket, Netlify, Vercel, etc.) |

El proyecto está orientado al mercado peruano (distritos de Lima y Arequipa, moneda local, RUC/DNI como identificador tributario).

## Guía de incorporación para nuevos integrantes — Blooz-webapp

### 1. Stack tecnológico

- **Framework:** Nuxt.js 2 (modo spa, target static) + Vue 2
- **Estado global:** Vuex (`store/index.js`)
- **UI:** Buefy (sobre Bulma CSS) + animate.css
- **HTTP:** Axios (instancias `api` y `publicApi` en `services/api.js`)
- **Auth:** `@nuxtjs/auth-next` (estrategia local, token tipo `Token <jwt>`, guardado en cookies)
- **Validación:** `vee-validate` (formularios multietapa)
- **Mapas:** Google Maps JS API + Leaflet (`vue2-leaflet`), autocompletado con `vue-geo-suggest` / `vue-place-autocomplete`
- **Tiempo real:** Pusher (`vue-pusher`) para alertas de estado de órdenes
- **Tests E2E:** WebdriverIO + Mocha

### 2. Cómo ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (hot reload en localhost:3000)
npm run dev

# Build para producción
npm run build

# Exportar sitio estático
npm run export

# Lint
npm run lint

# Tests E2E
npm run test:e2e
```

### 3. Estructura principal y responsabilidades

| Carpeta | Qué contiene |
|---------|-------------|
| `pages/` | Rutas (file-based routing). `index.vue` = landing; `app/` = zona autenticada (cliente, repartidor, admin); `landing/` = páginas públicas; `postular-negocio.vue` / `postular-bloozer.vue` = registros multietapa |
| `components/` | Componentes Vue. `public/` (landing), `app/` (zona privada), `maps/` (mapas), `inputs/` (inputs con validación), `modals/`, `tables/` |
| `layouts/` | Layouts: `default`, `layout-app`, `layout-login`, `layout-postulate`, `layout-web` |
| `store/` | Vuex store central (`index.js`) con auth, direcciones, rutas, estados UI |
| `services/` | Capa de API: `api.js` (instancias axios) y `backend.js` (~80 endpoints) |
| `plugins/` | Plugins de Nuxt: `leaflet.js`, `pusher.js`, `validate.js`, `global.js`, etc. |
| `middleware/` | `authenticated.js` — protege rutas privadas (redirige a `/login` si no hay token) |
| `utils/` | Utilidades: `baseUrl.js` (endpoints por ambiente), distritos, coordenadas, datos demo |
| `assets/` | SCSS, imágenes, fuentes |
| `test/e2e/` | Tests E2E con WebdriverIO |

### 4. Ambientes y URLs (`utils/baseUrl.js`)

El archivo `baseUrl.js` define `api` y `nuxt` por ambiente. Actualmente apunta a **PRUEBAS**:

- `api`: `"https://apidev.blooz.pe/api/"`
- `nuxt`: `"https://apidev.blooz.pe/"`

Está comentado para producción, Luma dev, local y móvil. Al cambiar de entorno, editar aquí y asegurar que el backend esté disponible.

### 5. Autenticación y rutas protegidas

- `@nuxtjs/auth-next` configurado en `nuxt.config.js` con estrategia local.
- Endpoints: login `/api/auth/request-token`, perfil `/api/profile/profile/`.
- Middleware `authenticated.js` redirige a `/login` si `store.state.token` no existe.
- Los layouts de zona privada (`layout-app.vue`) asumen usuario autenticado.

### 6. Registro multietapa (importante)

Las páginas `postular-negocio.vue` y `postular-bloozer.vue` usan un arreglo `structure` que define campos paso a paso con `vee-validate` (`ValidationObserver`). Cada campo tiene `type`, `rules`, `model`, `label`, `placeholder`, `options`, etc. La navegación entre pasos se controla con `activeField` y `<transition-group>`.

### 7. Convenciones clave

- **SCSS:** Variables globales en `assets/scss/` (colores, fuentes). Los componentes usan `scoped` con `/deep/` para sobrescribir estilos de Buefy.
- **Rutas:** Nuxt genera rutas automáticamente desde `pages/`. Para parámetros dinámicos usar archivos tipo `_id.vue` (ej. `tracking/_id.vue`).
- **API:** Todas las peticiones van por `services/backend.js`, que importa `api` / `publicApi` de `services/api.js`. Nunca hacer axios directo en páginas.
- **Mapas:** La API key de Google Maps está embebida en `nuxt.config.js` (`head.script`). Leaflet se carga via plugin `leaflet.js` con `ssr: false`.

### 8. Cosas a tener en cuenta al empezar

1. El proyecto usa **Nuxt 2 (no Nuxt 3)** y **Vue 2 (Options API)**, no Composition API.
2. `mode: "spa"` + `target: "static"`: se renderiza como SPA desplegable estáticamente.
3. Google Places/Maps requiere la API key en `nuxt.config.js`; si no funciona, verificar cuota y restricciones de la key.
4. Los formularios de registro dependen de `utils/registerDistricts.js` (Lima y Arequipa) y `utils/baseUrl.js` para obtener ciudades/distritos.
5. Pusher se usa para notificaciones en tiempo real de estado de pedidos/rutas.
6. Los tests E2E están en `test/e2e/` y se ejecutan con `wdio wdio.conf.js`.

### 9. Flujo típico de una feature

1. Crear o editar página en `pages/` (o componente en `components/`).
2. Agregar llamadas a API en `services/backend.js` si es un endpoint nuevo.
3. Usar `store/` para estado global que persista entre páginas.
4. Proteger con middleware `authenticated` si requiere sesión.
5. Ejecutar `npm run lint` antes de commitear.
6. Si afecta flujos críticos, agregar/actualizar test E2E en `test/e2e/`.

## Blooz-webapp — Pitch para entrevista técnica

### ¿Qué es?

**Blooz-webapp** es el frontend de Blooz, una plataforma de delivery de última milla (*last-mile delivery*) orientada al mercado B2B. Está construido con **Nuxt.js 2 y Vue 2**, consumiendo una API REST propia. Funciona como una aplicación de página única (*SPA*) desplegable de forma estática (*target: static*).

### ¿Qué hace?

Conecta a tres actores clave mediante una sola plataforma web:

- **Empresas / clientes:** se registran, cotizan envíos, crean pedidos de entrega, gestionan sucursales, rastrean sus paquetes en tiempo real y contratan planes SaaS.
- **Repartidores (Bloozers):** se registran con sus datos y vehículo, reciben y gestionan rutas de entrega, cambian el estado de los paquetes y reciben notificaciones push en tiempo real.
- **Administradores:** cuentan con un panel privado para operar el negocio: gestionan empresas, repartidores, distritos, matrices de tarifas, historiales de órdenes y rutas del día.

Incluye cotizador de precios, mapas interactivos (Google Maps y Leaflet), validación multietapa de formularios (`vee-validate`), autenticación JWT (`@nuxtjs/auth-next`) y exportación de reportes a Excel.

### ¿Para qué sirve?

Sirve para que las empresas puedan externalizar y profesionalizar su logística de última milla sin tener que operar una flota propia, dando trazabilidad total al cliente final y control operacional al negocio.

### Valor técnico y arquitectónico

- **Arquitectura cliente-servidor desacoplada:** el frontend solo se encarga de la capa de presentación y consume servicios centralizados en `services/backend.js` mediante Axios.
- **Estado global predecible:** Vuex maneja sesión, direcciones, rutas y estados de UI de forma centralizada.
- **Rutas protegidas:** middleware de autenticación que redirige al login si no hay token válido.
- **Registros complejos:** formularios multietapa con validación dinámica y pasos condicionales (ej. campos de vehículo que aparecen/desaparecen según el tipo).
- **Mapas y geolocalización:** integración con Google Places para autocompletado de direcciones y Leaflet para visualización de rutas y destinos.
- **Tiempo real:** Pusher para notificaciones de estado de órdenes sin recargar la página.
- **Despliegue estático:** `nuxt generate` permite publicar en cualquier hosting estático (S3, Netlify, Vercel, etc.).

### Problema real que resuelve

En el mercado de Latinoamérica (especialmente Perú) existen muchas soluciones de delivery B2C (Rappi, Uber Eats, Glovo), pero hay un vacío claro en el segmento B2B y entregas programadas para negocios: comercios que necesitan enviar sus propios productos con su marca, control de flota, rutas optimizadas y visibilidad para el cliente final. Blooz cubre ese nicho actuando como un **"sistema de gestión de entregas corporativo"**.

### Cierre para la entrevista

En resumen, es una solución completa de logística de última milla para empresas: frontend moderno, arquitectura escalable, cobertura de los tres roles del marketplace y enfoque en un problema de mercado tangible: la ineficiencia operacional en los envíos empresariales.

## Decisiones técnicas del proyecto Blooz-webapp — Para entrevista

### 1. Capa de servicios centralizada (`services/api.js` + `services/backend.js`)

**Qué se hizo:**
Creé dos instancias de Axios (`api` con credenciales y token de autorización, y `publicApi` sin credenciales para endpoints abiertos) y un archivo `backend.js` con aproximadamente 80 funciones que encapsulan todos los llamados a la API REST (login, registro, pedidos, rutas, distritos, tarifas, pagos, etc.).

**Por qué:**
Evitar hacer peticiones HTTP directas desde los componentes o páginas. Tener un único punto de mantenimiento para los endpoints y centralizar la lógica de autenticación (inyección del header `Authorization: Token <jwt>`). Así, si cambia una URL o se añade un encabezado, se modifica en un solo lugar.

**Evidencia en el código:**
- `services/api.js:1-29` define las instancias `api` y `publicApi`.
- `services/backend.js:1-790` contiene todas las funciones de negocio que consumen esas instancias.

**Qué decir en la entrevista:**
"Centralicé toda la comunicación con el backend en una capa de servicios. Los componentes nunca llaman a Axios directamente; usan `backend.js`, lo que facilita mantener los endpoints, manejar el token de forma consistente y hacer pruebas o cambios de URL sin tocar la UI."

**Límite honesto:**
`backend.js` es un archivo monolítico de casi 800 líneas. Si el proyecto crece, lo separaría por dominio (por ejemplo, `order.service.js`, `profile.service.js`, `district.service.js`) para mejorar la mantenibilidad y el tree-shaking.

---

### 2. Middleware de autenticación para proteger rutas (`middleware/authenticated.js`)

**Qué se hizo:**
Implementé un middleware de Nuxt que verifica si existe `store.state.token` y, de no ser así, redirige automáticamente al usuario a `/login`.

**Por qué:**
Proteger todas las rutas privadas (zona de cliente, repartidor y administrador) sin repetir la lógica de verificación de sesión en cada página o componente.

**Evidencia en el código:**
- `middleware/authenticated.js:1-7` contiene la redirección condicional.
- `nuxt.config.js:130-157` configura las rutas de redirección de auth (login, logout, home, platform, platformbloozer, platformAdmin).

**Qué decir en la entrevista:**
"Usé el middleware de Nuxt para centralizar la protección de rutas. Cualquier página que requiera sesión simplemente declara el middleware, y si el usuario no está autenticado, se le redirige al login automáticamente sin necesidad de validar manualmente en cada `created` o `mounted`."

**Límite honesto:**
El middleware solo valida la existencia del token, no su expiración ni permisos granulares por rol (cliente vs. repartidor vs. admin). Esa validación de rol se resuelve en el backend y se complementa con condicionales en el frontend (`$auth.user.profile_type`), pero el middleware no impide que un usuario autenticado acceda a una ruta de otro rol si conoce la URL.

---

### 3. Formularios multietapa con estructura dinámica (`postular-negocio.vue`, `postular-bloozer.vue`)

**Qué se hizo:**
Diseñé formularios de registro largos (empresa y repartidor) basados en un arreglo `structure` donde cada campo define su posición, tipo (text, email, select, address, file, etc.), reglas de validación (`vee-validate`), modelo y opciones. La navegación entre pasos se controla con `activeField` y `<transition-group>`, mostrando un campo a la vez.

**Por qué:**
Evitar abrumar al usuario con un formulario gigante, validar paso a paso antes de avanzar, y facilitar la modificación de campos (agregar, quitar o reordenar preguntas) cambiando la estructura de datos sin reescribir la lógica de navegación.

**Evidencia en el código:**
- `pages/postular-negocio.vue:281-552` define el arreglo `structure` con 12 pasos.
- `pages/postular-negocio.vue:585-622` manejan `next()`, `prev()` y `activeField`.
- `pages/postular-bloozer.vue:316-640` implementa la misma lógica para repartidor con pasos condicionales (ej. campos de vehículo según tipo de vehículo).

**Qué decir en la entrevista:**
"Creé un sistema de formularios multietapa controlado por una estructura declarativa. Cada página solo declara qué campos pedir y en qué orden; la lógica de avance, retroceso y validación es genérica. Además, hay pasos condicionales: si el repartidor elige moto, se saltan campos de auto y placa."

**Límite honesto:**
La lógica está acoplada al template de cada página. Si necesito otro formulario multietapa en el futuro, debería extraer la estructura y la navegación a un componente reutilizable (por ejemplo, `FormStepper`) para evitar duplicar código.

---

### 4. Estado global centralizado con Vuex y persistencia en cookies (`store/index.js`)

**Qué se hizo:**
Configure un store Vuex con el token del usuario, datos del perfil (`profile_type`, `email`, etc.), direcciones de entrega, IDs de ruta y negocio seleccionados, y flags de UI (menú visible, paso de tabla de ruta, etc.). La acción `nuxtClientInit` lee el token desde cookies (`js-cookie`) al iniciar el cliente para restaurar la sesión sin pedir login nuevamente.

**Por qué:**
Tener una única fuente de verdad para la sesión y estados transitorios que persistan entre navegaciones y recargas de página, evitando pasar props por muchos niveles de componentes.

**Evidencia en el código:**
- `store/index.js:5-40` define el estado inicial (`token`, `user`, `address`, `delivery_address`, `id_selected_route`, etc.).
- `store/index.js:144-152` implementa `nuxtClientInit` para hidratar el store desde cookies.
- `store/index.js:130-218` contiene las acciones que commitan mutaciones.

**Qué decir en la entrevista:**
"Usé Vuex como almacén central de sesión y estado de UI. Al recargar la página, `nuxtClientInit` recupera el token de las cookies para que el usuario no pierda su sesión, y cualquier componente puede acceder al usuario autenticado o al pedido seleccionado sin prop drilling."

**Límite honesto:**
El store es un archivo único y monolítico. A medida que crece la aplicación, se volvería difícil de mantener; lo modularizaría con `namespaced: true` por dominio (`auth`, `order`, `profile`) o migraría a Pinia si se actualizara a Vue 3.

---

### 5. Modo SPA con target estático (`nuxt.config.js`)

**Qué se hizo:**
Configure Nuxt con `mode: "spa"` y `target: "static"`, además de `generate.fallback: true`. Esto genera un sitio estático desplegable en cualquier hosting (S3, Netlify, etc.) que se comporta como una aplicación de página única en el navegador.

**Por qué:**
Simplificar el despliegue: no necesito un servidor Node en producción; solo subo los archivos estáticos generados. Al mismo tiempo, mantengo el comportamiento de SPA (navegación sin recarga completa) para una mejor experiencia de usuario.

**Evidencia en el código:**
- `nuxt.config.js:15-20` establece `mode: "spa"` y `target: "static"`.
- `nuxt.config.js:159-161` configura `generate: { fallback: true }`.
- `package.json:6-14` tiene los scripts `build`, `export`, `generate` y `serve`.

**Qué decir en la entrevista:**
"Elegí modo SPA con target static para poder desplegar el frontend como archivos estáticos en un CDN o bucket de almacenamiento, sin mantener un servidor dedicado. El usuario obtiene navegación rápida tipo SPA, y el equipo de operaciones despliega con un simple `npm run generate`."

**Límite honesto:**
Al no haber renderizado del lado del servidor (SSR), el SEO es limitado y la carga inicial del bundle JavaScript es más pesada. Si el proyecto necesitara indexación en motores de búsqueda o una primera carga más rápida, cambiaría a `mode: "universal"` o usaría prerenderizado selectivo de las rutas públicas.

## Preguntas técnicas frecuentes sobre Blooz-webapp — Para entrevista

### 1. ¿Cómo manejan la autenticación y protección de rutas privadas?

**Respuesta recomendada:**
Usamos `@nuxtjs/auth-next` con estrategia local. El token JWT se almacena en cookies y se inyecta en el header `Authorization: Token <jwt>` de cada petición. Existe un middleware `authenticated.js` que verifica `store.state.token`; si no existe, redirige a `/login`. Las rutas de redirección por rol (cliente, repartidor, admin) están definidas en `nuxt.config.js` bajo `auth.redirect`.

**Evidencia:**
- `middleware/authenticated.js:1-7` — redirección si no hay token.
- `nuxt.config.js:130-157` — configuración de redirect por rol y endpoints de auth.
- `store/index.js:144-152` — `nuxtClientInit` hidrata el token desde cookies al iniciar.

**Límite honesto que puedes mencionar:**
"El middleware solo valida la existencia del token, no su expiración ni permisos granulares por ruta. La autorización por rol se valida en el backend y se complementa con condicionales en el frontend (`$auth.user.profile_type`), pero no impide que un usuario autenticado acceda a una URL de otro rol si la conoce."

---

### 2. ¿Cómo está estructurada la comunicación con el backend?

**Respuesta recomendada:**
Centralizamos todas las peticiones HTTP en una capa de servicios. `api.js` crea dos instancias de Axios: `api` (con credenciales y token) y `publicApi` (sin credenciales para endpoints abiertos como login o registro). `backend.js` contiene alrededor de 80 funciones que encapsulan cada endpoint (login, registerClient, getOrders, searchTracking, etc.). Los componentes nunca llaman a Axios directamente.

**Evidencia:**
- `services/api.js:1-29` — instancias `api` y `publicApi`.
- `services/backend.js:1-790` — todas las funciones de negocio.

**Límite honesto que puedes mencionar:**
"`backend.js` es un archivo monolítico de casi 800 líneas. Si el proyecto crece, lo separaría por dominio (por ejemplo, `order.service.js`, `profile.service.js`) para mejorar la mantenibilidad."

---

### 3. ¿Cómo funcionan los formularios de registro multietapa (empresa y repartidor)?

**Respuesta recomendada:**
Los registros usan un arreglo `structure` donde cada campo define su posición, tipo (text, email, select, address, file, etc.), reglas de `vee-validate`, modelo y opciones. La navegación entre pasos se controla con `activeField` y `<transition-group>`, mostrando un campo a la vez y validando antes de avanzar. Hay pasos condicionales: en el registro de repartidor, si selecciona moto, se saltan campos de auto y placa.

**Evidencia:**
- `pages/postular-negocio.vue:281-552` — arreglo `structure` con 12 pasos.
- `pages/postular-negocio.vue:585-622` — métodos `next()`, `prev()` y control de `activeField`.
- `pages/postular-bloozer.vue:878-905` — `checkBikeSpecialFields` para saltar campos según tipo de vehículo.

**Límite honesto que puedes mencionar:**
"La lógica de navegación está duplicada entre `postular-negocio.vue` y `postular-bloozer.vue`. Para escalar, extraería el stepper y la validación a un componente reutilizable (por ejemplo, `FormStepper`)."

---

### 4. ¿Cómo manejan el estado global de la aplicación?

**Respuesta recomendada:**
Usamos Vuex con un store central en `store/index.js`. Guarda el token, datos del usuario (`profile_type`, `email`, etc.), direcciones de entrega, IDs de ruta y negocio seleccionados, y flags de UI (visibilidad de menú, paso actual de tabla de ruta). La acción `nuxtClientInit` recupera el token de las cookies (`js-cookie`) al cargar la app para mantener la sesión sin pedir login nuevamente.

**Evidencia:**
- `store/index.js:5-40` — estado inicial (`token`, `user`, `address`, `delivery_address`, `id_selected_route`).
- `store/index.js:144-152` — `nuxtClientInit`.
- `store/index.js:130-218` — acciones que commitan mutaciones.

**Límite honesto que puedes mencionar:**
"El store es un archivo único y sin namespaces. A medida que crece la aplicación se volvería difícil de mantener; lo modularizaría con `namespaced: true` por dominio (`auth`, `order`, `profile`) o migraría a Pinia si pasáramos a Vue 3."

---

### 5. ¿Por qué eligieron modo SPA con target estático en Nuxt?

**Respuesta recomendada:**
Configure Nuxt con `mode: "spa"` y `target: "static"`. Esto genera un sitio estático desplegable en cualquier hosting (S3, Netlify, bucket, etc.) sin necesidad de un servidor Node en producción. Al mismo tiempo, el navegador se comporta como una SPA con navegación sin recarga completa.

**Evidencia:**
- `nuxt.config.js:15-20` — `mode: "spa"` y `target: "static"`.
- `nuxt.config.js:159-161` — `generate: { fallback: true }`.
- `package.json:6-14` — scripts `build`, `export`, `generate`.

**Límite honesto que puedes mencionar:**
"Al no tener SSR, el SEO es limitado y el bundle inicial de JavaScript es más pesado. Si necesitáramos indexación en motores de búsqueda o una primera carga más rápida, cambiaría a `mode: "universal"` o usaría prerenderizado selectivo de rutas públicas."

---

### 6. ¿Cómo integran mapas y geolocalización en el proyecto?

**Respuesta recomendada:**
Usamos Google Maps JavaScript API para autocompletado de direcciones (`vue-place-autocomplete`, `vue-geo-suggest`) y Leaflet (`vue2-leaflet`) para visualizar rutas, destinos y marcadores en el mapa. Los componentes de mapa están aislados en `components/maps/` y se cargan con `ssr: false` ya que solo funcionan en el navegador.

**Evidencia:**
- `nuxt.config.js:63-74` — plugins `leaflet.js` y `place.js` con `ssr: false`.
- `nuxt.config.js:45-50` — script de Google Maps API embebido en `head`.
- `components/maps/` — `AdminOrderMap.vue`, `DraggableMap.vue`, `StaticMapForRouteDestination.vue`, entre otros.

**Límite honesto que puedes mencionar:**
"La API key de Google Maps está embebida en `nuxt.config.js`. Si se agota la cuota o cambian las restricciones de la key, los autocompletados y mapas dejan de funcionar hasta actualizarla."

---

### 7. ¿Cómo manejan la validación de formularios y el envío de errores al usuario?

**Respuesta recomendada:**
Usamos `vee-validate` con `ValidationObserver` y validadores personalizados en cada campo. Los errores se muestran inline y, si el envío falla, usamos SweetAlert2 para mostrar modales de error con el mensaje devuelto por el backend (`err.response.error_message`).

**Evidencia:**
- `pages/postular-negocio.vue:16` — `<ValidationObserver tag="form" ref="observer" class="form">`.
- `pages/postular-negocio.vue:691-705` — `Swal.fire` con `icon: "error"` y `err.response.error_message`.
- `pages/postular-bloozer.vue:797-836` — misma lógica de validación y envío con SweetAlert2.

**Límite honesto que puedes mencionar:**
"La validación está acoplada al template de cada página. No hay un servicio centralizado de mensajes de error; cada componente define sus propias reglas y alertas."

---

### 8. ¿Cómo gestionan los diferentes ambientes de ejecución (desarrollo, pruebas, producción)?

**Respuesta recomendada:**
Usamos `utils/baseUrl.js` para definir `api` y `nuxt` por ambiente. Actualmente apunta a pruebas (`https://apidev.blooz.pe/api/`), pero está comentado para producción, Luma dev, local y móvil. Al cambiar de entorno solo se edita este archivo y se asegura que el backend correspondiente esté disponible.

**Evidencia:**
- `utils/baseUrl.js:1-34` — definición de ambientes comentados y activo.

**Límite honesto que puedes mencionar:**
"No usamos variables de entorno (`.env`) para las URLs base; todo está hardcodeado y comentado en `baseUrl.js`. Para un entorno más profesional migraría a `process.env` o `runtimeConfig` de Nuxt."

---

### 9. ¿Cómo implementan notificaciones en tiempo real de estado de pedidos?

**Respuesta recomendada:**
Integramos Pusher a través del plugin `pusher.js` (`vue-pusher`). Permite que el repartidor reciba alertas de cambio de estado de sus rutas o pedidos sin necesidad de recargar la página.

**Evidencia:**
- `nuxt.config.js:73` — plugin `pusher.js` registrado.
- `plugins/pusher.js` — inicialización de Pusher en el cliente.

**Límite honesto que puedes mencionar:**
"No revisé en profundidad los canales y eventos de Pusher en el código, por lo que no podría detallar los nombres de los canales específicos sin inspeccionar el plugin y los componentes que lo consumen."

---

### 10. ¿Cuál es el flujo completo de un pedido desde el frontend?

**Respuesta recomendada:**
El cliente accede al cotizador (`cotiza-aqui.vue`), calcula el precio mediante `calculationsRequest`, crea el pedido con `orderRequest`, y puede hacer seguimiento en `tracking/_id.vue` usando `searchTracking`. Desde la zona privada (`app/mis-pedidos.vue`) ve sus pedidos programados y en proceso. El repartidor, desde `app/mis-rutas.vue`, ve sus rutas asignadas y cambia el estado de los paquetes mediante `setOrderAction` o `setBloozerActions`, con notificaciones vía Pusher.

**Evidencia:**
- `services/backend.js:53-55` — `calculationsRequest`.
- `services/backend.js:46-52` — `orderRequest`.
- `services/backend.js:26-28` — `searchTracking`.
- `services/backend.js:62-67` — `setOrderAction`.
- `pages/tracking/_id.vue` — página de seguimiento por ID.

**Límite honesto que puedes mencionar:**
"El flujo de pago y confirmación de orden no lo revisé en detalle en este frontend; asumiré que se maneja en el backend o en módulos fuera del alcance del código que analicé."

## Historial de contribuciones de Argie Rincon — Blooz-webapp

Sí, revisé el historial de git. Aquí está el resumen de los commits de Argie Rincon (argierincon@gmail.com / 59261032+argierincon@users.noreply.github.com):

### Áreas principales donde trabajó Argie Rincon

#### 1. Nueva landing page (mundo público)

Sustituyó el landing anterior por uno nuevo y le agregó funcionalidad:

- `a4b00d2` — "Replacing old landing": reemplazó `pages/index.vue` y creó `pages/old-index.vue`.
- `c96519d` — "chore: reusing plans form": creó `pages/landing/solicitar-plan.vue` (452 líneas, formulario de solicitud de plan).
- `c599e86` — refactor en `solicitar-plan.vue` (agregó props y `try/catch`).
- `751ea79` — agregó prop `planType` en `utils/Landing/dataPlans.js`.
- `4d4398f` — "testing separate repositories".
- `a8e106c` — "chore: updating index".

#### 2. Sistema de planes y cambio de plan (suscripciones)

Trabajó en la lógica de planes, modales y endpoints del backend:

- `cffb0bf` — agregó prop `function btn` en `CardPlan.vue`.
- `27ec22c` — redirección al formulario de plan en `TypePlans.vue`.
- `c7132be`, `0a033b1`, `4b6c826`, `34e924b`, `a67177d`, `24f711d`, `4f13c5a` — serie de commits para agregar `currentPlan`, botón de texto, condicionales, componente de carga y modal de cambio de plan.
- `90078a4` — creó `components/app/ChangePlan.vue` (60 líneas, modal de cambio de plan).
- `aa50e3b`, `6aa53e2` — agregó estados `change_plan_view` y `info_plan_view` al store.
- `e8a0bdc` — agregó endpoint `getCustomerSubscription` en `services/backend.js`.
- `530c752` — agregó endpoint `corporationPlanNotification`.
- `a006c6e` — usó endpoint `cancelUserSubscription`.
- `6f6ec96` — endpoints de cancelar suscripción y listar planes.
- `fc2621f` — obtención de lista de planes.

#### 3. Administración y validaciones

- `dd0f96b` — validación de usuario para pestaña de plan en `pages/app/admin/configuraciones.vue`.
- `9fb6581`, `a262d91` — limpieza (datos no usados, `console.log`).
- `f3719ed` — validación para cambiar a plan independiente.
- `193d4c4` — modal para plan corporativo ("cosporation").

#### 4. Merge requests

Argie también fue quien hizo merge de varios PRs de la rama `feat/new_landing`:
- #161, #160, #159, #158, #157 (todos de `feat/new_landing`).

### Conclusión para una entrevista

Si tú eres Argie y te preguntan por tus contribuciones, puedes decir que trabajaste principalmente en:

- **La nueva landing page pública** (diseño, formularios de solicitud de planes, componentes de tarjetas de plan).
- **El módulo de planes y suscripciones** (modal de cambio de plan, estados de UI, integración con endpoints de backend para suscripciones corporativas, cancelación y listado de planes).
- **Validaciones en el panel de administración.**
- **Refactores de componentes** (props dinámicas, manejo de errores con `try/catch`, limpieza de código).

## Mis contribuciones en Blooz-webapp — Detalle para entrevista técnica

### 1. Nueva landing page pública

**Qué hice exactamente**

Sustituí el landing anterior por una nueva versión pública orientada a conversión. Diseñé e implementé el formulario de solicitud de planes (`pages/landing/solicitar-plan.vue`) con aproximadamente 450 líneas, incluyendo campos de entrada, validación y envío al backend. Agregué la prop `planType` en `utils/Landing/dataPlans.js` para diferenciar entre planes de corporación y planes independientes, y conecté los componentes de tarjetas de plan (`CardPlan.vue`, `TypePlans.vue`) con la lógica de redirección al formulario según el plan seleccionado.

**Archivos y commits clave**
- `a4b00d2` — Replacing old landing: reemplacé `pages/index.vue` y archivé el anterior como `pages/old-index.vue`.
- `c96519d` — chore: reusing plans form: creé `pages/landing/solicitar-plan.vue` (452 líneas).
- `c599e86` — refactor: adding new prop and try catch: mejoré el formulario con props adicionales y manejo de errores.
- `751ea79` — refactor: adding planType prop: agregué `planType` en `utils/Landing/dataPlans.js`.
- `cffb0bf` — feat: adding function btn prop: agregué prop de función de botón en `CardPlan.vue`.
- `27ec22c` — feat: redirect to plan form: implementé redirección al formulario en `TypePlans.vue`.

**Qué decir en la entrevista**
"Me encargué de la nueva landing pública. Reemplacé el diseño anterior, construí el formulario de solicitud de planes con validación y conecté los componentes de tarjetas para que, según el plan que el usuario seleccione, se redirija al formulario correspondiente con el tipo de plan ya preseleccionado."

---

### 2. Módulo de planes y suscripciones

**Qué hice exactamente**

Desarrollé el flujo completo de cambio de plan y gestión de suscripciones. Creé el modal `ChangePlan.vue` para que los usuarios puedan cambiar su plan actual, agregué la prop `currentPlan` y sus condicionales en varios componentes para mostrar información del plan vigente, y agregué estados `change_plan_view` y `info_plan_view` al store de Vuex para controlar la visibilidad de estas vistas. Además, integré endpoints en `services/backend.js`: notificación de plan corporativo, cancelación de suscripción, obtención de lista de planes y consulta de suscripción del cliente.

**Archivos y commits clave**
- `90078a4` — Adding change plan modal: creé `components/app/ChangePlan.vue` (60 líneas).
- `0a033b1`, `4b6c826`, `34e924b`, `a67177d`, `24f711d`, `4f13c5a` — serie de commits para agregar `currentPlan`, botón de texto, componente de carga, condicionales y navegación a la vista de cambio de plan.
- `aa50e3b`, `6aa53e2` — agregué estados `change_plan_view` e `info_plan_view` al store.
- `e8a0bdc` — Adding `getCustomerSubscription` endpoint en `services/backend.js`.
- `530c752` — Adding `corporationPlanNotification` endpoint.
- `a006c6e` — Using `cancelUserSubscription` endpoint.
- `6f6ec96`, `fc2621f` — endpoints de cancelar suscripción y listar planes.
- `f3719ed` — Add validation to switch to independiente plan.
- `193d4c4` — Adding modal for corporation plan.

**Qué decir en la entrevista**
"Implementé el módulo de planes y suscripciones: creé el modal de cambio de plan, manejé el estado del plan actual con Vuex, y conecté el frontend con los endpoints del backend para consultar, activar y cancelar suscripciones, tanto para planes independientes como corporativos."

---

### 3. Validaciones en el panel de administración

**Qué hice exactamente**

Agregué validación de usuario en la pestaña de plan dentro del panel administrativo, específicamente en `pages/app/admin/configuraciones.vue`, para que solo usuarios autorizados pudieran modificar configuraciones relacionadas con planes.

**Archivos y commits clave**
- `dd0f96b` — Adding user validation for plan tab: modifiqué `pages/app/admin/configuraciones.vue` (22 inserciones, 4 borrados).

**Qué decir en la entrevista**
"Agregué validaciones de acceso en el panel de administración, restringiendo la pestaña de configuración de planes según el perfil del usuario autenticado."

---

### 4. Refactores de componentes y limpieza de código

**Qué hice exactamente**

Realicé varios refactores para mejorar la mantenibilidad: eliminé props innecesarias de función en botones, agregué bloques `try/catch` en el formulario de solicitud de planes, y limpié código muerto (datos no utilizados y `console.log`).

**Archivos y commits clave**
- `3ccd283`, `c26f690` — refactor: removing btn function prop.
- `c599e86` — refactor: adding new prop and try catch en `solicitar-plan.vue`.
- `9fb6581` — Removing unused data.
- `a262d91` — Removing console.log.

**Qué decir en la entrevista**
"Hice refactores constantes: eliminé props sobrantes en componentes de botones, agregué manejo de errores con `try/catch` en formularios críticos y limpié código muerto como `console.log` y datos no usados."

---

### Resumen ejecutivo para la entrevista

"En el proyecto Blooz-webapp trabajé principalmente en cuatro áreas: la nueva landing pública con su formulario de solicitud de planes, el módulo de planes y suscripciones (modal de cambio de plan, estados de UI y endpoints del backend), validaciones de acceso en el panel de administración, y refactores de componentes para mejorar la calidad del código. Mi foco estuvo en conectar el frontend con la API de planes y suscripciones, asegurando una experiencia fluida desde la selección del plan hasta el cambio o cancelación de la suscripción."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol

En el proyecto Blooz-webapp fungí como Desarrollador Frontend, responsable del desarrollo de la aplicación web principal (SPA) de la plataforma de entrega, utilizada por clientes, repartidores y administradores.

Entre mis responsabilidades destacan:

- Desarrollo de la aplicación web con Nuxt.js 2 en modo SPA (mode: spa, target: static).
- Implementación del flujo de autenticación con @nuxtjs/auth-next (login, registro, recuperación de cuenta, estrategias locales y redirecciones por rol: cliente, repartidor, negocio, admin).
- Integración de mapas con Leaflet, vue2-leaflet, vue-geo-suggest, vue-place-autocomplete y Google Maps JavaScript API para cotización, seguimiento y asignación de rutas.
- Creación de dashboards y visualizaciones con ApexCharts y vue-apexcharts.
- Implementación de formularios validados con vee-validate, máscaras con vue-the-mask, selectores con vue-multiselect y capture de video/foto con vue-web-cam y vue-media-recorder.
- Consumo de APIs REST mediante Axios y manejo de estado global con Vuex.
- Comunicación en tiempo real con Pusher (vue-pusher).
- Integración de pagos con vue-credit-card-validation.
- Integración de analítica y marketing: Google Tag Manager y Facebook Pixel.
- Estilado con SCSS (nuxt-sass-resources-loader, mixins globales) y Animate.css mediante @neneos/nuxt-animate.css.
- Escritura de pruebas end-to-end con WebdriverIO.

## Aprendizajes

Durante este proyecto consolidé y adquirí los siguientes conocimientos:

- Nuxt.js 2 en modo SPA: configuración de rutas dinámicas, middlewares, plugins, módulos y build para aplicaciones de página única con generación estática.
- Autenticación y autorización en frontend: manejo de tokens JWT, redirecciones condicionales por rol de usuario y protección de rutas privadas.
- Integración de mapas y geolocalización: uso de Leaflet y Google Places para selección de direcciones, cálculo de rutas y visualización de pedidos en mapa.
- Visualización de datos: creación de gráficos interactivos con ApexCharts para dashboards de pedidos y rutas.
- Gestión de estado con Vuex: organización de store centralizada para datos de usuario, pedidos, rutas y configuración de la aplicación.
- Formularios complejos y validación: implementación de validaciones reactivas, máscaras de entrada y componentes de captura multimedia (webcam, audio).
- Comunicación en tiempo real: integración de Pusher para notificaciones y actualizaciones en vivo sin recargar la página.
- Analítica y marketing: despliegue de píxeles de conversión (Facebook Pixel) y contenedores de GTM para tracking de eventos de usuario.
- Pruebas E2E: escritura de escenarios automatizados con WebdriverIO para validar flujos críticos de la aplicación web.
- Calidad de código: configuración y uso de ESLint y Prettier para mantener consistencia en el código frontend.

---

# rol seccion complementaria

## Mi rol en el proyecto

En Blooz-webapp fungí como desarrollador frontend, enfocado principalmente en la capa de experiencia de usuario pública y en el módulo de planes y suscripciones.

Mis responsabilidades concretas fueron:

- Landing page pública: Rediseñé e implementé la nueva versión de la landing, incluyendo el formulario de solicitud de planes y los componentes de tarjetas de plan, conectando la selección de plan con el formulario correspondiente.
- Módulo de planes y suscripciones: Desarrollé el modal de cambio de plan, gestioné el estado del plan actual con Vuex, e integré endpoints del backend para consultar, activar y cancelar suscripciones (planes independientes y corporativos).
- Panel de administración: Agregué validaciones de acceso por perfil de usuario en la pestaña de configuración de planes.
- Mantenimiento y calidad de código: Realicé refactores de componentes, eliminación de props innecesarias, manejo de errores con try/catch y limpieza de código muerto (console.log, datos no utilizados).

Mis aprendizajes clave

1. Arquitectura de frontend con Nuxt.js 2 y Vue 2: Comprendí cómo funciona el routing basado en archivos, el modo SPA con target estático, y la comunicación centralizada con el backend mediante Axios y una capa de servicios.
2. Gestión de estado global con Vuex: Aprendí a persistir la sesión del usuario en cookies, hidratar el store al iniciar la aplicación (nuxtClientInit) y mantener estados de UI (visibilidad de modales, plan actual, rutas seleccionadas) de forma centralizada.
3. Formularios multietapa y validación: Construí formularios largos controlados por una estructura dinámica con vee-validate, validando paso a paso antes de avanzar y manejando campos condicionales según las respuestas del usuario.
4. Integración con APIs REST: Conecté el frontend con endpoints de autenticación, planes, suscripciones y cancelaciones, incluyendo el manejo de tokens JWT y errores de respuesta con SweetAlert2.
5. Trabajo en equipo y control de versiones: Participé en ramas de funcionalidad (feat/new_landing), resolví conflictos de merge y realicé merges de pull requests, aprendiendo a coordinar cambios con otros desarrolladores en un entorno ágil.
6. Decisiones técnicas con trade-offs: Entendí que soluciones como un dispatcher estático con v-if o un CSS Grid con posiciones hardcodeadas (A1-A30) funcionan para un alcance limitado, pero deben evolucionar hacia componentes dinámicos y layouts flexibles a medida que el producto crece.
