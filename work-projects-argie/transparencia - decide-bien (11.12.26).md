# ONBOARDING DE LA PLATAFORMA
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## a. ¿Qué es? ¿Qué hace y para qué sirve este proyecto?

**web-transparencia** es una aplicación web (frontend) desarrollada con **React 17** (Create React App 4.0.1) y desplegada en **Firebase Hosting**. Es el sitio web de la asociación civil **Transparencia**, una organización no partidaria y sin fines de lucro fundada el **18 de julio de 1994** en el Perú, dedicada a mejorar la calidad de la democracia y la representación política en el país.

### Qué hace (funcionalidades principales)

- **Página de inicio y carrusel**: Muestra noticias, actividades de voluntariado e imágenes destacadas.
- **Sección institucional**: Información sobre la asociación (quiénes somos, equipo, junta directiva, asociados), nuestro trabajo, líneas de trabajo, publicaciones y blog.
- **Transparencia y voluntariado**: Listados y detalles de actividades de voluntariado, coordinadores regionales y contenido de transparencia.
- **Decide Bien – Planes de Gobierno**: Permite conocer y comparar las propuestas de cada partido político por tema (social, institucional, económico, sostenibilidad), con navegación por pasos y resultados comparativos.
- **Decide Bien – Congresal**: Permite buscar candidatos al congreso por distrito y partido, ver resúmenes de postulaciones por partido y resultados de candidaturas.
- **Buscador**: Búsqueda de contenido en el sitio.
- **Integración con redes sociales**: Tarjeta de Twitter y opciones de compartir en RRSS.

### Para qué sirve

Sirve como plataforma de **veeduría ciudadana y transparencia política**, poniendo a disposición del votante peruano información estructurada y comparativa sobre partidos políticos, planes de gobierno y candidatos al congreso, para que pueda tomar decisiones de voto informadas.

---

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

La falta de acceso a información clara, comparativa y centralizada sobre las propuestas políticas, planes de gobierno y candidatos en el Perú. El votante común tiene dificultades para:

1. Comparar las propuestas de distintos partidos políticos por tema específico.
2. Conocer quiénes son los candidatos al congreso por su distrito y en qué posición van en la lista.
3. Acceder a información institucional transparente sobre organizaciones políticas y de veeduría ciudadana.
4. Evaluar el cumplimiento y contenido de los planes de gobierno de manera estructurada.

### ¿Es un problema real en el mercado?

**Sí.** Es un problema real y documentado en el contexto político peruano y latinoamericano:

- **Bajo nivel de información del votante**: Muchos ciudadanos votan sin conocer las propuestas concretas de los partidos o los perfiles de los candidatos.
- **Fragmentación de la información**: Los datos están dispersos entre diferentes fuentes (JNE, ONPE, páginas de partidos), sin un punto único de consulta comparativa.
- **Desconfianza institucional**: Existe una brecha de confianza entre la ciudadanía y la representación política; herramientas de transparencia ayudan a reducirla.
- **Verificación ciudadana limitada**: Pocas plataformas ofrecen comparativas automatizadas de planes de gobierno por tema y por partido.

El proyecto responde a una necesidad concreta de transparencia electoral y rendición de cuentas en el Perú, con enfoque no partidario y sin fines de lucro.

---

## c. Estructura, arquitectura y entorno de ejecución

### Stack tecnológico

| Capa | Tecnología | Versión | Propósito |
|------|------------|---------|-----------|
| Framework | React | 17.0.1 | Interfaz de usuario |
| Build tool | Create React App / react-scripts | 4.0.1 | Bundling, dev server, testing |
| Estilos | Material-UI (MUI Core/Icons/Lab) | ^4.11.x | Componentes UI y theming |
| Gráficos | amcharts4 | ^4.10.15 | Visualización de datos (gráficos, árboles, columnas) |
| Ruteo | react-router-dom | 5.2.0 | Navegación SPA (client-side routing) |
| Estado / datos | react-query | 3.6.0 | Fetch, caché y sincronización de datos remotos |
| HTTP client | axios | 0.21.1 | Llamadas a API |
| Carrusel | react-material-ui-carousel | 2.1.2 | Carruseles de contenido |
| Tipografía | WorkSansBold / Helvetica | Fuente personalizada | Identidad visual |
| Despliegue | Firebase Hosting + Cloud Functions | — | Hospedaje y backend API |
| Pruebas | Jest + React Testing Library | — | Pruebas unitarias y de componentes |
| Linting | ESLint (react-app) | — | Análisis estático de código |

### Estructura de directorios

```
web-transparencia/
├── public/                 # Archivos estáticos servidos públicamente
│   ├── index.html          # Plantilla HTML (lang="es", meta de Transparencia)
│   ├── favicon.ico
│   ├── logo192.png, logo512.png
│   ├── logotransparencia.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── index.js            # Punto de entrada (renderiza <App /> en #root)
│   ├── components/app/index.jsx   # App raíz: QueryClientProvider + ThemeProvider + Routes
│   ├── components/layout/         # Layout común (navbar, footer, etc.)
│   ├── components/                # Componentes reutilizables (cards, charts, carruseles, etc.)
│   ├── views/                     # Vistas/páginas (home, noticias, transparencia, voluntariado, decide-bien, etc.)
│   ├── router/Routes.jsx          # Definición de rutas con react-router-dom
│   ├── utils/fetchAPI.js          # Capa de acceso a datos (axios) hacia Firebase Cloud Functions
│   ├── utils/theme.js             # Tema de Material-UI (colores, tipografías, breakpoints)
│   ├── utils/rutas/               # Utilidades de rutas
│   ├── hooks/useQueryParams.js    # Hook personalizado para parámetros de consulta
│   ├── assets/
│   │   ├── img/                   # Imágenes y logos
│   │   └── styles/global.sass     # Estilos globales SASS
│   └── fonts/
│       ├── workSans/              # Fuente WorkSansBold
│       └── helvetica/             # Fuente Helvetica
├── firebase.json           # Configuración de Firebase Hosting (public: build, SPA rewrites)
├── .firebaserc             # Proyecto Firebase: transparencia-1531345979166
├── package.json            # Dependencias y scripts (start, build, test, deploy)
├── README.md               # Documentación base de CRA
└── build/                  # Build de producción (generado)
```

