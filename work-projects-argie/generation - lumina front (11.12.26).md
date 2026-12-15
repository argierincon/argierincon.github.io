# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

---

## 1. ¿Qué es Lumina? ¿Qué hace y para qué sirve?

**Lumina** es una tienda en línea de **velas personalizadas**. Es un proyecto de comercio electrónico desarrollado por el equipo de Generation Colombia (cohort CH14) que consta de dos partes:

1. **Sitio público (tienda):** donde cualquier visitante puede navegar el catálogo de velas, ver el detalle de cada producto, agregarlas al carrito, crear una vela personalizada mediante un wizard de 5 pasos, registrar una cuenta, iniciar sesión, gestionar favoritos y consultar sus pedidos desde "Mi cuenta".
2. **Panel de administración:** donde el personal autorizado puede gestionar los productos del catálogo (listar, crear, editar y eliminar).

El proyecto se ejecuta en **dos fases**:

- **Fase 1 (actual):** Sitio 100% estático en HTML/CSS/JavaScript puro, sin servidor ni backend. Los datos (catálogo, carrito, favoritos, usuarios y pedidos) viven en archivos JSON estáticos y en `localStorage` del navegador. Para verlo correctamente debe servirse por HTTP (Live Server de VS Code o `npx serve`), porque el header y el footer se inyectan con `fetch()`.
- **Fase 2 (planificada):** Backend en **Java / Spring Boot** con base de datos **MySQL**, API RESTful, autenticación real (JWT) y el frontend consumiendo la API en lugar de `localStorage`.

### Páginas principales del sitio público

| Sección | Qué hace |
|---|---|
| Inicio | Presentación de la marca, banner con propuesta de valor, productos destacados, wizard "Crea tu vela", intenciones, beneficios y acceso al catálogo y login. |
| Catálogo | Listado de velas con filtros por categoría, aroma, precio y color; ordenamiento y paginación en JavaScript. |
| Detalle de producto | Página plantilla única que recibe el producto por `?slug=` y renderiza imagen, aroma, precio, descripción y disponibilidad. |
| Crea tu vela | Wizard de 5 pasos (intención → aroma → color/diseño → mensaje → vista previa) para armar una vela personalizada y agregarla al carrito. |
| Carrito | Gestión de items (cantidad, eliminar), subtotal, IVA, descuento por cupón y total; modal de confirmación de pedido. |
| Nosotros | Historia, misión, visión, valores y compromiso con materiales biodegradables. |
| Blog | Listado de artículos y detalle de artículo por `?slug=`. |
| Contáctanos | Formulario de contacto con nombre, correo, asunto y mensaje. |
| Login / Registro | Autenticación de usuarios y creación de cuenta. |
| Favoritos | Lista de productos favoritos y opción de vaciarlos. |
| Mi cuenta | Área del usuario con pestañas: Información, Favoritos y Pedidos. |

### Panel de administración

| Sección | Qué hace |
|---|---|
| Gestión de productos | Listado de productos, crear, editar y eliminar productos (CRUD). |

---

## 2. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

**Lumina resuelve la necesidad de una pequeña empresa o emprendimiento de velas artesanales de contar con presencia digital propia, sin depender de marketplaces de terceros ni de plataformas de comercio electrónico costosas y complejas.**

Específicamente, el proyecto aborda estos dolores:

1. **Visibilidad y venta sin intermediarios:** Un negocio de velas artesanales necesita un canal propio donde exhibir sus productos, contar su historia y vender directamente al cliente final, evitando comisiones de plataformas externas.
2. **Catálogo y detalle de productos:** Permite mostrar cada vela con imagen, aroma, precio, color, descripción y disponibilidad, para que el cliente conozca el producto antes de comprar.
3. **Personalización del producto:** El wizard "Crea tu vela" permite al cliente armar una vela a su medida (intención, aroma, color, mensaje), diferenciando al negocio de competidores que venden productos genéricos.
4. **Carrito de compras y checkout:** Ofrece una experiencia de compra completa: agregar productos, ajustar cantidades, aplicar cupones de descuento, ver el desglose de subtotal, IVA y total, y confirmar el pedido.
5. **Gestión de cuenta del cliente:** Registro, inicio de sesión, lista de favoritos y consulta de pedidos, lo que fomenta la recurrencia y la lealtad del cliente.
6. **Panel de administración:** Permite al dueño del negocio gestionar su catálogo (agregar, editar y eliminar productos) sin necesidad de saber programar ni depender de un desarrollador para cada cambio.

### ¿Es un problema real en el mercado?

**Sí. Es un problema real, actual y de alto valor en el mercado.**

- El comercio electrónico de productos artesanales y de bienestar (velas, aromaterapia, decoración, cuidado personal) ha crecido significativamente, especialmente desde la pandemia, con una tendencia fuerte hacia productos hechos a mano, sostenibles y con propósito.
- Emprendedores pequeños y medianos de este sector a menudo carecen de recursos para contratar desarrollo de software a medida o para pagar plataformas de ecommerce con mensualidades elevadas y comisiones por venta.
- Una solución como Lumina —ligera, sin costo de licencias, fácil de desplegar y con un panel de administración integrado— responde directamente a esa necesidad de digitalización accesible.

En resumen, Lumina no es solo un ejercicio académico: es una **plataforma viable para un negocio real de velas artesanales** que quiere vender en línea de forma independiente, profesional y con identidad propia.

---

## 3. Estructura, arquitectura y entorno de ejecución

### 3.1 Estructura de carpetas

El proyecto sigue una arquitectura de **módulos por dominio (bounded contexts)** con **rutas basadas en carpetas** (file-based routing). Cada carpeta es una URL y cada módulo trae sus propios archivos (HTML, CSS, JS) juntos.

```
lumina/                          ← raíz del repositorio
├── README.md                    # modelo de negocio y mapa de navegación
├── serve.json                   # configuración de `npx serve` (trailingSlash: true)
├── docs/
│   ├── DESARROLLO.md            # guía técnica del equipo (estructura, CSS, JS, Git)
│   └── INTEGRACION.md           # flujo de Pull Requests y code review
├── AJUSTES_FRONT_ESTATICO.md    # ajuste de modelos estáticos al contrato del backend
├── AJUSTES_FRONT_PREVIO_INTEGRACION.md  # checklist antes de integrar con backend
├── INTEGRACION_API.md           # plan de integración front–backend
├── PLAN_INTEGRACION_FRONT_BACK.md   # plan de integración por roles (A, B, C, D)
├── PLAN_REESTRUCTURACION_PANEL.md   # plan de reestructuración del panel admin
├── PRUEBAS_MANUALES_ESTATICO.md     # checklist de pruebas manuales sin backend
├── .gitignore
├── .editorconfig                # 2 espacios, LF, UTF-8
└── src/                         # todo el código fuente
    ├── index.html               # home: reúne el contenido de cada módulo
    ├── tienda/                  # sitio público (todas las páginas cuelgan aquí)
    │   ├── inicio/              # /tienda/inicio/
    │   ├── catalogo/            # /tienda/catalogo/
    │   │   ├── producto/        # detalle por ?slug=
    │   │   └── favoritos-de-temporada/
    │   ├── carrito/             # /tienda/carrito/
    │   ├── nosotros/            # /tienda/nosotros/
    │   ├── contacto/            # /tienda/contacto/
    │   ├── login/               # /tienda/login/
    │   ├── registro/            # /tienda/registro/
    │   ├── favoritos/           # /tienda/favoritos/
    │   ├── mi-cuenta/           # /tienda/mi-cuenta/ (info, pedidos, favoritos)
    │   ├── crear/               # wizard "Crea tu vela"
    │   ├── preguntas-frecuentes/
    │   └── recuperar-contrasena/
    ├── admin/                   # panel de administración (dominio separado)
    │   ├── panel/               # /admin/panel/ (vista padre con pestañas)
    │   ├── productos/           # /admin/productos/
    │   └── producto-formulario/ # /admin/producto-formulario/ (modal crear/editar)
    ├── css/                     # estilos globales
    │   ├── bootstrap.min.css    # Bootstrap 5.3.8 (NO se edita)
    │   ├── main.css             # variables, tipografía, layout
    │   └── components.css       # header, footer, botones, cards, forms, modal
    ├── js/                      # JavaScript global
    │   ├── bootstrap.bundle.min.js  # Bootstrap JS (NO se edita)
    │   ├── ui.js                # inyección de header, footer y secciones (fetch)
    │   ├── main.js              # init, menú, footer, estado de sesión
    │   ├── carrito.js           # carrito en localStorage
    │   ├── favoritos.js         # favoritos en localStorage
    │   ├── auth.js              # estado de usuario
    │   └── productos.js         # capa de datos del catálogo (antes velas.js)
    ├── componentes/             # componentes compartidos por todas las páginas
    │   ├── header/              # header.html + header.css (una sola fuente)
    │   ├── footer/              # footer.html + footer.css (una sola fuente)
    │   ├── carrusel/            # carrusel infinito sin librería
    │   ├── productos-recomendados/
    │   ├── carrito/             # item-carrito, checkout-modal, resumen-compra
    │   ├── favoritos/           # item-favoritos
    │   ├── blog-card/
    │   ├── benefits/
    │   ├── chip/
    │   ├── loader/
    │   ├── producto-skeleton/
    │   └── item-mis-pedidos/
    ├── data/                    # datos estáticos (JSON)
    │   ├── productos.json       # catálogo de productos (antes velas.json)
    │   ├── articulos.json       # artículos del blog
    │   └── pedidos.json         # pedidos de referencia
    ├── api/                     # capa de API (esqueletos / en integración)
    │   ├── client.js            # cliente HTTP base (API_BASE_URL, ApiError)
    │   ├── endpoints.js         # rutas del backend centralizadas
    │   ├── adapters.js          # mapeo backend ↔ front
    │   ├── authGuard.js         # protección de rutas por rol
    │   ├── sessionExpired.js    # manejo de token expirado (401)
    │   ├── productoFeedback.js
    │   └── services/            # servicios por dominio (productos, usuarios, pedidos)
    └── assets/                  # assets compartidos (logo, favicon, imágenes, iconos, fuentes)
        ├── img/
        ├── icons/
        └── fonts/
```