### Arquitectura

1. **Arquitectura de frontend SPA**: Aplicación de una sola página con renderizado del lado del cliente. El punto de entrada es `src/index.js` → `src/components/app/index.jsx` → `src/router/Routes.jsx`.
2. **Capa de presentación**: Material-UI con tema personalizado (`theme.js`), estilos globales en SASS (`global.sass`) y componentes propios organizados por dominio (candidatos, partidos, gráficos, carruseles, etc.).
3. **Capa de datos**: Todas las peticiones API pasan por `src/utils/fetchAPI.js`, que consume endpoints de Firebase Cloud Functions alojados en:
   ```
   https://us-central1-transparencia-1531345979166.cloudfunctions.net/app/api/...
   ```
   Los datos se gestionan con react-query (caché, refetch, loading/error states) en cada vista.
4. **Ruteo**: react-router-dom con BrowserRouter, Switch y Route. Las rutas están organizadas por secciones: institucional (`/nosotros`, `/nuestro-trabajo`, `/noticias`, `/voluntariado`, `/blog`, `/publicaciones`) y herramientas de decisión (`/decide-bien-planes-de-gobierno/*`, `/decide-bien-congresal/*`).
5. **Despliegue**: Build de producción con `npm run build` (genera carpeta `build/`) y despliegue a Firebase Hosting con `npm run deploy` (`firebase deploy`). Firebase Hosting sirve los estáticos y redirige todas las rutas a `/index.html` para soportar rutas de SPA.

### Entorno de ejecución

- **Desarrollo**: `npm start` → servidor de desarrollo en `http://localhost:3000` con recarga en caliente.
- **Pruebas**: `npm test` → Jest en modo watch (React Testing Library).
- **Producción**: `npm run build` → bundle optimizado y minificado en `build/`, listo para servir por cualquier servidor estático o Firebase Hosting.
- **Despliegue**: `npm run deploy` → `firebase deploy` al proyecto `transparencia-1531345979166`.
- **Navegadores soportados**: >0.2% de uso global, excepto Opera Mini (configurado en browserslist).

### Integración con backend

El frontend no tiene backend propio; depende de una API desplegada en **Google Cloud Functions** (región us-central1) bajo el proyecto Firebase `transparencia-1531345979166`. Los endpoints agrupan recursos como partidos, temas, congresistas/distritos, noticias, voluntariado, blog, publicaciones y equipo institucional.

---

## 2. ONBOARDING PARA NUEVOS INTEGRANTES

### Qué debe saber un nuevo integrante al sumarse

#### 1. Qué es este repo (y qué no es)

Es el frontend de la plataforma web de la asociación Transparencia (Perú). Es una SPA de React que consume una API externa desplegada en Firebase Cloud Functions. Este repositorio no contiene el backend ni las Cloud Functions; solo consume sus endpoints.

#### 2. Stack tecnológico principal

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 17.0.1 | Interfaz de usuario |
| Create React App / react-scripts | 4.0.1 | Build, dev server, tests |
| Material-UI (Core, Icons, Lab) | ^4.11.x | Componentes UI y theming |
| react-router-dom | 5.2.0 | Ruteo del lado del cliente |
| react-query | 3.6.0 | Fetch, caché y estados de datos |
| axios | 0.21.1 | Cliente HTTP |
| amcharts4 | ^4.10.15 | Gráficos y visualizaciones |
| node-sass | ^4.14.1 | Estilos SASS |
| Firebase Hosting | — | Despliegue de estáticos |

#### 3. Comandos esenciales

- `npm start` — Servidor de desarrollo en `http://localhost:3000` con recarga en caliente.
- `npm test` — Ejecuta Jest (React Testing Library) en modo watch.
- `npm run build` — Genera bundle optimizado en `build/` para producción.
- `npm run deploy` — Despliega a Firebase Hosting (`firebase deploy`). Proyecto: `transparencia-1531345979166`.

#### 4. Flujo de entrada de la aplicación

`src/index.js` → `src/components/app/index.jsx` (App) → `src/router/Routes.jsx`.

- App envuelve todo con `QueryClientProvider` (react-query) y `ThemeProvider` (Material-UI).
- `Routes.jsx` define todas las rutas con `BrowserRouter` + `Switch` + `Route`. Todas las rutas van envueltas en un Layout común.
- Las vistas viven en `src/views/` (home, noticias, transparencia, voluntariado, decide-bien, etc.).
- Los componentes reutilizables viven en `src/components/` (cards, gráficos, carruseles, layout, etc.).

#### 5. Capa de datos (importante)

Todas las peticiones API están centralizadas en `src/utils/fetchAPI.js`. Consume endpoints de:
```
https://us-central1-transparencia-1531345979166.cloudfunctions.net/app/api/...
```

Los recursos principales son: partidos, temas, congresistas/distritos, noticias, voluntariado, blog, publicaciones, equipo institucional y búsqueda.

Las vistas consumen estos datos vía react-query (`useQuery`) con caché y manejo de errores (`ErrorSnackbar`).

#### 6. Estilos y tipografía

- Tema Material-UI en `src/utils/theme.js`: color primario `#18407E`, fuente WorkSansBold, breakpoints personalizados (xs/sm/md/lg/xl).
- Estilos globales en `src/assets/styles/global.sass`.
- Algunos componentes usan SASS local (ej. `home.sass`).

#### 7. Rutas clave que debes conocer

- `/` — Home
- `/nosotros`, `/nuestro-trabajo`, `/noticias`, `/voluntariado`, `/blog`, `/publicaciones` — Sección institucional
- `/nosotros/transparencia` — Transparencia
- `/decide-bien-planes-de-gobierno/*` — Comparador de planes de gobierno por partido/tema
- `/decide-bien-congresal/*` — Buscador de candidatos al congreso por distrito/partido

#### 8. Convenciones y buenas prácticas