**Convenciones clave:**

- **Carpetas y rutas:** en español, kebab-case, sin mayúsculas ni espacios (ej. `tienda/crea-tu-vela/`).
- **Archivos:** en español, kebab-case (ej. `crea-tu-vela.css`, `index.html`).
- **Clases CSS, IDs, variables CSS:** en inglés, kebab-case (ej. `.product-card`, `#contact-form`, `--color-primary`).
- **Variables y funciones JS:** en inglés, camelCase (ej. `totalPrice`, `addToCart()`).
- **Comentarios de código:** en inglés.
- **Textos visibles al usuario:** en español.
- **Indentación:** 2 espacios, nunca tabulaciones (definido en `.editorconfig`).
- **Prefijos de commits:** `feat:`, `fix:`, `docs:`, `style:`, `refactor:`.
- **Ramas:** `nombre-integrante/feature-o-pagina` (todo minúsculas).

### 3.2 Arquitectura técnica

El proyecto no usa un framework con nombre propio, pero aplica **tres patrones de la industria**:

1. **Aplicación multipágina (MPA):** Cada página es un archivo HTML independiente que el navegador solicita al servidor. No hay una SPA de React/Vue que cambie de pantalla con JavaScript.
2. **Colocación por módulo (colocation):** El CSS y el JS de una página viven en la misma carpeta que su HTML, no en un `css/` gigante con todo mezclado. Es el mismo criterio que usan Next.js, Nuxt, SvelteKit y Astro.
3. **Bounded contexts (dominios acotados):** `tienda/` y `admin/` son dos mundos con reglas distintas. El público no necesita autenticación; el panel de administración sí. Esto es la base del diseño por dominio (DDD).

**Patrones adicionales implementados a mano:**

| Patrón | Qué resuelve | Dónde vive |
|---|---|---|
| Partials por `fetch()` | Reutilizar header y footer en todas las páginas sin repetir markup | `src/js/ui.js` (`renderPartial`) |
| Template strings | Renderizar componentes con datos dinámicos (JSON) | `src/componentes/*/*.js` |
| Event bus `velas-listadas` | Sincronizar scripts sin depender de su orden de carga | `src/js/productos.js` (emisor) + consumidores |
| Único módulo de datos (`productos.js`) | Cargar el catálogo una sola vez por visita; fuente de verdad | `src/js/productos.js` |
| Rutas ancladas al script (`document.currentScript.src` / `import.meta.url`) | Que los mismos scripts funcionen desde páginas a distinta profundidad | `src/js/carrito.js`, `src/js/ui.js`, módulos ES |
| Detalle por query param (`?slug=`) | N artículos de blog / productos con una sola plantilla HTML | `src/tienda/blog/articulo/`, `src/tienda/catalogo/producto/` |
| Preload CSS (truco loadCSS) | Evitar FOUC (pantalla blanca o parpadeo) en la home | `src/index.html` (`<head>`) |
| localStorage como entrada no confiable | Validar y normalizar datos del carrito/favoritos antes de usarlos | `src/js/carrito.js`, `src/js/favoritos.js` |
| Carrusel infinito sin librería | Loop infinito, drag vs click, autoplay respetuoso, idempotencia | `src/componentes/carrusel/carrusel.js` |

### 3.3 Entorno de ejecución

- **Lenguajes:** HTML5, CSS3, JavaScript (ES6+ con módulos ES).
- **Framework CSS:** Bootstrap 5.3.8 (archivos descargados y guardados en el repo, no se usa CDN para funcionar sin internet y sin depender de terceros).
- **Iconografía:** Remixicon, Bootstrap Icons, Font Awesome 6 (vía CDN en `src/index.html`).
- **Build:** No hay build, no hay `package.json`, no hay `npm install`, no hay que compilar. Se sirve tal cual.
- **Servidor de desarrollo:** Extensión **Live Server** de VS Code (abriendo la carpeta `lumina/`) o `npx serve` desde la raíz del repo.
- **Protocolo:** Debe servirse por **HTTP** (`http://127.0.0.1:5500/src/...`). No funciona abrir los HTML con doble clic (`file://`) porque el header y el footer se inyectan con `fetch()`, que el navegador bloquea en `file://`.
- **Almacenamiento (Fase 1):** `localStorage` para carrito (`lumina-carrito`), favoritos (`lumina-favoritos`), usuarios (`usuarios`, `usuarioActivo`) y pedidos (`lumina-pedidos`).
- **Datos estáticos (Fase 1):** `src/data/productos.json`, `src/data/articulos.json`, `src/data/pedidos.json`.
- **Fase 2 (planificada):** Backend Spring Boot 3 en `http://localhost:8080`, base de datos MySQL, API REST, autenticación JWT, CORS configurado para los orígenes del frontend.

### 3.4 Flujo de trabajo del equipo

- Cada integrante trabaja en su propia página asignada (una persona, una página) para evitar conflictos de merge.
- Seis archivos son compartidos y requieren coordinación: `css/main.css`, `css/components.css`, `js/ui.js`, `js/main.js`, `js/carrito.js`, `js/auth.js`.
- El flujo de cambios es por **Pull Requests** hacia `main`, con revisión de código (code review) antes del merge.
- Las ramas se nombran `nombre-integrante/feature-o-pagina` y los commits usan prefijos (`feat:`, `fix:`, etc.).
- El tablero de tareas está en Trello (tablero "Lumina").

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

---

## ¿Qué es importante explicarle a un nuevo integrante?

Cuando alguien nuevo se suma al equipo de Lumina, hay una serie de conceptos, reglas y flujos que debe entender desde el primer día para no romper el repo, no generar conflictos innecesarios y poder ser productivo rápidamente. Esta sección resume lo más crítico.

### 1. El proyecto es estático (Fase 1) — no hay build ni backend todavía

Lumina hoy es HTML, CSS y JavaScript puro. No hay `package.json`, no hay `npm install`, no hay que compilar ni ejecutar un servidor propio. Para ver el sitio correctamente **debe servirse por HTTP**, porque el header y el footer se inyectan con `fetch()`, y el navegador bloquea `fetch()` cuando se abre un archivo con `file://` (doble clic en el `.html`).

**Cómo levantar el entorno:**
- **Opción A (recomendada):** Abrir la carpeta `lumina/` (la raíz del repo, no una subcarpeta) en VS Code, instalar la extensión **Live Server**, abrir `src/index.html` y hacer clic en **"Go Live"**. La URL esperada es `http://127.0.0.1:5500/src/index.html`.
- **Opción B:** Desde la carpeta `lumina/` ejecutar `npx serve` y abrir `http://localhost:3000/src/`.