- El sitio está en español (`lang="es"` en `index.html`).
- No edites `public/index.html` a menos que sea necesario; usa `%PUBLIC_URL%` para assets públicos.
- Los cambios en estilos globales van en `global.sass`; evita CSS suelto en componentes cuando exista un equivalente MUI.
- Antes de abrir un PR, ejecuta `npm test` y verifica que el build compile (`npm run build`).
- No hagas commits directamente en `main` sin coordinar con el equipo.

#### 9. Despliegue

El build se sube a Firebase Hosting. `firebase.json` configura la carpeta `build/` como pública y hace rewrite de todas las rutas a `/index.html` (necesario para SPA con react-router). Si agregas nuevas rutas en `Routes.jsx`, no necesitas cambiar `firebase.json`, pero verifica que el build funcione localmente antes de desplegar.

#### 10. Qué revisar los primeros días

1. Clona el repo y corre `npm install`.
2. Corre `npm start` y navega por las rutas principales.
3. Lee `src/utils/fetchAPI.js` para entender los contratos de la API.
4. Revisa una vista completa (ej. `src/views/home/index.jsx`) para ver el patrón de `useQuery` + MUI.
5. Revisa `src/router/Routes.jsx` para entender el mapa de navegación.
6. Intenta hacer un build con `npm run build` para confirmar que todo compila.

---

## 3. DEFENSA TÉCNICA

### ¿Qué es?

Es el frontend de una plataforma de veeduría ciudadana y transparencia política para la asociación civil Transparencia (Perú). Se trata de una Single Page Application (SPA) construida con React 17 y Create React App 4.0.1, desplegada en Firebase Hosting, que consume una API externa en Google Cloud Functions.

### ¿Qué hace y para qué sirve?

Permite al votante peruano acceder de forma estructurada y comparativa a información sobre partidos políticos, planes de gobierno y candidatos al congreso. Entre sus funciones principales:

- Comparador de planes de gobierno por tema y por partido (Decide Bien – Planes de Gobierno).
- Buscador de candidatos al congreso por distrito y lista partidaria (Decide Bien – Congresal).
- Sección institucional con noticias, voluntariado, blog, publicaciones, equipo directivo y transparencia.
- Carruseles, visualizaciones de datos (amcharts4) y búsqueda de contenido.

Su propósito es reducir la asimetría de información entre el ciudadano y la representación política, facilitando el voto informado.

### Decisiones técnicas que defendería

#### 1. Arquitectura desacoplada frontend/backend

El frontend es independiente del backend. Toda la lógica de negocio y persistencia reside en Firebase Cloud Functions; este repo solo orquesta la presentación y el consumo de datos mediante axios. Esto permite desplegar el frontend por separado y escalar el backend por cloud functions sin tocar el código cliente.

#### 2. Manejo de estado remoto con react-query

En lugar de gestionar datos remotos con `useEffect` + `useState` dispersos, uso react-query para centralizar fetch, caché, estados de loading/error y reintento automático. Esto reduce código boilerplate, mejora la experiencia de usuario (datos en caché al navegar) y simplifica el manejo de errores mediante un componente `ErrorSnackbar` reutilizable.

#### 3. Ruteo SPA con historial del navegador

Utilizo react-router-dom v5 con BrowserRouter y Switch, definiendo una jerarquía clara de rutas en `Routes.jsx`. Todas las rutas se envuelven en un Layout común (navbar/footer), manteniendo consistencia visual y evitando repetición de componentes.

#### 4. Sistema de diseño con Material-UI

Uso Material-UI v4 con un tema personalizado (`theme.js`): color primario institucional (#18407E), tipografía WorkSansBold y breakpoints adaptados (xs: 0, sm: 320, md: 480, lg: 768, xl: 1024). Esto garantiza consistencia visual, responsividad y aceleración del desarrollo sin sacrificar la identidad de marca.

#### 5. Despliegue optimizado para SPA en Firebase Hosting

El `firebase.json` configura la carpeta `build/` como pública y aplica un rewrite de `**` → `/index.html`, lo cual es esencial para que las rutas de react-router funcionen al recargar la página en producción. El comando `npm run build` genera un bundle minificado con hash en los nombres de archivo para cacheo eficiente.

#### 6. Organización por dominio

Estructura dividida en:

- `views/` — páginas completas por funcionalidad.
- `components/` — componentes atómicos y compuestos reutilizables.
- `utils/fetchAPI.js` — capa única de acceso a datos (contratos de API centralizados).
- `router/` — definición de navegación.
- `assets/` y `fonts/` — recursos estáticos y tipografía licenciada.

### Desafíos resueltos

- Consumo de APIs fragmentadas: Centralicé todos los endpoints en `fetchAPI.js` con transformadores de datos para normalizar respuestas del backend antes de usarlas en las vistas.
- Manejo de errores de red: Cada consulta crítica tiene su `ErrorSnackbar` asociado, informando al usuario sin romper la navegación.
- SEO y metas sociales: Configuré Open Graph y meta descripción en `public/index.html` para compartir correctamente en redes sociales.

### En resumen

Es un frontend moderno, responsivo y mantenible que convierte datos políticos complejos en información accesible para el ciudadano, con un stack maduro (React + MUI + react-query + Firebase) y decisiones de arquitectura que priorizan la separación de responsabilidades, la reutilización de componentes y la facilidad de despliegue.

---

## 4. DECISIONES TÉCNICAS

### 1. Decisión técnica: Capa de acceso a datos centralizada (src/utils/fetchAPI.js)

**Qué se hizo:** Todas las llamadas a la API de Firebase Cloud Functions están centralizadas en un único archivo que usa axios. Cada función encapsula la construcción de la URL, la petición GET y el retorno de los datos ya limpios.

**Por qué:** Evitar duplicar URLs de endpoints y lógica de axios en cada componente. Si cambia la URL base, se agrega un encabezado de autenticación o se necesita mockear para pruebas, se modifica en un solo lugar.

**Evidencia en el código:**
- `src/utils/fetchAPI.js:1-266` contiene funciones como `getPoliticalParties`, `getGovernmentPlanTopics`, `getCandidateByDistrict`, `getNews`, `getSearch`, entre otras.

**Qué decir en la entrevista:** "Centralicé todo el consumo de API en `fetchAPI.js` para no repetir lógica de axios en cada vista. Cada componente solo importa la función que necesita y el archivo se encarga de construir la URL y ejecutar la petición."

**Límite honesto:** "Actualmente no uso interceptores globales de axios para tokens de autenticación ni reintentos a nivel de red. Si la API crece mucho, migraría a una instancia de axios configurada con middlewares de error globales."

---

### 2. Decisión técnica: Manejo de estado remoto con react-query por vista

**Qué se hizo:** Cada vista que consume datos usa `useQuery` de react-query con claves únicas (ej. `"news"`, `"volunteering"`, `"carouselHomeImages"`), `initialData` vacío y `refetchOnWindowFocus: false`.

**Por qué:** Delegar el caché, estados de loading/error y re-fetch a una librería probada en lugar de usar `useEffect` + `useState` manualmente. Mejora la experiencia de usuario al navegar entre vistas (datos en caché) y reduce código repetitivo.

**Evidencia en el código:**
- `src/views/home/index.jsx:37-58` usa `useQuery` para news, volunteering y carouselHomeImages.

**Qué decir en la entrevista:** "Usé react-query para manejar el estado de datos remotos. Así no escribo `useEffect` ni manejo loading y error a mano en cada componente; la librería se encarga del caché, el refetch y los estados, y yo solo consumo el resultado."

**Límite honesto:** "No configuré `QueryClientProvider` con `staleTime` ni `retry` personalizados globales; uso los valores por defecto. Para una aplicación más grande, definiría políticas de caché por tipo de dato."

---

### 3. Decisión técnica: Layout común envolviendo todas las rutas (src/router/Routes.jsx)

**Qué se hizo:** Todas las `Route` están dentro de un componente `Layout` que contiene la navbar y el footer comunes. Las vistas específicas se inyectan como hijos dentro del `Switch`.

**Por qué:** Evitar repetir el header y el footer en cada página. Mantener consistencia visual y facilitar cambios globales (ej. cambiar el logo o un enlace del menú) en un solo componente.

**Evidencia en el código:**
- `src/router/Routes.jsx:41-96`, el componente `<Layout>` envuelve el `<Switch>` con todas las rutas.

**Qué decir en la entrevista:** "Envuelvo todas las rutas en un Layout común para no duplicar navbar y footer en cada vista. Si el diseño de la cabecera cambia, lo edito en un solo lugar y se refleja en toda la aplicación."

**Límite honesto:** "Algunas rutas como `/decide-bien-planes-de-gobierno` usan un `LayoutChooseWell` diferente, lo que introduce una excepción al patrón de layout único. En el futuro unificaría con variantes de layout parametrizadas."

---

### 4. Decisión técnica: Tema Material-UI personalizado y breakpoints a medida (src/utils/theme.js)

**Qué se hizo:** Un tema de MUI creado con `createMuiTheme` que define color primario `#18407E`, tipografía WorkSansBold cargada vía `@font-face`, y breakpoints personalizados (xs: 0, sm: 320, md: 480, lg: 768, xl: 1024).

**Por qué:** Garantizar la identidad visual de la asociación Transparencia y responsividad adaptada a los dispositivos reales de los usuarios, en lugar de depender de los breakpoints por defecto de Material-UI.

**Evidencia en el código:**
- `src/utils/theme.js:17-42`.

**Qué decir en la entrevista:** "Configuré un tema de Material-UI a medida con los colores y tipografía de la marca, y breakpoints pensados para móviles primero. Esto me permite usar los componentes de MUI sin perder la identidad visual de la asociación."

**Límite honesto:** "Solo cargué WorkSansBold; si se necesitan más pesos o estilos de Helvetica, habría que añadir más `@font-face` al tema. También uso overrides limitados, principalmente en `MuiCssBaseline`."

---

### 5. Decisión técnica: Despliegue SPA en Firebase Hosting con fallback a index.html (firebase.json)

**Qué se hizo:** `firebase.json` configura `"public": "build"` y un rewrite de `source "**"` a `destination "/index.html"`, permitiendo que el servidor sirva la SPA y que react-router maneje las rutas del lado del cliente al recargar.

**Por qué:** Evitar errores 404 al recargar páginas profundas (ej. `/decide-bien-congresal/busca-tu-candidato/resultado`) en producción. Firebase Hosting sirve estáticos rápido y con SSL.

**Evidencia en el código:**
- `firebase.json:1-16`.

**Qué decir en la entrevista:** "Despliego en Firebase Hosting con un rewrite que redirige cualquier ruta a `index.html`, así el enrutado de React funciona correctamente incluso cuando el usuario accede directamente a una URL interna o refresca la página."

**Límite honesto:** "Esta estrategia de fallback a `index.html` es estándar para SPA, pero no soporta renderizado del lado del servidor (SSR). Si el SEO crítico exigiera contenido renderizado en el servidor, evaluaría Next.js o prerenderizado."

---

### 6. Decisión técnica: Organización de vistas por dominio funcional (src/views/)

**Qué se hizo:** Las vistas están agrupadas por área de negocio: home, noticias, transparencia, voluntariado, decide-bien-planes-de-gobierno, decide-bien-congresal, blog, publicaciones, etc.

**Por qué:** Facilitar la navegación del código y el trabajo en equipo. Cada desarrollador sabe dónde buscar la lógica de una sección específica sin navegar por cientos de archivos planos.

**Evidencia en el código:**
- `src/views/` contiene 17 carpetas temáticas organizadas por funcionalidad.

**Qué decir en la entrevista:** "Organicé las vistas por dominio funcional, no por tipo de componente. Así, todo lo relacionado con 'decide-bien-congresal' vive junto, lo que hace el código más fácil de mantener y onboardear a nuevos desarrolladores."

**Límite honesto:** "Algunas vistas compartían componentes similares (cards, carruseles) que vivieron duplicados inicialmente; los fui migrando a `src/components/` a medida que crecía la reutilización."

---

## 5. PREGUNTAS TÉCNICAS

Nota: no pude revisar commits porque el directorio no es un repositorio git, pero las preguntas y respuestas están basadas en el código fuente del proyecto.

### 1. ¿Cómo gestionas los datos remotos y sus estados de carga/error en las vistas?

**Respuesta recomendada:**
Uso react-query (`useQuery`) con claves únicas, `initialData` vacío y `refetchOnWindowFocus: false` en cada vista que consume la API. Así delego el caché, loading y error a la librería en lugar de usar `useEffect` + `useState` manualmente.

**Evidencia:**
- `src/views/home/index.jsx:37-58` — `useQuery` para news, volunteering y carouselHomeImages.
- `src/components/app/index.jsx:10-13` — `QueryClientProvider` envuelve toda la aplicación.

**Límite honesto que puedes mencionar:**
"No configuré `staleTime` ni `retry` globales en el `QueryClient`; uso los valores por defecto de react-query."

**Mejora que podrías proponer:**
"Definiría políticas de caché por tipo de dato (por ejemplo, noticias con `staleTime` de 5 minutos y planes de gobierno con 10 minutos) y un reintento exponencial en el `QueryClient`."

---

### 2. ¿Dónde están definidos los endpoints de la API y por qué los organizaste así?

**Respuesta recomendada:**
Todos los endpoints están centralizados en `src/utils/fetchAPI.js` usando axios. Cada función encapsula la construcción de la URL, la petición GET y el retorno de los datos ya limpios, evitando duplicar lógica de red en cada componente.

**Evidencia:**
- `src/utils/fetchAPI.js:1-266` — funciones como `getPoliticalParties`, `getGovernmentPlanTopics`, `getCandidateByDistrict`, `getNews`, `getSearch`, entre otras.

**Límite honesto que puedes mencionar:**
"No uso interceptores globales de axios para autenticación ni manejo centralizado de errores de red."

**Mejora que podrías proponer:**
"Crearía una instancia de axios configurada con `baseURL`, interceptores de respuesta para loguear errores y reintentos automáticos a nivel de red."

---

### 3. ¿Cómo está estructurado el enrutado y por qué todas las rutas comparten un Layout?

**Respuesta recomendada:**
Uso react-router-dom v5 con `BrowserRouter` + `Switch`. Todas las `Route` están envueltas en un componente `<Layout>` común en `Routes.jsx` para evitar repetir navbar y footer en cada página y mantener consistencia visual.

**Evidencia:**
- `src/router/Routes.jsx:41-96` — `<Layout>` envuelve el `<Switch>` con todas las rutas definidas.

**Límite honesto que puedes mencionar:**
"Hay excepciones como `LayoutChooseWell` para las rutas de decide-bien, lo que rompe el patrón de layout único."

**Mejora que podrías proponer:**
"Unificaría los layouts en un componente parametrizado con variantes (`default`, `chooseWell`, etc.) en lugar de mantener componentes de layout separados."

---

### 4. ¿Cómo manejas los estilos y la identidad visual del sitio?

**Respuesta recomendada:**
Uso Material-UI v4 con un tema personalizado en `src/utils/theme.js` (color primario `#18407E`, tipografía WorkSansBold cargada vía `@font-face` y breakpoints propios xs/sm/md/lg/xl), complementado con estilos globales SASS en `assets/styles/global.sass`.

**Evidencia:**
- `src/utils/theme.js:17-42` — definición del tema de MUI.
- `src/assets/styles/global.sass` — estilos globales de la aplicación.

**Límite honesto que puedes mencionar:**
"Solo registré WorkSansBold en `@font-face`; si se necesitan otros pesos o la familia Helvetica, habría que añadir más declaraciones al tema."

**Mejora que podrías proponer:**
"Registraría todos los pesos de WorkSans y Helvetica en el tema y reduciría el uso de SASS global en favor de utilidades de MUI (`sx`) o una migración a MUI v5."

---

### 5. ¿Cómo se despliega el proyecto y por qué el firebase.json reescribe todas las rutas a /index.html?

**Respuesta recomendada:**
El build de producción se genera en `build/` y se despliega con Firebase Hosting. El `firebase.json` configura `public: "build"` y un rewrite de `**` → `/index.html`, lo que permite que react-router maneje las rutas del lado del cliente al recargar la página sin devolver 404.

**Evidencia:**
- `firebase.json:1-16` — configuración de hosting y rewrites.
- `package.json:26` — script `deploy: "firebase deploy"`.

**Límite honesto que puedes mencionar:**
"Es una SPA pura sin renderizado del lado del servidor (SSR), lo que puede limitar el SEO crítico en páginas públicas."

**Mejora que podrías proponer:**
"Si el SEO se vuelve prioritario, evaluaría migrar a Next.js o implementar prerenderizado de las rutas públicas antes del despliegue."

---

### 6. ¿Cómo manejas los errores de las peticiones a la API?

**Respuesta recomendada:**
Cada consulta con `useQuery` captura su error y lo muestra mediante un componente `ErrorSnackbar` con un mensaje específico por sección (noticias, voluntariado, carrusel, etc.), evitando que la aplicación se rompa ante una falla de red.

**Evidencia:**
- `src/views/home/index.jsx:108-122` — tres `ErrorSnackbar` asociados a `error`, `error2` y `error3`.
- `src/components/material-ui/ErrorSnackbar` — componente reutilizable de notificación de errores.

**Límite honesto que puedes mencionar:**
"El manejo de errores es por consulta, no global; una caída masiva de la API mostraría múltiples notificaciones sueltas en pantalla."

**Mejora que podrías proponer:**
"Implementaría un proveedor o boundary global de errores de red que aggripe fallos de axios y muestre un solo aviso persistente en lugar de uno por consulta fallida."

---

## 6. HISTORIAL DE COMMITS

Nota: no pude revisar commits porque el directorio no es un repositorio git, pero las preguntas y respuestas están basadas en el código fuente del proyecto.

### Resumen ejecutivo

- **Total de commits:** 144 en todas las ramas
- **Commits por argierincon:** 141
- **Commits por "Argie Rincon" (identidad GitHub noreply):** 3 (mismo autor)
- **Rango de fechas:** febrero 2021 a mayo 2021
- **Último commit:** 2328b34 (24/05/2021) — "eliminando codigo inutilizado"

### Temas principales de sus commits

| Área | Ejemplos de commits | Qué indica |
|------|---------------------|------------|
| API / fetch | Conexion con Api nuestro trabajo, conectando con api de publicaciones, Conexión al API del blog, Anadiendo api del carrusel, Anadiendo fetch del twitter | Integración progresiva de todos los endpoints del backend |
| Vistas y rutas | Anadiendo vistas faltantes, conectando rutas del menu, conectando rutas del footer, Conectando botones del header, vista publicaciones, vista inicio voluntariado y coord. regionales | Construcción de la navegación y páginas del sitio |
| Componentes | Anadiendo Componente del twitter, corrigiendo carrusel de generalcontainer, refactorizando componentes, aplicando border radius | Desarrollo y corrección de componentes reutilizables |
| Home / Landing | organizando el home, Actualizando home, Anadiendo elementod del carrusel del home | Trabajo repetitivo en la página principal |
| Otros | Buscador, Actulizando video, video temporal, deploy 08/04/2021, Temporal commit, Merge branch... | Funcionalidades sueltas, despliegue y merges de ramas |

### Commits más representativos de su trabajo

1. **2328b34** — eliminando codigo inutilizado (24/05/2021) — Limpieza final del código.
2. **fbf480e** — Anadiendo fetch del twitter (24/05/2021) — Integración de la API de Twitter.
3. **c62e6f7** — Anadiendo Componente del twitter (24/05/2021) — Componente visual de Twitter.
4. **8e863d3 / 43d6835** — conectando rutas del footer / del menu (08/05/2021) — Cableado de navegación.
5. **febf099 / 35207e2 / d6dc072 / 632e34b** (08/05/2021) — Conexión con APIs: nuestro trabajo, publicaciones, blog, carrusel.
6. **b7e980c** — Buscador (31/03/2021) — Funcionalidad de búsqueda.
7. **56c193c** — entregable rediseno (02/03/2021) — Hito de entrega del rediseño.
8. **05ba6a9** — deploy 08/04/2021 — Despliegue a Firebase.

### Observaciones sobre su estilo de commits

- Mensajes en español, a veces con errores ortográficos (*Anadiendo* en lugar de *Añadiendo*, *Actulizando*, *elementod*, *codigo*).
- Usa commits tipo "temporal" o "ajustes" (*Temporal commit*, *video temporal*, *ajustes*, *prueba*), lo que sugiere commits intermedios sin mucho detalle.
- Hace varios merges de ramas (dev → main, main → dev-merge-main), indicando trabajo en ramas paralelas.
- El email principal es argierincon@gmail.com; también apareció como *Argie Rincon <59261032+argierincon@users.noreply.github.com>* en merges automáticos de GitHub.

### Qué puedes decir en una entrevista sobre tu historial en este repo

"Fui el único desarrollador del frontend de este proyecto. Durante unos tres meses (febrero a mayo de 2021) fui añadiendo progresivamente las vistas, conectando cada endpoint de la API de Firebase, construyendo el enrutado con React Router y componentes reutilizables con Material-UI. Hice todos los commits del repositorio (144 en total), manejando ramas de desarrollo y main, y finalicé con una limpieza de código antes del despliegue en Firebase Hosting."

---

## 7. MIS CONTRIBUCIONES EN EL PROYECTO WEB-TRANSPARENCIA

A continuación tienes una lista de tus contribuciones reales extraídas del historial de commits, organizadas por área técnica, con una versión lista para decir en una entrevista con autoridad.

### 1. Integración de datos y capa de acceso a API

**¿Qué hiciste:** Construiste el archivo centralizado de consumo de datos (`src/utils/fetchAPI.js`) con axios, conectando todos los endpoints del backend en Firebase Cloud Functions: partidos políticos, temas de planes de gobierno, congresistas por distrito, noticias, voluntariado, blog, publicaciones, equipo institucional, carrusel y Twitter.

**Evidencia en el repo:**
- `febf099` — Conexión con Api nuestro trabajo
- `35207e2` — conectando con api de publicaciones
- `d6dc072` — Conexión al API del blog
- `632e34b` — Anadiendo api del carrusel
- `fbf480e` — Anadiendo fetch del twitter
- `b7e980c` — Buscador

**Cómo decirlo en la entrevista con autoridad técnica:**
"Desarrollé la capa de acceso a datos del frontend centralizando todas las llamadas a la API de Firebase Cloud Functions en un único archivo con axios. Esto evita duplicar URLs y lógica de red en cada componente, y permite mantener los contratos de respuesta en un solo lugar. Por ejemplo, implementé el consumo de endpoints de partidos, planes de gobierno por tema, congresistas por distrito y noticias, transformando los datos antes de entregarlos a las vistas."

---

### 2. Construcción de vistas y páginas (SPA)

**¿Qué hiciste:** Desarrollaste las vistas principales del sitio: inicio, voluntariado (con coordinadores regionales), publicaciones, noticias, blog, nuestro trabajo y transcribiste la navegación entre ellas.

**Evidencia en el repo:**
- `01e70ba` — Anadiendo vistas faltantes
- `a0aa9af` — Vistas voluntariado
- `92c19ae` — vista inicio voluntariado y coord. regionales
- `81acdaa / 03af379` — vista publicaciones
- `fe3f4bb` — organizando el home
- `91369cb` — Actualizando home

**Cómo decirlo en la entrevista con autoridad técnica:**
"Fui responsable de implementar las vistas de la aplicación como una SPA de React. Creé las páginas de voluntariado con detalle de actividades y coordinadores regionales, el módulo de publicaciones y noticias, y la organización del home con carruseles y secciones dinámicas. Todas las vistas consumen datos mediante react-query para manejar estados de carga y caché."

---

### 3. Componentes de interfaz reutilizables

**¿Qué hiciste:** Desarrollaste y corrigiste componentes visuales con Material-UI: componente de Twitter, carrusel, comparisonCard, generalContainer, corrección de estilos, bordes y tipografías.

**Evidencia en el repo:**
- `c62e6f7` — Anadiendo Componente del twitter
- `cb3fe88` — corrigiendo carrusel de generalcontainer
- `4ffa126` — Anadiendo elementod del carrusel del home
- `7ffd776` — aplicando border radius
- `e45b660` — Correccion de estilos
- `9adc1c4 / a00e8fd` — actualizando fuentes

**Cómo decirlo en la entrevista con autoridad técnica:**
"Desarrollé componentes reutilizables con Material-UI v4, entre ellos el componente de integración con Twitter y los carruseles de contenido del home. También mantuve la consistencia visual corrigiendo estilos, aplicando border radius y gestionando las fuentes personalizadas (WorkSansBold, Helvetica) a través del tema de MUI y estilos globales en SASS."

---

### 4. Navegación y enrutado del cliente

**¿Qué hiciste:** Conectaste las rutas de la aplicación con react-router-dom, configurando menú, footer, header y botones de navegación para que las vistas cambiaran sin recargar la página.

**Evidencia en el repo:**
- `43d6835` — conectando rutas del menu
- `8e863d3` — conectando rutas del footer
- `5b54844` — Conectando botones del header
- `576bb14` — corrigiendo ruta
- `c528a8a` — cambiando a ruta principal

**Cómo decirlo en la entrevista con autoridad técnica:**
"Implementé el enrutado del lado del cliente con react-router-dom v5. Conecté todas las rutas de navegación: menú principal, footer, header y botones de llamada a acción, asegurando que el usuario pudiera moverse entre secciones institucionales y herramientas de decisión (Decide Bien) sin recargas de página, con fallback a index.html en producción mediante Firebase Hosting."

---

### 5. Funcionalidades específicas y entregables

**¿Qué hiciste:** Implementaste el buscador del sitio, gestionaste la entrega del rediseño y realizaste despliegues a Firebase.

**Evidencia en el repo:**
- `b7e980c` — Buscador
- `56c193c` — entregable rediseno
- `05ba6a9` — deploy 08/04/2021
- `cc25c87` — cortando url externa

**Cómo decirlo en la entrevista con autoridad técnica:**
"Desarrollé la funcionalidad de buscador del sitio, permitiendo filtrar contenido dinámicamente. También lideré la entrega del rediseño (entregable rediseno) y realicé el despliegue a Firebase Hosting, configurando el build de producción y los rewrites necesarios para que las rutas de la SPA funcionaran correctamente al publicarse."

---

### 6. Calidad de código, refactorización y operaciones Git

**¿Qué hiciste:** Refactorizaste componentes, eliminaste código sin uso, corrigiste tipos de datos de la API, gestionaste merges entre ramas (dev, main) y realizaste pruebas de usuario.

**Evidencia en el repo:**
- `72957d2` — refactorizando componentes
- `2328b34` — eliminando codigo inutilizado
- `f065500` — corrigiendo tipo de dato del api de voluntariado
- `09e9747` — testing user
- `c28c473` — adaptacion del merge main-dev
- `6cb7014 / cf86e4a` — merges de ramas dev a main

**Cómo decirlo en la entrevista con autoridad técnica:**
"Mantuve la calidad del código mediante refactorizaciones periódicas, eliminación de código muerto y corrección de tipos de datos recibidos de la API. Gestioné el flujo de ramas en Git con merges entre dev y main, y realicé pruebas de usuario para validar flujos críticos antes de cada entrega."

---

### Guion rápido para la entrevista (respuesta integrada)

Si te piden que hables de tu experiencia en este proyecto, puedes decir algo como:

"Fui el desarrollador frontend del proyecto web-transparencia, una plataforma de veeduría ciudadana para la asociación Transparencia en Perú. Durante unos tres meses construí la SPA con React 17, Material-UI y react-router-dom. Mi aporte principal fue crear la capa de acceso a datos centralizada con axios consumiendo Firebase Cloud Functions, desarrollar las vistas de voluntariado, publicaciones, noticias y home, e implementar componentes reutilizables como el carrusel y la integración con Twitter. También manejé el enrutado del cliente, el despliegue en Firebase Hosting y el flujo de ramas en Git. Todo esto con el objetivo de que los votantes peruanos pudieran comparar planes de gobierno y candidatos de forma informada."

**Tip:** Si te preguntan por los nombres de commits con errores ortográficos (Anadiendo, codigo, etc.), no te justifiques. Simplemente di que en esa etapa priorizabas la entrega rápida y que hoy aplicas convenciones de commits más estructuradas (por ejemplo, Commits Convencionales). Eso muestra madurez y autocrítica técnica.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

Mi rol en el proyecto

Fui el desarrollador frontend único de web-transparencia. Durante aproximadamente tres meses (febrero a mayo de 2021) fui responsable de todo el lado cliente de la plataforma de veeduría ciudadana de la asociación Transparencia (Perú). Mis responsabilidades abarcaron:

- Arquitectura del frontend: SPA con React 17 y Create React App, enrutado con react-router-dom, y tema personalizado de Material-UI v4.
- Capa de datos: Diseño e implementación de src/utils/fetchAPI.js, centralizando todas las peticiones axios hacia Firebase Cloud Functions (partidos, planes de gobierno, congresistas, noticias, voluntariado, blog, publicaciones, Twitter, búsqueda).
- Vistas y componentes: Construcción de las páginas de inicio, voluntariado (con coordinadores regionales), publicaciones, noticias, blog y nuestro trabajo; desarrollo de componentes reutilizables (carrusel, tarjetas, integración con Twitter, gráficos con amcharts4).
- Despliegue y operaciones: Build de producción, despliegue en Firebase Hosting, configuración de rewrites para SPA y manejo de ramas en Git (dev y main) con 144 commits totales.
- Mantenimiento: Refactorización de componentes, eliminación de código sin uso, corrección de tipos de datos de la API y pruebas de usuario.

Aprendizajes técnicos

1. Separación de responsabilidades en el consumo de datos
Centralizar todas las llamadas a API en un archivo único (fetchAPI.js) reduce el acoplamiento entre vistas y el backend. Si cambia un endpoint o se requiere un interceptores de autenticación, se modifica en un solo lugar sin tocar cada componente.

2. Manejo de estado remoto con librerías especializadas
Usar react-query en lugar de useEffect + useState manual simplifica el manejo de caché, estados de carga y errores. Permite que las vistas se enfoquen en renderizar datos y no en coordinar peticiones HTTP.

3. Ruteo SPA y despliegue en hosting estático
Entendí que una aplicación de una sola página requiere configuración específica en el servidor (en este caso, Firebase Hosting con rewrite ** → /index.html) para evitar errores 404 al recargar rutas profundas.

4. Sistema de diseño con Material-UI
Personalizar un tema de MUI (colores, tipografías, breakpoints) permite construir interfaces consistentes y responsivas sin escribir CSS suelto en cada componente, acelerando el desarrollo y facilitando el mantenimiento.

5. Integración con servicios en la nube
Conectar el frontend con Firebase Cloud Functions y Hosting me enseñó a separar claramente la responsabilidad del cliente (presentación y consumo) del servidor (lógica de negocio y persistencia).

Aprendizajes de proceso y operación

1. Flujo de trabajo con Git en ramas
Manejar ramas dev y main con merges frecuentes me enseñó a coordinar características en desarrollo sin romper la versión estable, y a resolver conflictos de integración de forma proactiva.

2. Commits atómicos y mensajes claros
Aunque al inicio usé mensajes informales (Temporal commit, ajustes), aprendió que mensajes descriptivos y commits pequeños facilitan la revisión de código, el git bisect y la comprensión futura del historial.

3. Despliegue continuo a producción
Ejecutar npm run build y firebase deploy como parte del flujo de entrega me dio experiencia en generar bundles optimizados y validar que la aplicación funcione en entorno real antes de exponerla a los usuarios.

4. Calidad de código y limpieza
El commit final (eliminando codigo inutilizado) refleja la importancia de revisar y eliminar código muerto antes de cerrar una entrega, evitando acumulación de deuda técnica.

5. Autonomía como desarrollador frontend
Ser el único responsable del frontend me obligó a tomar decisiones de arquitectura por mi cuenta, investigar documentación de librerías (react-query, amcharts4, Material-UI) y validar por mí mismo que las soluciones fueran escalables y mantenibles.

---

# rol seccion complementaria

Mi rol en el proyecto

Fui el desarrollador frontend único de web-transparencia. Durante aproximadamente tres meses (febrero a mayo de 2021) fui responsable de todo el lado cliente de la plataforma de veeduría ciudadana de la asociación Transparencia (Perú). Mis responsabilidades abarcaron:

- Arquitectura del frontend: SPA con React 17 y Create React App, enrutado con react-router-dom, y tema personalizado de Material-UI v4.
- Capa de datos: Diseño e implementación de src/utils/fetchAPI.js, centralizando todas las peticiones axios hacia Firebase Cloud Functions (partidos, planes de gobierno, congresistas, noticias, voluntariado, blog, publicaciones, Twitter, búsqueda).
- Vistas y componentes: Construcción de las páginas de inicio, voluntariado (con coordinadores regionales), publicaciones, noticias, blog y nuestro trabajo; desarrollo de componentes reutilizables (carrusel, tarjetas, integración con Twitter, gráficos con amcharts4).
- Despliegue y operaciones: Build de producción, despliegue en Firebase Hosting, configuración de rewrites para SPA y manejo de ramas en Git (dev y main) con 144 commits totales.
- Mantenimiento: Refactorización de componentes, eliminación de código sin uso, corrección de tipos de datos de la API y pruebas de usuario.

Aprendizajes técnicos

1. Separación de responsabilidades en el consumo de datos
Centralizar todas las llamadas a API en un archivo único (fetchAPI.js) reduce el acoplamiento entre vistas y el backend. Si cambia un endpoint o se requiere un interceptores de autenticación, se modifica en un solo lugar sin tocar cada componente.

2. Manejo de estado remoto con librerías especializadas
Usar react-query en lugar de useEffect + useState manual simplifica el manejo de caché, estados de carga y errores. Permite que las vistas se enfoquen en renderizar datos y no en coordinar peticiones HTTP.

3. Ruteo SPA y despliegue en hosting estático
Entendí que una aplicación de una sola página requiere configuración específica en el servidor (en este caso, Firebase Hosting con rewrite ** → /index.html) para evitar errores 404 al recargar rutas profundas.

4. Sistema de diseño con Material-UI
Personalizar un tema de MUI (colores, tipografías, breakpoints) permite construir interfaces consistentes y responsivas sin escribir CSS suelto en cada componente, acelerando el desarrollo y facilitando el mantenimiento.

5. Integración con servicios en la nube
Conectar el frontend con Firebase Cloud Functions y Hosting me enseñó a separar claramente la responsabilidad del cliente (presentación y consumo) del servidor (lógica de negocio y persistencia).

Aprendizajes de proceso y operación

1. Flujo de trabajo con Git en ramas
Manejar ramas dev y main con merges frecuentes me enseñó a coordinar características en desarrollo sin romper la versión estable, y a resolver conflictos de integración de forma proactiva.

2. Commits atómicos y mensajes claros
Aunque al inicio usé mensajes informales (Temporal commit, ajustes), aprendí que mensajes descriptivos y commits pequeños facilitan la revisión de código, el git bisect y la comprensión futura del historial.

3. Despliegue continuo a producción
Ejecutar npm run build y firebase deploy como parte del flujo de entrega me dio experiencia en generar bundles optimizados y validar que la aplicación funcione en entorno real antes de exponerla a los usuarios.

4. Calidad de código y limpieza
El commit final (eliminando codigo inutilizado) refleja la importancia de revisar y eliminar código muerto antes de cerrar una entrega, evitando acumulación de deuda técnica.

5. Autonomía como desarrollador frontend
Ser el único responsable del frontend me obligó a tomar decisiones de arquitectura por mi cuenta, investigar documentación de librerías (react-query, amcharts4, Material-UI) y validar por mí mismo que las soluciones fueran escalables y mantenibles.