> ⚠️ Nunca abrir el HTML con doble clic. Si lo haces, las páginas cargarán sin header ni footer.

### 2. Una persona, una página (regla de oro del equipo)

Cada integrante trabaja en **su propia página asignada** y **solo edita los archivos de esa página**:

```
tienda/<mi-pagina>/index.html   ← HTML (solo tú)
tienda/<mi-pagina>/<mi-pagina>.css  ← CSS (solo tú)
tienda/<mi-pagina>/<mi-pagina>.js   ← JS (solo tú)
```

Esto evita que dos personas toquen el mismo archivo y generen conflictos de merge. Si necesitas algo de la página de otro compañero, **pédselo; no la toques tú**.

### 3. Los seis archivos compartidos (requieren coordinación)

Solo estos seis archivos pueden ser editados por más de una persona, por lo que **antes de tocarlos hay que avisar en el chat y esperar el visto bueno**:

| Archivo | Qué hace |
|---|---|
| `css/main.css` | Variables, tipografía, layout global |
| `css/components.css` | Header, footer, botones, cards, forms, modal |
| `js/ui.js` | Inyección de header, footer y secciones de la home |
| `js/main.js` | Init, menú, footer, estado de sesión |
| `js/carrito.js` | Carrito en `localStorage` |
| `js/auth.js` | Estado de usuario |

Bootstrap (`css/bootstrap.min.css` y `js/bootstrap.bundle.min.js`) **nunca se edita**.

### 4. Estructura de carpetas y convenciones de nombres

- **Carpetas y rutas:** en español, kebab-case, sin mayúsculas ni espacios (ej. `tienda/crea-tu-vela/`).
- **Archivos:** en español, kebab-case (ej. `crea-tu-vela.css`, `index.html`). Cada módulo es una carpeta con su `index.html`, su `<nombre>.css` y su `<nombre>.js`.
- **Clases CSS, IDs, variables CSS:** en inglés, kebab-case (ej. `.product-card`, `#contact-form`, `--color-primary`).
- **Variables y funciones JS:** en inglés, camelCase (ej. `totalPrice`, `addToCart()`).
- **Comentarios de código:** en inglés.
- **Textos visibles al usuario:** en español.
- **Indentación:** 2 espacios, nunca tabulaciones (`.editorconfig` lo define; instalar la extensión EditorConfig en VS Code).
- **Prefijos de commits:** `feat:`, `fix:`, `docs:`, `style:`, `refactor:`.
- **Ramas:** `nombre-integrante/feature-o-pagina` (todo minúsculas, ej. `argie/sobre-nosotros`).

### 5. Flujo diario de trabajo con Git

```bash
git checkout main
git pull
git checkout -b nombre-integrante/feature-o-pagina

# editar SOLO tus archivos

git add tienda/<mi-pagina>/      # nunca git add -A ni git add .
git commit -m "feat: describir lo que se hizo"
git push --set-upstream origin nombre-integrante/feature-o-pagina
```

Luego se abre un **Pull Request** hacia `main`, un compañero lo revisa (code review) y se hace el merge. **Nunca trabajar directo sobre `main`, nunca `git push --force` sobre `main`, y hacer `git pull` antes de empezar.**

### 6. Qué hace cada parte del sitio (para saber dónde meter las manos)

| Zona | Qué contiene | Quién suele tocarla |
|---|---|---|
| `tienda/` | Sitio público: inicio, catálogo, carrito, login, registro, mi cuenta, contacto, nosotros, blog | Cada integrante en su página asignada |
| `admin/` | Panel de administración: gestión de productos | Integrante asignado al admin |
| `componentes/` | Componentes compartidos: header, footer, carrusel, cards, etc. | Equipo, con coordinación |
| `js/` | JS global: ui.js, main.js, carrito.js, auth.js, productos.js | Equipo, con coordinación |
| `css/` | CSS global: main.css, components.css | Equipo, con coordinación |
| `data/` | JSON estático: productos.json, articulos.json, pedidos.json | Equipo, con coordinación |
| `api/` | Capa de API (en integración con el backend) | Equipo, con coordinación |

### 7. Conceptos técnicos clave que debe conocer el nuevo integrante

| Concepto | Qué es | Dónde vive |
|---|---|---|
| Partials por `fetch()` | Header y footer se inyectan dinámicamente; requiere HTTP | `src/js/ui.js` |
| Módulo de datos único | El catálogo se carga una sola vez por visita desde `productos.js` | `src/js/productos.js` |
| Event bus `velas-listadas` | Sincroniza scripts sin depender del orden de carga | `src/js/productos.js` + consumidores |
| Rutas por carpeta | Cada carpeta es una URL (file-based routing) | `src/tienda/` y `src/admin/` |
| Detalle por `?slug=` | Una sola plantilla HTML sirve para muchos productos/artículos | `src/tienda/catalogo/producto/`, `src/tienda/blog/articulo/` |
| localStorage | Almacenamiento temporal del carrito, favoritos y usuario (Fase 1) | `src/js/carrito.js`, `src/js/favoritos.js` |

### 8. Documentación de referencia que debe leer el nuevo integrante

- `ONBOARDING.md` (este archivo) — puntos 1 y 2.
- `README.md` — modelo de negocio, mapa de navegación y estrategias técnicas.
- `docs/DESARROLLO.md` — guía técnica del equipo: estructura, CSS, JS, reglas de Git.
- `docs/INTEGRACION.md` — flujo de Pull Requests y code review.
- `INTEGRACION_API.md` — plan de integración con el backend (Fase 2).
- `PLAN_INTEGRACION_FRONT_BACK.md` — plan de integración por roles.
- Tablero Trello "Lumina" — tareas asignadas y estado de cada página.

### 9. Checklist del primer día

- [ ] Clonar el repo y abrir la carpeta `lumina/` en VS Code.
- [ ] Instalar la extensión **Live Server** y la extensión **EditorConfig**.
- [ ] Levantar el sitio con Live Server y verificar que carga en `http://127.0.0.1:5500/src/index.html`.
- [ ] Leer `README.md` y `docs/DESARROLLO.md`.
- [ ] Saber qué página le fue asignada y en qué rama debe trabajar.
- [ ] Crear su rama desde `main`: `git checkout -b nombre-integrante/feature-o-pagina`.
- [ ] Unirse al chat del equipo y al tablero de Trello.
- [ ] Identificar los seis archivos compartidos y no tocarlos sin avisar.

---

# 3. DEFENSA TÉCNICA

---

## Cómo defender este proyecto en una entrevista técnica de trabajo

Si un entrevistador te pregunta qué es Lumina, qué hace y para qué sirve, puedes responder con los siguientes argumentos estructurados. La idea es presentar el proyecto no como un ejercicio académico aislado, sino como una solución técnica con decisiones de arquitectura intencionales, problemas reales resueltos y un camino claro hacia producción.

---

### 1. Pitch de ascensor (resumen en 30 segundos)

> "Lumina es una plataforma de comercio electrónico para una tienda de velas artesanales y personalizadas. Consta de un sitio público donde los clientes pueden navegar un catálogo, crear una vela personalizada mediante un wizard de 5 pasos, comprar con carrito, registrar una cuenta y gestionar sus pedidos; y un panel de administración donde el dueño del negocio gestiona su catálogo de productos. El proyecto va en dos fases: la actual es un sitio estático en HTML/CSS/JS puro sin backend, y la fase final integra una API REST en Java/Spring Boot con MySQL y autenticación JWT."

---

### 2. ¿Qué es? (definición técnica)

Lumina es una **aplicación multipágina (MPA)** de front-end, construida sin frameworks de JavaScript (React, Vue, Angular). No hay paso de build: se sirve tal cual por HTTP. Sigue una arquitectura de **módulos por dominio (bounded contexts)** con **rutas basadas en carpetas** (file-based routing): cada carpeta es una URL y cada módulo trae su propio HTML, CSS y JS juntos.

Está dividida en dos contextos delimitados:
- **`tienda/`** — dominio público (catálogo, carrito, cuenta, blog, contacto).
- **`admin/`** — dominio interno (panel de administración de productos).

---

### 3. ¿Qué hace? (funcionalidades clave)

| Dominio | Funcionalidades |
|---|---|
| Sitio público | Catálogo de productos con filtros y ordenamiento en JS, detalle por `?slug=`, wizard "Crea tu vela" de 5 pasos, carrito de compras con subtotal/IVA/cupones, registro/login, favoritos, "Mi cuenta" con pedidos, blog, contacto. |
| Panel admin | CRUD de productos (listar, crear, editar, eliminar), protegido por autenticación y roles (ADMIN/STAFF). |
| Datos (Fase 1) | `localStorage` para carrito, favoritos, usuarios y pedidos; JSON estático para catálogo y artículos. |
| Integración (Fase 2) | Capa de API lista para consumir endpoints REST (`/api/productos`, `/api/registro`, `/api/login`, `/api/pedidos`) con mapeo de adaptadores, auth guard y manejo de errores centralizado. |

---

### 4. ¿Para qué sirve? (problema real que resuelve)

Sirve para que un **emprendimiento pequeño o mediano de productos artesanales (velas, aromaterapia, bienestar) pueda vender en línea de forma independiente**, sin depender de marketplaces de terceros ni de plataformas de ecommerce costosas con comisiones por venta.

Es un problema real y actual:
- El comercio de productos artesanales y de bienestar ha crecido significativamente.
- Muchos emprendedores no tienen presupuesto para desarrollo a medida ni para mensualidades de plataformas como Shopify.
- Lumina ofrece una solución ligera, sin costo de licencias, fácil de desplegar y con un panel de administración integrado para que el dueño del negocio gestione su catálogo sin saber programar.

---

### 5. Decisiones técnicas que puedo defender en la entrevista (puntos fuertes)

Si el entrevistador profundiza en el código, estos son los argumentos técnicos sólidos que puedes presentar:

#### A. Arquitectura sin framework pero con patrones de industria
Aunque no usa React ni Angular, el proyecto aplica tres patrones reconocidos:
- **MPA (Multi-Page Application):** cada página es un HTML independiente, no una SPA que simula rutas.
- **Colocación por módulo (colocation):** el CSS y JS de una página viven en la misma carpeta que su HTML —el mismo criterio que usan Next.js, Nuxt, SvelteKit y Astro.
- **Bounded contexts:** separación clara entre `tienda/` (público) y `admin/` (interno), base del diseño por dominio (DDD).

#### B. Componentes reutilizables sin framework
Como no hay servidor que haga includes (PHP, Blade, Twig), el proyecto implementa **partials por `fetch()`** en `src/js/ui.js`. El header y el footer se escriben una sola vez y se inyectan en cada página. Esto aplica el principio **DRY (Don't Repeat Yourself)**: si cambia el menú, se edita un archivo y se actualiza todo el sitio.

#### C. Sincronización de scripts sin depender del orden de carga
El catálogo se carga con `top-level await` en un módulo ES (`src/js/productos.js`), pero sus consumidores son scripts clásicos que corren de inmediato. El proyecto resuelve esto con un **mini event-bus hecho a mano** (`CustomEvent("velas-listadas")`), permitiendo que cualquier script se auto-registre con `{ once: true }` sin saber dónde está el módulo de datos en el orden de los `<script>`.

#### D. Manejo de datos no confiables (localStorage)
El carrito y los favoritos viven en `localStorage`, que es editable por el usuario. En lugar de confiar ciegamente, el proyecto **valida y normaliza** los datos al cargar: verifica que sea un array, que el producto exista en el catálogo, que la cantidad sea entera y positiva, y aplica un tope máximo. Si algo falla, devuelve un estado vacío sin romper la página.

#### E. Rendimiento en la home (anti-FOUC)
La home inyecta 6 secciones por `fetch()`. Para evitar que se vea un instante de contenido sin estilos (FOUC), usa el truco clásico **loadCSS** con `<link rel="preload">` y `onload="this.rel='stylesheet'"`, además de deduplicar estilos por URL absoluta.

#### F. Carrusel infinito sin librería externa
Implementado a mano con loop infinito (duplicación de pista), wrap del scroll, diferenciación de drag vs click mediante `WeakMap`, autoplay respetuoso con `prefers-reduced-motion` e idempotencia para evitar listeners duplicados.

#### G. Preparación para backend (Fase 2)
El proyecto ya tiene una capa de API esqueleto en `src/api/` con `client.js`, `endpoints.js`, `adapters.js`, `authGuard.js` y servicios por dominio. Está diseñado para reemplazar `localStorage` por llamadas REST sin tocar el resto del frontend. Los adaptadores mapean campos del backend (`imageUrl`, `weightGrams`, `fullName`, estados de pedido) a la forma que espera el front.

---

### 6. Limitaciones honestas (lo que un buen candidato también menciona)

Un buen ingeniero no solo defiende lo bueno, también reconoce lo que falta:
- **Falta backend real todavía:** Fase 1 usa `localStorage` y JSON estáticos; los datos no sobreviven a otro navegador ni máquina.
- **No hay pasarela de pagos real:** el checkout genera una solicitud de confirmación, no cobra con tarjeta.
- **Sin build ni CI/CD:** es un proyecto de aprendizaje en fase temprana; no tiene testing automatizado ni despliegue continuo.
- **Detalle de producto pendiente:** `producto.js` aún tiene bloques wireframe con TODO en la versión inicial.

---

### 7. Resumen de una respuesta en entrevista (guion sugerido)

> "Lumina es una tienda en línea de velas personalizadas, pensada para emprendimientos artesanales que quieren vender en su propio canal sin comisiones de marketplaces. Tiene una parte pública con catálogo, carrito, registro, cuenta de cliente y un wizard de personalización, y un panel de admin para gestionar productos.
>
> Técnicamente es una MPA sin framework, con rutas por carpetas y módulos colocados por dominio. Aunque no usa React, implementa patrones de industria: partials por fetch, un mini event-bus para sincronizar scripts, validación de localStorage, preload CSS para evitar FOUC y un carrusel propio. Está en dos fases: hoy es estático y la siguiente integra Spring Boot + MySQL con API REST y JWT.
>
> Lo que más me enorgullece del proyecto es que cada decisión técnica resuelve un problema concreto sin depender de librerías externas, y que está diseñado para migrar a backend sin reescribir el frontend."

---

# 4. DECISIONES TÉCNICAS

---

## Decisiones técnicas y por qué se tomaron

A continuación presento las decisiones técnicas más relevantes del proyecto Lumina, siguiendo el formato: qué se hizo, por qué, evidencia en el código, qué decir en la entrevista y un límite honesto que demuestra madurez técnica.

---

### 1. Decisión técnica: Partials por `fetch()` para header y footer

**Qué se hizo:** Se creó una función `renderPartial(selector, name)` en `src/js/ui.js` que usa `fetch()` para traer el HTML del header y del footer desde archivos externos (`src/componentes/header/header.html` y `src/componentes/footer/footer.html`) e inyectarlos en cada página mediante `innerHTML`. Cada página solo aporta contenedores vacíos `<header id="header"></header>` y `<footer id="footer"></footer>`.

**Por qué:** Evitar repetir el markup del header y el footer en cada página HTML. Si el menú o el pie de página cambia, se edita un solo archivo y se actualiza todo el sitio, aplicando el principio DRY (Don't Repeat Yourself). Como el proyecto no tiene backend que haga includes del lado del servidor (como PHP o Blade), el navegador es quien resuelve el include mediante `fetch()`.

**Evidencia en el código:**
- `src/js/ui.js:109-122` define `renderPartial`.
- `src/js/ui.js:6-10` calcula `APP_BASE` desde `document.currentScript.src` para resolver rutas relativas.
- `src/index.html:32` y `src/index.html:50` tienen los contenedores vacíos que se llenan con `fetch()`.

**Qué decir en la entrevista:**
"Implementé un sistema de partials con `fetch()` porque no teníamos servidor que hiciera includes del lado del servidor. Cada página solo declara un contenedor vacío y `ui.js` inyecta el header y el footer desde una única fuente. Así cumplimos con DRY: si cambia el menú, editamos un archivo y se actualiza todo el sitio."

**Límite honesto (muestra madurez):**
"Esta solución requiere que el sitio se sirva por HTTP, porque `fetch()` falla con `file://`. Si el proyecto creciera a decenas de páginas con muchos partials, evaluaría un generador de sitios estáticos (como Astro o 11ty) que resuelva los includes en tiempo de build y no en el navegador."

---

### 2. Decisión técnica: Mini event-bus `velas-listadas` para sincronizar scripts

**Qué se hizo:** El módulo `src/js/productos.js` (antes `velas.js`) carga el catálogo con `top-level await`, publica los datos en `window.productos` y dispara un `CustomEvent("velas-listadas")`. Los consumidores (`carrito.js`, `favoritos.js`, `productos-recomendados.js`, etc.) se auto-registran con `{ once: true }`: si el catálogo ya está disponible, inicializan inmediatamente; si no, escuchan el evento.

**Por qué:** El módulo ES se ejecuta de forma diferida (cuando termina de descargar el JSON), pero los scripts clásicos corren de inmediato y no pueden saber si el catálogo ya llegó. El event-bus permite que cada página incluya los `<script>` en cualquier orden sin romper nada, y ningún consumidor necesita conocer la ubicación relativa del script de datos respecto al suyo.

**Evidencia en el código:**
- `src/js/productos.js:19-23` es el emisor (`window.dispatchEvent(new CustomEvent("velas-listadas"))`).
- `src/js/carrito.js:78-82` es un suscriptor (`if (window.velas) { initCarrito(); } else { window.addEventListener("velas-listadas", initCarrito, { once: true }); }`).
- Otros suscriptores: `src/js/favoritos.js`, `src/componentes/productos-recomendados/productos-recomendados.js`, `src/tienda/catalogo/favoritos-de-temporada/favoritos-de-temporada.js`.

**Qué decir en la entrevista:**
"Creé un mini event-bus hecho a mano para sincronizar scripts sin depender del orden de carga. El módulo de datos avisa cuándo está listo y cada componente se auto-suscribe con `{ once: true }`. Así evitamos acoplar el orden de los `<script>` en el HTML."

**Límite honesto (muestra madurez):**
"Este event-bus es una solución ligera para un proyecto sin build. Si el proyecto creciera y tuviérdoc decenas de dependencias entre scripts, migraría a un sistema de módulos ES con importación directa en lugar de depender de `window` y eventos personalizados."

---

### 3. Decisión técnica: Módulo de datos único con `top-level await`

**Qué se hizo:** Existe una sola capa de datos, `src/js/productos.js`, que hace tres cosas: carga el JSON del catálogo una sola vez por visita, lo exporta como única fuente de verdad (`export const productos`) y lo publica en `window.productos` para los scripts clásicos que no pueden hacer `import`.

**Por qué:** Evitar que cada página o componente haga su propio `fetch` al JSON del catálogo. Centralizar la carga en un módulo garantiza que el JSON se descargue una sola vez, que todos consuman los mismos datos y que ningún consumidor sepa dónde está el archivo JSON ni cómo se carga.

**Evidencia en el código:**
- `src/js/productos.js:1-2`: `const response = await fetch(new URL("../data/productos.json", import.meta.url)); export const productos = await response.json();`
- `src/js/productos.js` publica en `window.productos` para consumidores no-modulo.
- Consumidores importan desde `../../js/productos.js` (ej. `catalogo.js`).

**Qué decir en la entrevista:**
"Centralicé la carga de datos en un módulo único con `top-level await`. Así el catálogo se descarga una sola vez por visita y todos los componentes leen de la misma fuente de verdad, sin que cada uno sepa dónde está el archivo JSON."

**Límite honesto (muestra madurez):**
"Con este patrón, si el catálogo creciera a miles de productos, cargarlo todo de entrada no escalaría. En ese caso pasaría a cargar por páginas o por demanda mediante la API del backend (Fase 2)."

---

### 4. Decisión técnica: Rutas ancladas al script, no a la página

**Qué se hizo:** Cada script calcula su ruta base a partir de su propia URL —`document.currentScript.src` en scripts clásicos y `import.meta.url` en módulos ES— y de ahí deriva URLs absolutas. Así, el mismo script funciona igual sin importar desde qué página anidada se ejecute (`src/index.html`, `src/tienda/carrito/index.html`, `src/tienda/catalogo/producto/index.html`).

**Por qué:** Los mismos scripts se reutilizan en páginas a distinta profundidad de carpetas. Si un script resolviera rutas contra `location.href`, cada página daría una ruta diferente y los enlaces o cargas de recursos romperían. Anclar al script hace que las rutas sean portables entre páginas.

**Evidencia en el código:**
- `src/js/carrito.js:20-23`: `new URL("../tienda/carrito/index.html", new URL(".", document.currentScript.src).href)`.
- `src/tienda/blog/blog.js:3-5`: `new URL(".", import.meta.url)`.
- `src/js/ui.js:6-12` (`APP_BASE` → `COMPONENTS_BASE`).
- `src/tienda/catalogo/catalogo.js:6-7` (`CATALOGO_DIR` → `PRODUCTO_URL`).

**Qué decir en la entrevista:**
"Anclé las rutas al script y no a la página, usando `document.currentScript.src` y `import.meta.url`. De esta forma, el mismo JavaScript funciona desde cualquier nivel de anidación de carpetas sin que las rutas se rompan."

**Límite honesto (muestra madurez):**
"Esta técnica resuelve el problema de portabilidad en un sitio estático sin enrutador. Si adoptáramos un framework con enrutamiento (React Router, Next.js), las rutas se gestionarían desde el enrutador y no necesitaríamos este cálculo manual."

---

### 5. Decisión técnica: Detalle por query param `?slug=` con una sola plantilla HTML

**Qué se hizo:** Para tener N artículos de blog o N productos no se crean N archivos HTML. Existe una sola página plantilla (`src/tienda/blog/articulo/index.html` y `src/tienda/catalogo/producto/index.html`) que lee el identificador de la URL con `URLSearchParams`, resuelve el contenido contra el JSON y renderiza dinámicamente. Tiene tres estados: sin slug, slug inexistente y slug válido.

**Por qué:** Evitar crear un archivo HTML por cada producto o artículo y evitar implementar un enrutador de cliente. Una plantilla sirve para todos, y el identificador viaja seguro en la URL con `encodeURIComponent`.

**Evidencia en el código:**
- `src/tienda/blog/articulo/articulo.js:10-12` lee `?slug=` con `URLSearchParams`.
- `src/tienda/blog/articulo/articulo.js:70-93` (`init()`) maneja los tres estados.
- `src/tienda/catalogo/catalogo.js:36` y `src/componentes/carrusel/carrusel.js:152-155` construyen enlaces con `encodeURIComponent`.
- `src/tienda/catalogo/producto/producto.js` está vacío (pendiente de implementar igual que `articulo.js`).

**Qué decir en la entrevista:**
"Usé una sola plantilla HTML con `?slug=` para renderizar el detalle de cualquier producto o artículo. El módulo lee el slug de la URL, busca el dato en el JSON y pinta la página. Así no necesitamos un archivo HTML por producto ni un enrutador de cliente."

**Límite honesto (muestra madurez):**
"Esta solución es ideal para catálogos pequeños a medianos. Si el proyecto tuviera miles de productos y necesitara SEO avanzado con URLs amigables pre-renderizadas, evaluaría un generador de sitios estáticos o un enrutador del lado del servidor."

---

### 6. Decisión técnica: Preload de CSS con truco `loadCSS` para evitar FOUC

**Qué se hizo:** En el `<head>` de `src/index.html` se declaran `<link rel="preload" href="..." as="style" onload="this.rel='stylesheet'>` para cada sección de la home. Así el navegador descarga el CSS con prioridad alta sin bloquear el render, y al terminar la descarga el propio `<link>` lo aplica como stylesheet.

**Por qué:** La home inyecta 6 secciones por `fetch()`, y cada sección trae su propio CSS. Si el CSS solo se cargara después del `fetch()`, la home mostraría un instante de contenido sin estilos (FOUC). El preload asegura que los estilos ya estén listos cuando se inyecta el HTML.

**Evidencia en el código:**
- `src/index.html:19-27` declara los preloads.
- `src/js/ui.js:49-66` (`injectStyles`) deduplica por URL absoluta para evitar cargar el mismo CSS dos veces.

**Qué decir en la entrevista:**
"Implementé preload de CSS con el truco `loadCSS` para evitar el FOUC en la home. Como inyectamos 6 secciones por `fetch()`, necesitábamos que los estilos ya estuvieran descargados antes de pintar el contenido."

**Límite honesto (muestra madurez):**
"El preload es una optimización para la carga inicial. Si la home creciera a muchas más secciones, evaluaría dividir el CSS crítico del no crítico y cargar el resto de forma asíncrona, o pasar a un framework con CSS-in-JS y code splitting automático."

---

### 7. Decisión técnica: `localStorage` tratado como entrada no confiable

**Qué se hizo:** El carrito y los favoritos viven en `localStorage`, pero al cargar nunca se usan tal cual. Se valida y normaliza: se verifica que sea un array, que cada producto exista en el catálogo, que la cantidad sea entera y positiva, y se aplica un tope máximo (99). Si algo falla (JSON roto, formato inesperado), se devuelve un array vacío y la página renderiza normalmente.

**Por qué:** `localStorage` es texto editable por el usuario, otra pestaña o una extensión. Tratarlo como fuente confiable rompería la página con datos corruptos o inyectaría productos fantasma que ya no existen en el catálogo.

**Evidencia en el código:**
- `src/js/carrito.js:40-55`: filtrado y mapeo con validación (`velas.some`, `Number.isInteger`, `Math.min(99, ...)`).
- `src/js/favoritos.js` aplica la misma normalización sobre su clave.

**Qué decir en la entrevista:**
"No confié ciegamente en `localStorage`. Al cargar el carrito valido que sea un array, que los productos existan en el catálogo y que las cantidades sean válidas. Si algo falla, devuelvo un carrito vacío sin romper la página."

**Límite honesto (muestra madurez):**
"`localStorage` es una solución temporal para la Fase 1. En la Fase 2, el carrito y los favoritos pasarán a la API del backend con autenticación, y `localStorage` dejará de ser la fuente de verdad."

---

### 8. Decisión técnica: Carrusel infinito sin librería externa

**Qué se hizo:** `src/componentes/carrusel/carrusel.js` implementa a mano: loop infinito duplicando la pista y midiendo el ciclo con `offsetLeft`, wrap del scroll al completar un ciclo, diferenciación de drag vs click con `WeakMap` (si el dedo se movió más de 6px, no navega), autoplay respetuoso que se pausa en hover y no corre con `prefers-reduced-motion`, e idempotencia con un flag `dataset.carruselListo` para evitar listeners duplicados.

**Por qué:** Evitar depender de una librería externa de carrusel para una funcionalidad que el proyecto puede implementar con JavaScript nativo, reduciendo el peso del bundle y evitando dependencias de terceros.

**Evidencia en el código:**
- `src/componentes/carrusel/carrusel.js:100-104` (idempotencia), `:106-110` (wrap del scroll), `:112-156` (drag vs click), `:164+` (autoplay), `:223-235` (loop infinito).

**Qué decir en la entrevista:**
"Construí un carrusel infinito con JavaScript nativo sin librerías externas: loop infinito, wrap del scroll, distinción entre drag y click, y autoplay que respeta `prefers-reduced-motion`. Así evitamos añadir una dependencia pesada para algo que el navegador puede hacer solo."

**Límite honesto (muestra madurez):**
"Para un carrusel simple esto es suficiente. Si necesitáramos características avanzadas (paginación por puntos, touch multi-dedo, lazy loading de imágenes), evaluaría una librería especializada o un componente de un framework de UI."

---

### 9. Decisión técnica: Bootstrap descargado en el repo en lugar de CDN

**Qué se hizo:** Los archivos `css/bootstrap.min.css` y `js/bootstrap.bundle.min.js` se descargaron del CDN de jsDelivr y se guardaron dentro del repositorio. No se usa `<link href="https://cdn...">`.

**Por qué:** Que el sitio abra sin internet, que no se rompa si el CDN cae o cambia, y que el equipo no dependa de que un tercero sirva la misma versión mañana. También se eliminó la línea `sourceMappingURL` para evitar errores de archivo inexistente en consola.

**Evidencia en el código:**
- `src/css/bootstrap.min.css` y `src/js/bootstrap.bundle.min.js` están en el repo.
- `src/index.html:12-13` los referencia con rutas relativas (`./css/bootstrap.min.css`).

**Qué decir en la entrevista:**
"Decidí guardar Bootstrap en el repo en lugar de usar CDN para que el sitio funcione sin internet y no dependa de la disponibilidad de un servidor externo. Así el entorno de desarrollo es completamente offline."

**Límite honesto (muestra madurez):**
"Guardar librerías en el repo aumenta el tamaño del repositorio y requiere actualizaciones manuales. En un proyecto más grande, usaría un gestor de paquetes (npm) y un build tool para gestionar dependencias y hacer tree-shaking."

---

### 10. Decisión técnica: Arquitectura MPA con colocación por módulo y bounded contexts

**Qué se hizo:** El proyecto es una aplicación multipágina (MPA) donde cada carpeta es una URL (file-based routing). Cada módulo trae su propio HTML, CSS y JS juntos en la misma carpeta (colocación). Además, `tienda/` (público) y `admin/` (interno) son contextos separados con reglas distintas.

**Por qué:** Esta estructura reduce conflictos cuando varias personas editan el mismo repo simultáneamente: cada integrante trabaja en su propia carpeta y sus propios archivos. Además, separa claramente el dominio público del dominio de administración, que es la base del diseño por dominio (DDD).

**Evidencia en el código:**
- `docs/DESARROLLO.md:108-165` describe la estructura de carpetas.
- `docs/DESARROLLO.md:196-275` explica los tres patrones (MPA, colocación, bounded contexts).
- `src/tienda/` y `src/admin/` están al mismo nivel bajo `src/`.

**Qué decir en la entrevista:**
"Elegí una arquitectura MPA con colocación por módulo y bounded contexts. Cada carpeta es una URL, cada módulo trae sus propios archivos, y separé `tienda/` de `admin/` como contextos distintos. Esto reduce conflictos de merge en equipo y prepara el proyecto para proteger el panel con autenticación en el futuro."

**Límite honesto (muestra madurez):**
"Una MPA sin framework es ideal para un sitio de contenido y comercio simple. Si el proyecto necesitara interacciones complejas en tiempo real o estado compartido entre muchas vistas, pasaría a una SPA con React, Vue o similar."

---

# 5. PREGUNTAS TÉCNICAS

---

## Preguntas técnicas frecuentes en una entrevista sobre este proyecto

A continuación presento preguntas que podrían hacerte en una entrevista sobre Lumina, con la respuesta recomendada, la evidencia en el código y un límite honesto que puedes mencionar para demostrar madurez.

---

### 1. ¿Cómo se inyectan el header y el footer en cada página sin repetir código?

**Respuesta recomendada:**
Se creó una función `renderPartial(selector, name)` en `src/js/ui.js` que usa `fetch()` para traer el HTML del header y del footer desde archivos externos y los inyecta en cada página mediante `innerHTML`. Cada página solo declara contenedores vacíos `<header id="header"></header>` y `<footer id="footer"></footer>`. Como no hay servidor que haga includes del lado del servidor, el navegador resuelve el include con `fetch()`.

**Evidencia:**
- `src/js/ui.js:109-122` — función `renderPartial` que hace `fetch()` y asigna `container.innerHTML`.
- `src/js/ui.js:6-10` — cálculo de `APP_BASE` desde `document.currentScript.src` para resolver rutas relativas.
- `src/index.html:32` y `src/index.html:50` — contenedores vacíos del header y footer.

**Límite honesto que puedes mencionar:**
"Esta solución requiere que el sitio se sirva por HTTP, porque `fetch()` está bloqueado bajo `file://`. Si el proyecto creciera a muchas páginas con más partials, pasaría a un generador de sitios estáticos (como Astro o 11ty) que resuelva los includes en tiempo de build."

---

### 2. ¿Cómo sincronizas scripts que dependen del catálogo de productos sin depender del orden de carga?

**Respuesta recomendada:**
El módulo `src/js/productos.js` carga el JSON con `top-level await`, publica los datos en `window.productos` y dispara un `CustomEvent("velas-listadas")`. Los consumidores (`carrito.js`, `favoritos.js`, etc.) se auto-registran con `{ once: true }`: si los datos ya están, inicializan inmediatamente; si no, escuchan el evento.

**Evidencia:**
- `src/js/productos.js:19-23` — `window.dispatchEvent(new CustomEvent("velas-listadas"))`.
- `src/js/carrito.js:78-82` — `if (window.velas) { initCarrito(); } else { window.addEventListener("velas-listadas", initCarrito, { once: true }); }`.

**Límite honesto que puedes mencionar:**
"Este event-bus es una solución ligera para un proyecto sin build. Con más dependencias entre scripts, migraría a módulos ES con importación directa en lugar de depender de `window` y eventos personalizados."

---

### 3. ¿Por qué cargas el catálogo en un solo módulo en lugar de hacerlo desde cada página?

**Respuesta recomendada:**
Existe una sola capa de datos, `src/js/productos.js`, que carga el JSON una sola vez por visita, lo exporta como fuente de verdad (`export const productos`) y lo publica en `window.productos` para scripts clásicos. Así evito que cada página haga su propio `fetch` y garantizo que todos consuman los mismos datos.

**Evidencia:**
- `src/js/productos.js:1-2` — `await fetch(...)`, `export const productos = await response.json()`.
- `src/tienda/catalogo/catalogo.js:9` — `import { productos } from "../../js/productos.js"`.

**Límite honesto que puedes mencionar:**
"Si el catálogo creciera a miles de productos, cargarlo todo de entrada no escalaría. Pasaría a cargar por páginas o por demanda mediante la API del backend (Fase 2)."

---

### 4. ¿Cómo logras que los mismos scripts funcionen desde páginas a distinto nivel de carpeta?

**Respuesta recomendada:**
Cada script calcula su ruta base a partir de su propia URL —`document.currentScript.src` en scripts clásicos y `import.meta.url` en módulos ES— y deriva URLs absolutas desde ahí. Así el mismo JavaScript funciona igual desde `src/index.html`, `src/tienda/carrito/index.html` o `src/tienda/catalogo/producto/index.html`.

**Evidencia:**
- `src/js/carrito.js:20-23` — `new URL("../tienda/carrito/index.html", new URL(".", document.currentScript.src).href)`.
- `src/js/ui.js:6-12` — `APP_BASE` calculado desde `document.currentScript.src`.

**Límite honesto que puedes mencionar:**
"Esta técnica resuelve la portabilidad en un sitio estático sin enrutador. Con un framework como React Router o Next.js, las rutas se gestionarían desde el enrutador y no necesitaría este cálculo manual."

---

### 5. ¿Cómo renderizas el detalle de muchos productos o artículos sin crear un archivo HTML por cada uno?

**Respuesta recomendada:**
Uso una sola página plantilla (por ejemplo `src/tienda/catalogo/producto/index.html`) que lee el identificador de la URL con `URLSearchParams` (`?slug=`), resuelve el contenido contra el JSON y renderiza dinámicamente. Tiene tres estados: sin slug, slug inexistente y slug válido.

**Evidencia:**
- `src/tienda/blog/articulo/articulo.js:10-12` — lectura de `?slug=` con `URLSearchParams`.
- `src/tienda/blog/articulo/articulo.js:70-93` — función `init()` con los tres estados.

**Límite honesto que puedes mencionar:**
"Esta solución es ideal para catálogos pequeños a medianos. Para miles de productos con SEO avanzado y URLs pre-renderizadas, evaluaría un generador de sitios estáticos o enrutamiento del lado del servidor."

---

### 6. ¿Cómo evitas que la home parpadee o quede en blanco al inyectar 6 secciones por `fetch()`?

**Respuesta recomendada:**
Uso el truco clásico `loadCSS` en el `<head>` de `src/index.html`: `<link rel="preload" href="..." as="style" onload="this.rel='stylesheet'>`. Así el navegador descarga el CSS con prioridad alta sin bloquear el render, y al terminar la descarga lo aplica como stylesheet. Además, `injectStyles` en `ui.js` deduplica por URL absoluta para no cargar el mismo CSS dos veces.

**Evidencia:**
- `src/index.html:19-27` — preloads de CSS en el `<head>`.
- `src/js/ui.js:49-66` — `injectStyles` con deduplicación por URL.

**Límite honesto que puedes mencionar:**
"El preload optimiza la carga inicial. Si la home creciera a muchas más secciones, dividiría el CSS crítico del no crítico y cargaría el resto de forma asíncrona, o usaría un framework con CSS-in-JS y code splitting automático."

---

### 7. ¿Cómo manejas los datos del carrito y favoritos guardados en `localStorage`?

**Respuesta recomendada:**
No confío ciegamente en `localStorage`. Al cargar, valido y normalizo: verifico que sea un array, que cada producto exista en el catálogo, que la cantidad sea entera y positiva, y aplico un tope máximo (99). Si algo falla (JSON roto, formato inesperado), devuelvo un array vacío y la página renderiza normalmente.

**Evidencia:**
- `src/js/carrito.js:40-55` — filtrado con `velas.some`, `Number.isInteger` y `Math.min(99, ...)`.

**Límite honesto que puedes mencionar:**
"`localStorage` es temporal para la Fase 1. En la Fase 2, el carrito y los favoritos pasarán a la API del backend con autenticación, y `localStorage` dejará de ser la fuente de verdad."

---

### 8. ¿Cómo implementaste el carrusel infinito sin librerías externas?

**Respuesta recomendada:**
Con JavaScript nativo en `src/componentes/carrusel/carrusel.js`: loop infinito duplicando la pista y midiendo el ciclo con `offsetLeft`, wrap del scroll al completar un ciclo, distinción de drag vs click con `WeakMap` (si el dedo se movió más de 6px, no navega), autoplay respetuoso que se pausa en hover y no corre con `prefers-reduced-motion`, e idempotencia con un flag `dataset.carruselListo` para evitar listeners duplicados.

**Evidencia:**
- `src/componentes/carrusel/carrusel.js:100-104` — idempotencia.
- `src/componentes/carrusel/carrusel.js:112-156` — drag vs click.
- `src/componentes/carrusel/carrusel.js:164+` — autoplay con `prefers-reduced-motion`.
- `src/componentes/carrusel/carrusel.js:223-235` — loop infinito.

**Límite honesto que puedes mencionar:**
"Para un carrusel simple esto es suficiente. Si necesitara características avanzadas (paginación por puntos, touch multi-dedo, lazy loading), evaluaría una librería especializada o un componente de un framework de UI."

---

### 9. ¿Por qué guardas Bootstrap en el repo en lugar de usar un CDN?

**Respuesta recomendada:**
Descargué `css/bootstrap.min.css` y `js/bootstrap.bundle.min.js` del CDN de jsDelivr y los guardé dentro del repositorio. Así el sitio abre sin internet, no se rompe si el CDN cae o cambia, y el equipo no depende de un tercero para servir la misma versión. También se eliminó la línea `sourceMappingURL` para evitar errores de archivo inexistente en consola.

**Evidencia:**
- `src/css/bootstrap.min.css` y `src/js/bootstrap.bundle.min.js` están en el repo.
- `src/index.html:12-13` — rutas relativas `./css/bootstrap.min.css`.

**Límite honesto que puedes mencionar:**
"Guardar librerías en el repo aumenta el tamaño del repositorio y requiere actualizaciones manuales. En un proyecto más grande, usaría npm y un build tool para gestionar dependencias y hacer tree-shaking."

---

### 10. ¿Por qué elegiste una arquitectura MPA con colocación por módulo y bounded contexts?

**Respuesta recomendada:**
El proyecto es una aplicación multipágina (MPA) donde cada carpeta es una URL (file-based routing). Cada módulo trae su propio HTML, CSS y JS juntos en la misma carpeta (colocación). Además, `tienda/` (público) y `admin/` (interno) son contextos separados con reglas distintas.

**Evidencia:**
- `docs/DESARROLLO.md:108-165` — estructura de carpetas.
- `docs/DESARROLLO.md:196-275` — los tres patrones (MPA, colocación, bounded contexts).
- `src/tienda/` y `src/admin/` están al mismo nivel bajo `src/`.

**Límite honesto que puedes mencionar:**
"Una MPA sin framework es ideal para un sitio de contenido y comercio simple. Si necesitara interacciones complejas en tiempo real o estado compartido entre muchas vistas, pasaría a una SPA con React, Vue o similar."

---

### 11. ¿Cómo se conecta el proyecto al backend en la Fase 2?

**Respuesta recomendada:**
El proyecto ya tiene una capa de API en `src/api/` con `client.js` (funciones genéricas `apiGet/Post/Put/Delete`, `API_BASE_URL` sobreescribible), `endpoints.js` (rutas centralizadas), `adapters.js` (mapeo backend ↔ front), `authGuard.js` (protección por rol) y servicios por dominio. Está diseñado para reemplazar `localStorage` por llamadas REST (`GET /api/productos`, `POST /api/pedidos`, etc.) sin tocar el resto del frontend.

**Evidencia:**
- `src/api/client.js` — cliente HTTP base con `API_BASE_URL` y `ApiError`.
- `src/api/endpoints.js` — rutas del backend centralizadas.
- `INTEGRACION_API.md` — plan de integración con fases 0 a 5.

**Límite honesto que puedes mencionar:**
"Todavía falta completar la integración end-to-end: el backend necesita terminar el Rol D (controladores y DTOs de salida) para que el front compile y se pueda hacer el smoke test completo."

---

### 12. ¿Qué herramientas y convenciones usa el equipo para trabajar ordenadamente?

**Respuesta recomendada:**
Cada integrante trabaja en su propia página asignada ("una persona, una página") para evitar conflictos de merge. Solo seis archivos son compartidos y requieren coordinación (`css/main.css`, `css/components.css`, `js/ui.js`, `js/main.js`, `js/carrito.js`, `js/auth.js`). El flujo es por Pull Requests hacia `main` con code review. Las ramas se nombran `nombre-integrante/feature-o-pagina` y los commits usan prefijos (`feat:`, `fix:`, `docs:`, etc.). La indentación es de 2 espacios (`.editorconfig`) y las carpetas/rutas van en español en kebab-case.

**Evidencia:**
- `docs/DESARROLLO.md:19-24` — reglas de "una persona, una página" y archivos compartidos.
- `docs/DESARROLLO.md:844-871` — flujo diario de Git.
- `docs/DESARROLLO.md:874-950` — ramas y prefijos de commits.

**Límite honesto que puedes mencionar:**
"Si todos editan los archivos compartidos al mismo tiempo, los merges chocarán. Por eso se coordina en el chat antes de tocarlos y quien ya los esté editando avisa cuando termina."

---

> **Nota:** Este es el punto 5 de 5 del onboarding de la plataforma Lumina. Con este documento tienes cubierto: qué es el proyecto, qué problema resuelve, su estructura y arquitectura, cómo defenderlo en una entrevista, las decisiones técnicas y sus razones, y las preguntas técnicas más probables con sus respuestas.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

---

Esta sección es para que completes con tu experiencia personal en el proyecto. Copia el siguiente bloque, reemplaza los corchetes `[...]` con tu información y úsalo en tu portafolio, CV o entrevista.

## Mi rol en el proyecto

**Nombre:** `[Tu nombre completo]`  
**Rol / encargo:** `[por ejemplo: Rol A — Bases de integración front–backend; Página asignada: Nosotros]`  
**Período:** `[mes año] – [mes año]`  
**Equipo:** `[cantidad] integrantes`  
**Metodología:** Una persona, una página. Flujo por Pull Requests con code review hacia `main`.

### Qué hice (responsabilidades)

- `[ ]` Página asignada: `tienda/<mi-pagina>/` — HTML, CSS y JS propios de esa página.
- `[ ]` Archivos compartidos editados (con coordinación del equipo): `js/ui.js`, `js/main.js`, `css/main.css`, etc.
- `[ ]` Integración con backend: `src/api/client.js`, `src/api/endpoints.js`, `src/api/adapters.js`, `src/api/authGuard.js`, `src/api/services/usuarios.service.js`.
- `[ ]` Conecté vistas de login y registro al backend (`POST /api/login`, `POST /api/registro`).
- `[ ]` Implementé `requireAuth(rolesPermitidos)` para proteger vistas del panel de administración.
- `[ ]` Abrí Pull Requests, resolví conflictos de merge e hice code review a los compañeros.

### Archivos principales que toqué

| Archivo | Qué hice |
|---|---|
| `src/tienda/<mi-pagina>/index.html` | Estructura de mi página asignada |
| `src/tienda/<mi-pagina>/<mi-pagina>.css` | Estilos propios de mi página |
| `src/tienda/<mi-pagina>/<mi-pagina>.js` | Lógica de JavaScript de mi página |
| `src/js/main.js` | Header, menú, estado de sesión, logout (archivo compartido) |
| `src/api/client.js` | Cliente HTTP base y manejo de errores `ApiError` |
| `src/api/endpoints.js` | Rutas del backend centralizadas |
| `src/api/authGuard.js` | Protección de vistas por rol (`requireAuth`) |

> Reemplaza la tabla con los archivos que realmente editaste. Si no tocaste `src/api/`, elimina esas filas.

---

## Aprendizajes técnicos

### 1. Arquitectura sin framework
Aprendí a construir una aplicación multipágina (MPA) sin React, Vue ni Angular. Cada página es un HTML independiente, las rutas salen de las carpetas (file-based routing) y el CSS/JS de cada módulo vive junto a su HTML (colocación). Esto me dio una base sólida para entender cómo funcionan frameworks como Next.js, Astro o SvelteKit cuando los use en el futuro.

### 2. Partials por `fetch()`
Implementé la inyección de header y footer mediante `fetch()` porque no teníamos backend que hiciera includes del lado del servidor. Entendí el principio DRY (Don't Repeat Yourself): editar un archivo actualiza todo el sitio, y el sitio debe servirse por HTTP porque `fetch()` falla con `file://`.

### 3. Sincronización de scripts con event-bus hecho a mano
Creé un mini event-bus con `CustomEvent` para que el módulo de datos (`productos.js`) avise a los consumidores (`carrito.js`, `favoritos.js`) cuando el catálogo está listo, sin depender del orden de los `<script>` en el HTML.

### 4. Validación de `localStorage` como entrada no confiable
Aprendí que `localStorage` es editable por el usuario y nunca debe usarse tal cual. Validé y normalicé los datos del carrito: verificar array, existencia del producto en el catálogo, cantidad entera y positiva, tope máximo.

### 5. Manejo de estado de sesión y autenticación
Implementé login y registro contra una API REST con JWT, guardando `token` y `usuarioActivo` en `localStorage`, protegiendo rutas con `authGuard` y redirigiendo según el rol (`ADMIN`/`STAFF` vs `CUSTOMER`).

### 6. Git en equipo
Aprendí a trabajar con ramas (`nombre-integrante/feature-o-pagina`), prefijos de commit (`feat:`, `fix:`, `docs:`), Pull Requests, code review y resolución de conflictos de merge. La regla de "una persona, una página" redujo drásticamente los conflictos.

---

## Aprendizajes de trabajo en equipo (soft skills)

- **Comunicación antes de editar archivos compartidos:** Si necesito tocar `main.css`, `ui.js` o `carrito.js`, aviso en el chat y espero el visto bueno. Nunca edito la página de otro compañero sin preguntar.
- **Code review como herramienta de aprendizaje:** Revisar el código de los compañeros y que me revisen a mí me ayudó a detectar errores y aprender patrones mejores.
- **Documentar decisiones:** Escribir `README.md`, `DESARROLLO.md` y este `ONBOARDING.md` hace que el proyecto sea mantenible y que nuevos integrantes se integren rápido.
- **Límites honestos:** Reconocer qué no sé o qué se puede mejorar (por ejemplo, que el carrusel sin librería tiene un límite de funcionalidades) demuestra madurez técnica.

---

## Qué haría diferente ahora (madurez técnica)

- `[ ]` Migraría de `localStorage` a una API real con backend y base de datos para persistencia entre sesiones y dispositivos.
- `[ ]` Usaría un gestor de paquetes (npm) y un build tool (Vite, Webpack) en lugar de archivos sueltos, para poder hacer tree-shaking y manejo de dependencias.
- `[ ]` Agregaría pruebas automatizadas (unitarias e integración) con Jest o Vitest.
- `[ ]` Reemplazaría el event-bus hecho a mano por importación directa de módulos ES en una arquitectura más grande.
- `[ ]` Implementaría un enrutador del lado del cliente si el proyecto necesitara interacciones complejas y estado compartido entre muchas vistas.

---

## Guion sugerido para hablar de mi rol en una entrevista

> "En el proyecto Lumina mi rol fue `[tu rol, ej. Rol A — bases de integración front–backend]`. Fui responsable de `[tu página asignada]` y también de construir la capa de API del frontend: `client.js`, `endpoints.js`, `adapters.js`, `authGuard.js` y el servicio de usuarios. Conecté login y registro al backend con JWT, protegí vistas del panel de administración según el rol del usuario y seguí el flujo de trabajo del equipo: cada persona en su propia página, ramas por integrante, Pull Requests con code review y commits con prefijos técnicos.
>
> Aprendí a construir una MPA sin framework, aplicar principios DRY con partials por `fetch()`, sincronizar scripts con un event-bus hecho a mano, tratar `localStorage` como entrada no confiable y trabajar en equipo con Git y ramas. Si tuviera que hacerlo hoy, añadiría pruebas automatizadas, usaría un build tool y pasaría el carrito y los pedidos a una API real con backend."

---

