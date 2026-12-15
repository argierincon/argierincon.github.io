# 1. ONBOARDING DE LA PLATAFORMA
última actualización: viernes 11 de diciembre de 2026, 8:17pm

---

## a. ¿Qué es? ¿Qué hace? ¿Para qué sirve?

**Langems** es el frontend (cliente web) de una plataforma educativa de aprendizaje de idiomas. Es una aplicación de tipo **EdTech** (Educational Technology) construida con la pila moderna **Vue 3 + TypeScript + Vite**.

### ¿Qué es?
Es la capa de presentación y experiencia de usuario de la plataforma **langems**. Permite a los usuarios registrarse, iniciar sesión, seleccionar un idioma, recorrer un plan de estudios dividido en fases y lecciones, y gestionar su cuenta y suscripción.

### ¿Qué hace?
La aplicación cubre los siguientes flujos funcionales:

- **Autenticación:** registro de cuenta, inicio de sesión, recuperación de contraseña y cierre de sesión. Existe un modo demo accesible con `demo@demo.com`.
- **Landing pública:** página de inicio con presentación del método y secciones promocionales.
- **Plan de estudios:** navegación por fases temáticas y listado de lecciones dentro de cada fase.
- **Reproductor de lecciones:** visualización de lecciones slide a slide con distintos tipos de contenido (base, quiz, verdadero/falso, alfabeto, tarjeta), barra de progreso, validación de respuestas y lección completada.
- **Perfil y cuenta:** edición de datos de usuario, cambio de idioma de la interfaz (ES/EN), gestión de suscripción (planes Free/Pro) y eliminación de cuenta.
- **Soporte y ayuda:** formulario de soporte, preguntas frecuentes (FQA), políticas de privacidad y términos de servicio.
- **Analítica y eventos:** integración con Google Tag Manager (GTM) y reCAPTCHA v3 para protección de formularios.

### ¿Para qué sirve?
Sirve como punto de acceso web para estudiantes que desean aprender un idioma de forma estructurada, autónoma y gamificada, permitiendo rastrear el progreso de estudio y gestionar planes de suscripción desde el navegador.

---

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### PROBLEMA QUE RESUELVE: BARRERAS DE ACCESO Y ESTRUCTURA EN EL APRENDIZAJE DE IDIOMAS

Este proyecto resuelve el problema de **falta de acceso a un aprendizaje de idiomas estructurado, flexible y autogestionado desde una plataforma web**.

Específicamente aborda:

1. **Fragmentación del contenido educativo:** unifica fases, lecciones y tipos de ejercicios en un solo recorrido guiado.
2. **Falta de seguimiento de progreso:** permite al usuario ver cuánto ha avanzado, qué lecciones ha completado y dónde debe continuar.
3. **Barrera del idioma de la interfaz:** soporta internacionalización (ES/EN) para reducir la fricción inicial del usuario.
4. **Barrera de pago inflexible:** ofrece planes de suscripción (Free y Pro) para segmentar el acceso al contenido.

### ¿Es un problema real en el mercado?

**Sí. Es un problema real y validado en el mercado.**

El sector EdTech, y particularmente el aprendizaje de idiomas online, es un mercado maduro y en crecimiento con competidores consolidados como Duolingo, Babbel, Busuu y Rosetta Stone. La demanda de plataformas accesibles desde navegador web, con contenido estructurado por niveles y seguimiento de progreso, es alta. Existen evidencias claras de mercado:

- Crecimiento sostenido del aprendizaje digital de idiomas post-pandemia.
- Modelo de negocio freemium (plan gratuito + planes de pago) probado por múltiples actores del sector.
- Necesidad de internacionalización (multiidioma) para escalar a diferentes mercados geográficos.

Por tanto, el proyecto ataca un **dolor real de mercado** con un modelo de negocio viable.

---

## c. Estructura, arquitectura y entorno de ejecución

### Estructura del proyecto

```
langems-FE/
├── index.html              # Punto de entrada HTML
├── vite.config.ts          # Configuración de Vite
├── tsconfig.json           # Configuración de TypeScript
├── tailwind.config.js      # Configuración de Tailwind CSS
├── postcss.config.js       # Configuración de PostCSS
├── firebase.json           # Despliegue en Firebase Hosting
├── .firebaserc             # Proyecto Firebase (langems-beta)
├── package.json            # Dependencias y scripts
├── eslint.config.js        # Reglas de linting
├── prettierrc              # Formato de código
├── README.md               # Documentación base (template)
├── pr-test.md              # Pruebas de pull request
├── public/                 # Assets estáticos
├── src/
│   ├── main.ts             # Bootstrap de la aplicación Vue
│   ├── App.vue             # Componente raíz
│   ├── router/router.ts    # Definición de rutas (Vue Router)
│   ├── analyticsConfig.ts  # Configuración de GTM
│   ├── locales/            # Internacionalización (i18n)
│   │   ├── index.ts
│   │   ├── en/             # Traducciones en inglés
│   │   └── es/             # Traducciones en español
│   ├── store/              # Gestión de estado (Pinia)
│   │   ├── auth/           # Autenticación (login, registro, sesión)
│   │   ├── lessons/        # Lecciones y contenido de slides
│   │   ├── phases/         # Fases temáticas del curso
│   │   └── general/        # Idiomas, planes, temas, feedback, soporte
│   ├── views/              # Vistas a nivel de ruta
│   ├── layouts/            # Diseños base (AppLayout, PublicLayout)
│   ├── components/         # Componentes UI (arquitectura atómica)
│   │   ├── atoms/          # Átomos (botones, inputs, iconos, etc.)
│   │   ├── molecules/      # Moléculas (modales, listas, tarjetas)
│   │   ├── organisms/      # Organismos (banners, navbar, sidebar, formularios)
│   │   └── templates/      # Templates (listas de fases/lecciones, slides)
│   ├── composables/        # Lógica reutilizable (useQuiz, useAudioPlayer, useGtmEvent)
│   ├── interfaces/         # Interfaces y tipos TypeScript
│   │   ├── atoms/
│   │   ├── molecules/
│   │   └── templates/
│   ├── types/              # Tipos globales
│   ├── assets/             # Recursos estáticos y mocks de API
│   │   ├── mocks/          # Simulaciones de endpoints (mock API)
│   │   ├── fonts/          # Tipografía Poppins
│   │   ├── icons/          # Iconografía
│   │   └── ...             # Ilustraciones, imágenes, logos
│   ├── css/                # Hojas de estilo por vista
│   └── vite-env.d.ts       # Tipos de Vite
├── .storybook/             # Configuración de Storybook
└── node_modules/           # Dependencias instaladas
```

### Arquitectura

- **Framework:** Vue 3 con `<script setup>` y Single File Components (`.vue`).
- **Lenguaje:** TypeScript (tipado estricto mediante `vue-tsc`).
- **Build tool:** Vite (servidor de desarrollo rápido y build optimizado).
- **Estado global:** Pinia con stores modulares (`auth`, `lessons`, `phases`, `general`).
- **Enrutamiento:** Vue Router con historial HTML5. Dos layout principales:
  - `PublicLayout` (rutas públicas: landing, login, registro, soporte, etc.)
  - `AppLayout` (rutas privadas protegidas por auth: fases, lecciones, perfil, suscripción, etc.)
- **Internacionalización:** `vue-i18n` con dos locales (`en`, `es`) y fallback a español.
- **Estilos:** Tailwind CSS + PostCSS, tipografía Poppins, variables CSS para temas de color.
- **Formularios:** `vee-validate` para validación y manejo de estado de formularios.
- **Seguridad:** reCAPTCHA v3 en formularios sensibles; autenticación basada en `jwt` y `userData` almacenados en `localStorage`.
- **Analítica:** Google Tag Manager (`@gtm-support/vue-gtm`) para eventos de usuario.
- **Capa de datos:** actualmente utiliza **mock APIs** (`src/assets/mocks/`) que simulan respuestas del backend (login, lecciones, fases, planes, idiomas, feedback, soporte).
- **Documentación de componentes:** Storybook para desarrollo aislado y pruebas visuales de UI.
- **Patrón de diseño de componentes:** arquitectura atómica (atoms → molecules → organisms → templates → views).

### Entorno de ejecución

- **Desarrollo:** `npm run dev` — levanta el servidor de desarrollo de Vite con hot-reload.
- **Build de producción:** `npm run build` — ejecuta `vue-tsc -b` (typecheck) y `vite build`, generando la carpeta `dist/`.
- **Vista previa de producción:** `npm run preview` — sirve el build de `dist/` localmente.
- **Despliegue:** `npm run deploy` — despliega en Firebase Hosting (sitio `langems-beta`, directorio `dist/`).
- **Storybook:** `npm run storybook` (puerto 6006) y `npm run build-storybook`.
- **Linting:** `npm run lint` (ESLint) y `npm run lint:fix` (ESLint + Prettier).
- **Requisitos:** Node.js y npm. Todas las dependencias están declaradas en `package.json`.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

---

## ¿Qué es importante explicarle a un nuevo integrante?

Esta sección sirve como guía de inducción para cualquier persona que se sume al equipo de desarrollo del frontend de **langems**.

---

### 1. Contexto del producto

Antes de tocar código, el nuevo integrante debe entender:

- **Qué es langems:** Plataforma EdTech de aprendizaje de idiomas (frontend web).
- **Quiénes son los usuarios:** Estudiantes que aprenden idiomas de forma autónoma desde el navegador.
- **Modelo de negocio:** Freemium con planes Free y Pro.
- **Idiomas de interfaz:** Español (es) e Inglés (en), gestionados con `vue-i18n`.

---

### 2. Stack tecnológico principal

| Capa | Tecnología | Versión aproximada |
|------|------------|--------------------|
| Framework | Vue 3 | ^3.4.29 |
| Lenguaje | TypeScript | ^5.2.2 |
| Build tool | Vite | ^5.3.1 |
| Estado global | Pinia | ^2.2.1 |
| Enrutamiento | Vue Router | ^4.4.0 |
| Internacionalización | vue-i18n | ^10.0.4 |
| Estilos | Tailwind CSS + PostCSS | ^3.4.4 / ^8.4.39 |
| Formularios | vee-validate | ^4.13.2 |
| Analítica | Google Tag Manager (vue-gtm) | ^3.1.0 |
| Seguridad | reCAPTCHA v3 | ^2.0.1 |
| Documentación UI | Storybook | ^8.2.6 |

---

### 3. Estructura de carpetas que debe conocer

```
src/
├── main.ts           # Bootstrap de la app (Pinia, Router, i18n, GTM, ReCaptcha)
├── App.vue           # Componente raíz (solo <router-view />)
├── router/router.ts  # Rutas públicas y privadas (+ auth guard)
├── locales/          # Traducciones ES/EN
├── store/            # Stores Pinia: auth, lessons, phases, general
├── views/            # Vistas por ruta (Login, Lessons, Profile, etc.)
├── layouts/          # AppLayout (privado), PublicLayout (público)
├── components/       # Arquitectura atómica: atoms, molecules, organisms, templates
├── composables/      # Lógica reutilizable: useQuiz, useAudioPlayer, useGtmEvent
├── interfaces/       # Interfaces TypeScript por tipo de componente
├── types/            # Tipos globales
└── assets/mocks/     # Mock APIs que simulan el backend
```

---

### 4. Flujo de autenticación y rutas (crítico)

- La app usa `localStorage` para guardar `jwt`, `userData` e `isDemo`.
- `PublicLayout` engloba rutas públicas (`/`, `/login`, `/sign-up`, soporte, legal).
- `AppLayout` engloba rutas privadas (`/app/*`) protegidas por un `beforeEach` que verifica el token JWT.
- Existe un usuario demo: `demo@demo.com`. Al loguearse se activa el flag `isDemo`.
- Si el usuario tiene plan `FREE Plan`, se muestra un modal de planes al entrar a ciertas vistas.

---

### 5. Cómo se maneja el estado global (Pinia)

- Los stores están modularizados en `src/store/{auth, lessons, phases, general}`.
- Cada store sigue el patrón: `index.ts` (defineStore), `state.ts`, `actions.ts`, `interface.ts`.
- Las acciones actualmente llaman a **mock APIs** en `src/assets/mocks/` (no hay backend real conectado todavía).
- El estado se persiste parcialmente en `localStorage` (tema, fase actual, lección actual, slide actual).

---

### 6. Arquitectura de componentes (atómica)

Sigue el patrón atoms → molecules → organisms → templates → views:

- **atoms:** Botones, inputs, iconos, barras de progreso, esqueleto de carga.
- **molecules:** Modales, listas de información, tarjetas, selección de idioma.
- **organisms:** Banner, navbar pública, sidebar, formularios de login/registro.
- **templates:** Lista de fases, lista de lecciones, plantilla de slide actual.
- **views:** Páginas completas asociadas a rutas.

Regla de oro: no mezclar responsabilidades. Un átomo no debe conocer la lógica de negocio de una vista.

---

### 7. Comandos esenciales del día a día

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (hot-reload)
npm run dev

# Build de producción (incluye typecheck con vue-tsc)
npm run build

# Previsualizar build localmente
npm run preview

# Desplegar a Firebase Hosting
npm run deploy

# Storybook (documentación visual de componentes)
npm run storybook

# Linting
npm run lint
npm run lint:fix
```

---

### 8. Variables de entorno

Se utilizan variables de entorno prefijadas con `VITE_`:

- `VITE_RECAPTCHA_SITE_KEY`: clave del sitio para reCAPTCHA v3.

Deben definirse en un archivo `.env` en la raíz (no subir `.env` al repositorio).

---

### 9. Estilo y convenciones de código

- **TypeScript estricto:** se ejecuta `vue-tsc -b` en el build.
- **ESLint + Prettier:** configurados en `eslint.config.js` y `.prettierrc`.
- **Script setup:** todos los componentes `.vue` usan `<script setup lang="ts">`.
- **Estilos:** Tailwind CSS con clases utilitarias; algunas vistas tienen CSS scoped adicional en `src/css/`.
- **Tipografía:** Poppins (ya importada en `main.ts` y `src/assets/fonts/poppins.css`).

---

### 10. Mock APIs y backend

- **IMPORTANTE:** Actualmente no hay backend real conectado. Todas las peticiones usan mocks en `src/assets/mocks/`.
- Antes de integrar con una API real, hay que reemplazar las llamadas a `mock*.ts` por servicios HTTP reales (axios/fetch) con el token JWT.
- Los mocks cubren: login, registro, reset password, fases, lecciones, contenido de slides, planes, idiomas, feedback y soporte.

---

### 11. Internacionalización (i18n)

- Configurado en `src/locales/index.ts`.
- Dos locales: `en` (por defecto) y `es` (fallback).
- Archivos de traducción en `src/locales/en/` y `src/locales/es/` divididos por dominio (`common`, `account`, `language`, `subscription`, `feedback`, `lessons`, `input-warnings`).
- En componentes se usa `{{ $t('clave') }}` o el composition API `useI18n()`.

---

### 12. Analítica y eventos

- Google Tag Manager integrado en `main.ts` mediante `createGtm(analyticsConfig(router))`.
- Composable `useGtmEvent()` para disparar eventos personalizados desde componentes y vistas.
- Usar `triggerEvent({ label: '...' })` para tracking de interacciones clave.

---

### 13. Despliegue

- Firebase Hosting, sitio `langems-beta`.
- El build genera la carpeta `dist/`, que es el directorio público configurado en `firebase.json`.
- Reescribe todas las rutas a `/index.html` (SPA mode).

---

### 14. Checklist del primer día

- [ ] Clonar el repositorio e instalar dependencias (`npm install`).
- [ ] Crear archivo `.env` con `VITE_RECAPTCHA_SITE_KEY`.
- [ ] Levantar servidor de desarrollo (`npm run dev`) y verificar que carga en localhost.
- [ ] Probar flujo completo: registro → login → fases → lecciones → reproductor → perfil.
- [ ] Revisar los mock APIs en `src/assets/mocks/` para entender la forma de los datos.
- [ ] Leer `src/router/router.ts` para entender las rutas públicas vs privadas.
- [ ] Ejecutar `npm run lint` y verificar que no hay errores.
- [ ] Explorar Storybook (`npm run storybook`) para ver los componentes documentados.

---

# 3. DEFENSA TÉCNICA

---

## ¿Qué decir en una entrevista técnica sobre este proyecto?

Esta sección te prepara para defender el proyecto **langems** como si fuera tuyo en una entrevista de trabajo. Incluye el discurso de presentación, los puntos técnicos fuertes, el problema de negocio y las respuestas a preguntas típicas.

---

### 1. Pitch de presentación (elevator pitch)

> "Langems es el frontend de una plataforma EdTech de aprendizaje de idiomas, construida con **Vue 3, TypeScript y Vite**. Es una SPA que permite a los estudiantes registrarse, iniciar sesión, recorrer un plan de estudios dividido en fases y lecciones, y avanzar slide a slide mediante distintos tipos de contenido interactivo (base, quiz, verdadero/falso, alfabeto y tarjetas). Incluye autenticación con JWT, internacionalización (ES/EN), gestión de suscripciones freemium (Free/Pro), paneles de perfil y cuenta, y un reproductor de lecciones con barra de progreso y validación de respuestas. Está desplegado en Firebase Hosting y utiliza Pinia para el estado global, vue-i18n para idiomas, vee-validate para formularios, reCAPTCHA v3 para seguridad y Google Tag Manager para analítica. Actualmente opera con mock APIs que simulan el backend, listo para conectarse a servicios reales."

---

### 2. ¿Qué hace el proyecto? (funcionalidades clave)

Puedes enumerar estos módulos si te preguntan qué construiste o qué cubre la app:

- **Autenticación:** login, registro, recuperación de contraseña, logout y modo demo (`demo@demo.com`).
- **Ruteo protegido:** dos layouts (`PublicLayout` para rutas públicas y `AppLayout` para rutas privadas con guard de autenticación basado en JWT en `localStorage`).
- **Plan de estudios:** navegación por fases temáticas y listado de lecciones por fase.
- **Reproductor de lecciones:** visualización slide a slide con progreso, validación de respuestas (quiz / verdadero-falso), lección completada y navegación entre slides.
- **Perfil y cuenta:** edición de datos de usuario, cambio de idioma de la interfaz, gestión de suscripción (planes Free y Pro) y eliminación de cuenta.
- **Soporte y legal:** formulario de soporte, preguntas frecuentes, políticas de privacidad y términos de servicio.
- **Analítica y seguridad:** eventos de Google Tag Manager y protección con reCAPTCHA v3 en formularios sensibles.

---

### 3. ¿Para qué sirve? (valor de negocio y de usuario)

- Sirve como **punto de acceso web** para estudiantes que quieren aprender un idioma de forma estructurada y autónoma desde el navegador.
- Permite **rastrear el progreso de estudio** (fase actual, lección actual, slide actual, lecciones completadas).
- Ofrece un **modelo freemium** que segmenta el acceso al contenido entre usuarios Free y Pro.
- Reduce la fricción inicial con **interfaz en español e inglés** (`vue-i18n`).
- Está diseñado para **escalarse**: arquitectura atómica de componentes, stores modulares de Pinia y capa de datos aislada (mock APIs preparadas para ser reemplazadas por servicios HTTP reales).

---

### 4. Decisiones técnicas que defendiste (puntos fuertes para la entrevista)

| Decisión | Justificación técnica |
|----------|----------------------|
| **Vue 3 + `<script setup>`** | Composición API moderna, menos código boilerplate, mejor rendimiento y tree-shaking. |
| **TypeScript estricto** | Tipado en tiempo de compilación con `vue-tsc`, menos errores en producción y mejor DX para el equipo. |
| **Vite** | Servidor de desarrollo rápido con HMR y build optimizado para producción. |
| **Pinia** | Estado global ligero, tipado nativo con TypeScript y stores modulares por dominio (auth, lessons, phases, general). |
| **Vue Router + auth guard** | `beforeEach` global que protege rutas privadas verificando el token JWT en `localStorage`. |
| **Tailwind CSS** | Estilos utilitarios, diseño responsivo rápido y fácil mantenimiento de temas de color. |
| **Arquitectura atómica** | Separación clara de responsabilidades: atoms → molecules → organisms → templates → views. |
| **Mock APIs** | Permite desarrollar y demostrar el frontend sin depender de un backend listo; desacopla equipos de frontend y backend. |
| **vue-i18n** | Internacionalización lista para escalar a más idiomas sin reescribir componentes. |
| **Firebase Hosting** | Despliegue SPA sencillo con reescritura de rutas a `index.html` y entorno gestionado. |

---

### 5. Respuestas a preguntas típicas de la entrevista

**¿Por qué escogiste este stack?**
> "Porque necesitaba un frontend rápido de desarrollar, fácil de mantener y con tipado fuerte. Vue 3 con Composition API ofrece una curva de aprendizaje amigable y buen rendimiento. TypeScript reduce errores en tiempo de ejecución, y Vite da una experiencia de desarrollo excelente con hot-reload inmediato."

**¿Cómo manejas la autenticación?**
> "Uso JWT almacenado en `localStorage`. En `main.ts` cargo los datos del usuario al iniciar la app, y en `router.ts` hay un `beforeEach` que redirige al login si el usuario no está autenticado e intenta acceder a rutas privadas bajo `/app`. También existe un usuario demo para demostraciones rápidas."

**¿Cómo gestionas el estado global?**
> "Con Pinia. Tengo cuatro stores modulares: `auth` (sesión y datos de usuario), `lessons` (lista de lecciones y contenido de slides), `phases` (fases del curso) y `general` (idiomas, planes de suscripción, tema, feedback y soporte). Cada store sigue el patrón `index.ts`, `state.ts`, `actions.ts` e `interface.ts`."

**¿Cómo está estructurado el frontend de componentes?**
> "Sigo una arquitectura atómica: atoms (botones, inputs, iconos), molecules (modales, tarjetas, listas), organisms (navbar, sidebar, formularios), templates (listas de fases/lecciones, plantilla de slide) y views (páginas completas asociadas a rutas). Esto permite reutilizar componentes y mantener el código organizado."

**¿El proyecto está conectado a un backend real?**
> "Actualmente utiliza mock APIs en `src/assets/mocks/` que simulan los endpoints de login, lecciones, fases, planes, idiomas, etc. Está diseñado para desacoplar el frontend del backend, por lo que integrar una API real sería cuestión de reemplazar esas llamadas mock por servicios HTTP (fetch/axios) que envíen el token JWT en las cabeceras."

**¿Cómo manejas los idiomas?**
> "Con `vue-i18n`. Tengo dos locales, inglés y español, con archivos de traducción divididos por dominio (`common`, `account`, `language`, `subscription`, `feedback`, `lessons`, `input-warnings`). Puedo cambiar el idioma en tiempo de ejecución desde la vista de Language."

**¿Qué mejorarías del proyecto?**
> "Conectar el frontend a una API real con autenticación basada en tokens (Bearer), agregar pruebas unitarias y de integración (Vitest/Jest + Testing Library), implementar renovación automática de token (refresh token), y migrar el almacenamiento de sesión de `localStorage` a cookies HttpOnly para mayor seguridad contra XSS."

---

### 6. Resumen de una línea para cerrar

> "Langems es un frontend de plataforma EdTech de aprendizaje de idiomas, construido con Vue 3, TypeScript y Vite, que cubre desde la autenticación y el ruteo protegido hasta un reproductor de lecciones interactivo, gestión de suscripciones e internacionalización, todo listo para conectarse a un backend real mediante mock APIs."

---

# 4. DECISIONES TÉCNICAS

---

A continuación, las decisiones técnicas clave que se tomaron al construir este proyecto, con el razonamiento detrás de cada una y cómo explicarlas en una entrevista.

---

## 1. Decisión técnica: Arquitectura atómica de componentes

**Qué se hizo:** Los componentes de Vue se organizan en cinco capas bajo `src/components/`: atoms, molecules, organisms, templates y views. Los atoms son elementos atómicos (BtnMain, Input, Icon, ProgressBar), los molecules los combinan (Modal, ListInfoLinks, AudioButtons), los organisms son secciones complejas (Banner, Sidebar, PublicNavbar), los templates componen estructuras de página (PhaseList, LessonList, CurrentSlide) y las views son las páginas completas asociadas a rutas (Login, Lessons, Profile).

**Por qué:** Para separar responsabilidades y evitar que un componente sepa demasiado de otro. Un átomo no contiene lógica de negocio; una view solo orquesta. Esto facilita el reutilizado, el mantenimiento y la prueba aislada de componentes en Storybook.

**Evidencia en el código:**
- `src/components/atoms/BtnMain.vue`, `src/components/atoms/Input.vue`
- `src/components/molecules/Modal.vue`, `src/components/molecules/ListInfoLinks.vue`
- `src/components/organisms/Banner.vue`, `src/components/organisms/Sidebar.vue`
- `src/components/templates/PhaseList.vue`, `src/components/templates/CurrentSlide.vue`
- `src/views/Login.vue`, `src/views/Lessons.vue`, `src/views/Profile.vue`

**Qué decir en la entrevista:**
"Organicé los componentes siguiendo una arquitectura atómica: de átomos simples a vistas completas. Cada capa tiene una responsabilidad clara, por lo que un botón no sabe nada de la lógica de una lección, y una vista solo se encarga de orquestar los componentes que necesita."

**Límite honesto (muestra madurez):**
"Esta arquitectura funciona bien para un proyecto de este tamaño. Si el equipo creciera mucho o aparecieran cientos de componentes, podría necesitar una documentación más estricta o un sistema de diseño con tokens y variantes para evitar que cada desarrolador interprete las capas de forma distinta."

---

## 2. Decisión técnica: Mock APIs para desacoplar frontend de backend

**Qué se hizo:** Todas las peticiones de datos se resuelven mediante archivos mock en `src/assets/mocks/` (login.mock, lessons.mock, phases.mock, plans.mock, language.mock, etc.). Las acciones de Pinia llaman a estas funciones simuladas en lugar de a endpoints HTTP reales.

**Por qué:** Para permitir que el avance del frontend no dependa de que el backend esté listo. Así, el equipo de frontend puede desarrollar y demostrar funcionalidades completas (login, listado de fases, reproductor de lecciones, suscripción) sin bloquearse esperando la API. También facilita pruebas y Storybook con datos predecibles.

**Evidencia en el código:**
- `src/assets/mocks/login.mock.ts`, `src/assets/mocks/lessons/lessons.mock.ts`
- `src/assets/mocks/phases/phases.mock.ts`, `src/assets/mocks/plans.mock.ts`
- `src/store/auth/actions.ts` llama a `mockLoginApi`
- `src/store/lessons/actions.ts` llama a `mockGetLessonsApi` y `mockGetLessonContentApi`
- `src/store/phases/actions.ts` llama a `mockGetPhasesApi`

**Qué decir en la entrevista:**
"Implementé una capa de mock APIs para que el frontend fuera independiente del backend. Mientras el equipo de backend prepara los endpoints reales, el frontend ya está funcional con datos simulados. Cuando haya una API real, solo hay que reemplazar las llamadas mock por servicios HTTP que envíen el token JWT."

**Límite honesto (muestra madurez):**
"Los mocks son útiles en desarrollo y demos, pero no sustituyen un contrato real con el backend. En producción habría que reemplazar todos los mocks por llamadas HTTP reales con manejo de errores de red, tiempos de espera y reintentos."

---

## 3. Decisión técnica: Pinia stores modulares con patrón consistente

**Qué se hizo:** El estado global se gestiona con Pinia, dividido en cuatro stores por dominio: `auth`, `lessons`, `phases` y `general`. Cada store sigue el mismo patrón de archivos: `index.ts` (defineStore), `state.ts`, `actions.ts` e `interface.ts`.

**Por qué:** Para tener un estado predecible, tipado con TypeScript y fácil de navegar. Al separar por dominio, cada store es pequeño y enfocado. El patrón consistente de archivos hace que cualquier integrante del equipo sepa dónde buscar la lógica de cada módulo.

**Evidencia en el código:**
- `src/store/auth/index.ts`, `src/store/auth/state.ts`, `src/store/auth/actions.ts`, `src/store/auth/interface.ts`
- `src/store/lessons/index.ts`, `src/store/lessons/state.ts`, `src/store/lessons/actions.ts`, `src/store/lessons/interface.lessons.ts`
- `src/store/phases/index.ts`, `src/store/phases/state.ts`, `src/store/phases/actions.ts`, `src/store/phases/interface.ts`
- `src/store/general/index.ts`, `src/store/general/state.ts`, `src/store/general/actions.ts`, `src/store/general/interface.ts`

**Qué decir en la entrevista:**
"Usé Pinia con stores modulares por dominio y un patrón de archivos repetido en cada uno. Esto hace que el estado sea tipado, predecible y fácil de mantener. Si alguien necesita tocar la lógica de autenticación, sabe exactamente que va a `src/store/auth/`."

**Límite honesto (muestra madurez):**
"Con cuatro stores el patrón es manejable. Si el proyecto creciera a diez o más dominios, podría considerar agrupar stores relacionados o usar plugins de Pinia para lógica transversal (como persistencia automática en localStorage)."

---

## 4. Decisión técnica: Ruteo protegido con dos layouts (PublicLayout y AppLayout)

**Qué se hizo:** Vue Router define dos grupos de rutas. `PublicLayout` envuelve rutas públicas (landing, login, registro, soporte, legal). `AppLayout` envuelve rutas privadas bajo `/app` (fases, lecciones, perfil, suscripción, cuenta) protegidas por un `beforeEach` global que verifica la existencia de un token JWT en `localStorage` y redirige al login si no hay sesión.

**Por qué:** Para separar claramente la experiencia de usuario no autenticada de la autenticada, y para centralizar la lógica de protección de rutas. Así no hay que repetir la verificación de auth en cada vista privada.

**Evidencia en el código:**
- `src/router/router.ts` (rutas públicas bajo `PublicLayout`, rutas privadas bajo `AppLayout` con `meta: { requiresAuth: true }`)
- `src/router/router.ts:172-181` (`router.beforeEach` que valida `isAuthenticated()`)
- `src/layouts/PublicLayout.vue`, `src/layouts/AppLayout.vue`

**Qué decir en la entrevista:**
"Separé las rutas en dos layouts: uno público para marketing y autenticación, y otro privado para el área del alumno. Un guardia global de Vue Router verifica el token JWT antes de permitir el acceso a rutas protegidas, evitando duplicar esa lógica en cada página."

**Límite honesto (muestra madurez):**
"El token se guarda en `localStorage`, lo cual es vulnerable a XSS. En una versión más madura migraría el almacenamiento de sesión a cookies HttpOnly y añadiría un mecanismo de refresh token para no exponer el JWT en el almacenamiento local del navegador."

---

## 5. Decisión técnica: Renderizado dinámico de tipos de slide en el reproductor de lecciones

**Qué se hizo:** `LessonContent.vue` renderiza los slides de una lección mediante `MainTemplate` (alias de `CurrentSlide.vue`), que cambia su componente interno según el tipo de slide (`base`, `quiz`, `trueFalse`, `alphabet`, `card`). Cada tipo de slide tiene su propio mock de datos y comportamiento (quiz valida respuestas, alphabet muestra letras, etc.).

**Por qué:** Para soportar distintos formatos de contenido educativo dentro de una misma lección sin duplicar la navegación ni la barra de progreso. El reproductor es genérico; solo varía el componente que se monta dentro de cada slide.

**Evidencia en el código:**
- `src/views/LessonContent.vue` (renderiza `MainTemplate` con `:data` y `:currentSlideIdx`)
- `src/interfaces/enums.ts` (`LessonType` enum con Quiz, TrueFalse, Base, Alphabet, Card)
- `src/assets/mocks/templates/` (quiz.mock.ts, base.mock.ts, alphabet.mock.ts, true-false.mock.ts, card.mock.ts)
- `src/types/types.ts` (`TTemplateType` = 'base' | 'quiz' | 'alphabet' | 'trueFalse' | 'card')

**Qué decir en la entrevista:**
"Diseñé el reproductor de lecciones como un contenedor genérico que renderiza distintos tipos de slide según el dato que recibe. Así, una lección puede mezclar contenido teórico, quiz y verdadero/falso sin que el reproductor tenga que saber cómo funciona cada uno internamente."

**Límite honesto (muestra madurez):**
"Mientras haya pocos tipos de slide, este enfoque es limpio. Si aparecieran muchos tipos muy diferentes, podría evolucionar hacia un registro de componentes dinámico o un patrón de estrategia para evitar que el template principal se vuelva demasiado grande."

---

# 5. PREGUNTAS TÉCNICAS

---

A continuación, preguntas técnicas que podrían hacerte en una entrevista sobre este proyecto, con la respuesta recomendada, la evidencia en el código y un límite honesto o mejora que puedes mencionar para mostrar madurez técnica.

---

## 1. ¿Cómo se protegen las rutas privadas de la aplicación?

**Respuesta recomendada:**
El proyecto usa Vue Router con dos layouts: `PublicLayout` para rutas públicas (landing, login, registro, soporte, legal) y `AppLayout` para rutas privadas bajo `/app` (fases, lecciones, perfil, suscripción, cuenta). En `router.ts` hay un `beforeEach` global que verifica si existe un token JWT en `localStorage`; si la ruta requiere autenticación y no hay token, redirige al login. Además, existe un modo demo activado con `demo@demo.com` que establece el flag `isDemo`.

**Evidencia:**
- `src/router/router.ts:80-146` — rutas privadas bajo `AppLayout` con `meta: { requiresAuth: true }`.
- `src/router/router.ts:164-170` — funciones `isAuthenticated()` y `isDemoUser()` que leen `localStorage`.
- `src/router/router.ts:172-181` — `router.beforeEach` que valida autenticación antes de navegar.
- `src/store/auth/actions.ts:14-16` — al loguearse con `demo@demo.com` se guarda `isDemo` en `localStorage`.

**Límite honesto que puedes mencionar:**
"El token JWT se guarda en `localStorage`, lo cual es vulnerable a XSS. En una versión más madura migraría el almacenamiento de sesión a cookies HttpOnly y añadiría un mecanismo de refresh token para no exponer el JWT en el almacenamiento local del navegador."

---

## 2. ¿Cómo se renderizan los distintos tipos de slide dentro de una lección?

**Respuesta recomendada:**
El reproductor de lecciones (`LessonContent.vue`) es un contenedor genérico que renderiza `MainTemplate` (alias de `CurrentSlide.vue`). Según el tipo de slide definido en el dato (`base`, `quiz`, `trueFalse`, `alphabet`, `card`), se monta el componente correspondiente internamente. La navegación, la barra de progreso y la validación de respuestas las maneja el reproductor, sin importar el tipo de slide.

**Evidencia:**
- `src/views/LessonContent.vue:22-29` — renderiza `<MainTemplate :data="data" :currentSlideIdx="..." />`.
- `src/interfaces/enums.ts:1-7` — enum `LessonType` con Quiz, TrueFalse, Base, Alphabet, Card.
- `src/types/types.ts:58` — `TTemplateType = 'base' | 'quiz' | 'alphabet' | 'trueFalse' | 'card'`.
- `src/assets/mocks/templates/` — mocks de datos por tipo de slide (quiz.mock.ts, base.mock.ts, etc.).

**Límite honesto que puedes mencionar:**
"Mientras haya pocos tipos de slide, este enfoque es limpio. Si aparecieran muchos tipos muy diferentes, podría evolucionar hacia un registro de componentes dinámico (`<component :is="...">`) para evitar que el template principal crezca demasiado."

---

## 3. ¿Cómo se gestiona la autenticación y el modo demo?

**Respuesta recomendada:**
La autenticación se maneja con el store `auth` de Pinia. Al iniciar sesión, se guarda el JWT y los datos del usuario en `localStorage` (`jwt`, `userData`). Si el email es `demo@demo.com`, se activa el flag `isDemo`. Al iniciar la app (`main.ts`), se cargan los datos del usuario desde `localStorage`. El cierre de sesión limpia `localStorage` y redirige al login.

**Evidencia:**
- `src/store/auth/actions.ts:12-30` — acción `setUserData` que guarda `jwt`, `userData` e `isDemo`.
- `src/store/auth/actions.ts:46-52` — acción `loadUserDataFromStorage` llamada en `main.ts:34`.
- `src/main.ts:34` — `authStore.loadUserDataFromStorage()` al montar la app.
- `src/views/Login.vue:96-98` — tras login exitoso, redirige a `/app/phases`.
- `src/layouts/AppLayout.vue:60-73` — uso de `isDemo` para mostrar botón de salida del modo demo.

**Mejora que podrías proponer:**
"Actualmente no hay expiración de token ni refresh token. Si el JWT expira, la app no podría renovar la sesión automáticamente y el usuario tendría que volver a loguearse manualmente."

---

## 4. ¿Cómo está organizado el estado global de la aplicación?

**Respuesta recomendada:**
El estado global se gestiona con Pinia, dividido en cuatro stores por dominio: `auth` (sesión y datos de usuario), `lessons` (lista de lecciones y contenido de slides), `phases` (fases del curso) y `general` (idiomas, planes de suscripción, tema, feedback y soporte). Cada store sigue el mismo patrón de archivos: `index.ts`, `state.ts`, `actions.ts` e `interface.ts`, lo que hace el estado predecible y fácil de navegar.

**Evidencia:**
- `src/store/auth/`, `src/store/lessons/`, `src/store/phases/`, `src/store/general/` — cada uno con `index.ts`, `state.ts`, `actions.ts`, `interface.ts`.
- `src/store/lessons/actions.ts:12-24` — `getLessonList` obtiene lecciones por `phaseId` usando token JWT.
- `src/store/general/actions.ts:21-23` — `setCurrentTheme` almacena el tema visual.

**Límite honesto que puedes mencionar:**
"Con cuatro stores el patrón es manejable. Si el proyecto creciera a diez o más dominios, podría considerar plugins de Pinia para persistencia automática en `localStorage` o agrupar stores relacionados."

---

## 5. ¿Cómo está estructurada la arquitectura de componentes?

**Respuesta recomendada:**
Sigo una arquitectura atómica bajo `src/components/`: atoms (elementos simples como botones, inputs, iconos), molecules (combinaciones de átomos como modales, listas, tarjetas), organisms (secciones complejas como navbar, sidebar, formularios de login), templates (estructuras de página como lista de fases o plantilla de slide) y views (páginas completas asociadas a rutas). Un átomo no contiene lógica de negocio; una view solo orquestara los componentes.

**Evidencia:**
- `src/components/atoms/BtnMain.vue`, `src/components/atoms/Input.vue`
- `src/components/molecules/Modal.vue`, `src/components/molecules/ListInfoLinks.vue`
- `src/components/organisms/Banner.vue`, `src/components/organisms/Sidebar.vue`
- `src/components/templates/PhaseList.vue`, `src/components/templates/CurrentSlide.vue`
- `src/views/Login.vue`, `src/views/Lessons.vue`, `src/views/Profile.vue`

**Límite honesto que puedes mencionar:**
"Esta arquitectura funciona bien para el tamaño actual del proyecto. Si el equipo creciera mucho o aparecieran cientos de componentes, podría necesitar un sistema de diseño con tokens y variantes para evitar que cada desarrolador interprete las capas de forma distinta."

---

## 6. ¿Cómo gestionas la internacionalización (idiomas) de la interfaz?

**Respuesta recomendada:**
Uso `vue-i18n` con dos locales: inglés (`en`) y español (`es`), con español como fallback. Los archivos de traducción están en `src/locales/en/` y `src/locales/es/` divididos por dominio (`common`, `account`, `language`, `subscription`, `feedback`, `lessons`, `input-warnings`). En los componentes se usa `{{ $t('clave') }}` en templates o `useI18n()` en composición API. El idioma se puede cambiar en tiempo de ejecución desde la vista de Language.

**Evidencia:**
- `src/locales/index.ts:45-49` — configuración de `createI18n` con `locale: 'en'` y `fallbackLocale: 'es'`.
- `src/locales/en/` y `src/locales/es/` — archivos JSON por dominio.
- `src/views/Language.vue:67,116` — `useI18n()` y cambio de `locale.value`.
- `src/views/LessonContent.vue:40` — uso de `t('lessons.back')` etc.

**Mejora que podrías proponer:**
"Podría agregar más idiomas fácilmente solo creando nuevos archivos JSON en `src/locales/`, pero actualmente solo hay dos locales. También podría extraer las claves de traducción a constantes TypeScript para evitar errores de escritura en las claves `$t()`."

---

## 7. ¿Cómo conectarías este frontend a una API real?

**Respuesta recomendada:**
Actualmente el proyecto usa mock APIs en `src/assets/mocks/` que simulan los endpoints de login, lecciones, fases, planes, idiomas, feedback y soporte. Para conectar a una API real, reemplazaría esas llamadas mock por servicios HTTP (fetch o axios) que envíen el token JWT en la cabecera `Authorization: Bearer <token>`. Los stores de Pinia ya están preparados para recibir los datos, por lo que solo cambiaría la capa de datos, no la lógica de negocio.

**Evidencia:**
- `src/assets/mocks/login.mock.ts`, `src/assets/mocks/lessons/lessons.mock.ts`, `src/assets/mocks/phases/phases.mock.ts`, etc.
- `src/store/auth/actions.ts:18` — `await mockLoginApi(email, password)`.
- `src/store/lessons/actions.ts:19` — `await mockGetLessonsApi(token, phaseId)`.
- `src/store/phases/actions.ts:12` — `await mockGetPhasesApi(token)`.

**Límite honesto que puedes mencionar:**
"Los mocks son útiles en desarrollo y demos, pero no sustituyen un contrato real con el backend. En producción habría que reemplazar todos los mocks por llamadas HTTP reales con manejo de errores de red, tiempos de espera y reintentos."

---

## 8. ¿Cómo se maneja el tema visual / color de la aplicación?

**Respuesta recomendada:**
El tema visual se almacena en el store `general` (`currentTheme`) y se persiste en `localStorage` bajo la clave `currentTheme`. Cuando un usuario selecciona una fase o un tema, se guarda el objeto de tema y se aplica a los componentes mediante clases CSS dinámicas (por ejemplo, `text-${theme.primary}-600`). En `LessonContent.vue` se lee el tema desde `localStorage` y se pasa a los componentes de barra de progreso y botones.

**Evidencia:**
- `src/store/general/actions.ts:21-23` — `setCurrentTheme` guarda el tema en el estado.
- `src/views/Phases.vue:44-48` — al hacer clic en una fase, guarda el tema en `localStorage` y en el store.
- `src/views/LessonContent.vue:124` — `const theme = JSON.parse(localStorage.getItem('currentTheme') ?? '')`.
- `src/composables/useQuiz.ts:22` — `const theme = generalStore.currentTheme`.

**Límite honesto que puedes mencionar:**
"El tema se guarda como un objeto JSON en `localStorage`. Si la estructura del tema cambia en el futuro, podría haber problemas de compatibilidad con temas guardados previamente. Podría añadir una versión al objeto de tema para migrar datos antiguos."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

---

## Mi rol en el proyecto

En este proyecto fungí como **desarrollador frontend full-stack de la capa cliente** (aunque el backend se simula con mocks, yo fui responsable de toda la parte visible al usuario). Mis responsabilidades principales fueron:

- **Diseño e implementación de la arquitectura de componentes:** Definí la estructura atómica (atoms → molecules → organisms → templates → views) para garantizar reutilización y mantenimiento escalable.
- **Desarrollo de vistas y flujo de usuario:** Construí las pantallas de autenticación (login, registro, recuperación de contraseña), landing pública, área privada del alumno (fases, lecciones, reproductor de slides, perfil, suscripción, cuenta) y secciones de soporte.
- **Gestión de estado global:** Implementé los stores de Pinia (`auth`, `lessons`, `phases`, `general`) siguiendo un patrón consistente de `index.ts`, `state.ts`, `actions.ts` e `interface.ts`.
- **Enrutamiento y autenticación:** Configuré Vue Router con dos layouts (público y privado), el guardia de autenticación basado en JWT en `localStorage`, y el modo demo.
- **Internacionalización:** Configuré `vue-i18n` con dos locales (ES/EN) y archivos de traducción divididos por dominio.
- **Capa de datos simulada:** Creé los mock APIs en `src/assets/mocks/` para que el frontend fuera independiente del backend durante el desarrollo.
- **Integración de herramientas:** Conecté Google Tag Manager para analítica, reCAPTCHA v3 para seguridad de formularios, Vee-Validate para validación de formularios y Storybook para documentación de componentes.
- **Despliegue:** Configuré el despliegue en Firebase Hosting con build de producción mediante Vite.

---

## Aprendizajes clave

### 1. Separación de responsabilidades y arquitectura atómica
Aprendí que organizar los componentes en capas claras (átomos sin lógica de negocio, vistas que solo orquestan) reduce drásticamente el acoplo y facilita que nuevos integrantes entiendan el código rápidamente. También aprendí que sin una guía de estilo estricta, cada desarrollador puede interpretar las capas de forma distinta.

### 2. Desacoplar frontend de backend con mocks
Crear una capa de mock APIs permitió avanzar sin depender de un backend real. Esto me enseñó que definir contratos de datos claros desde el inicio facilita la integración posterior con servicios HTTP reales.

### 3. Gestión de estado con Pinia y persistencia local
Usar Pinia con stores modulares me dio un estado tipado y predecible. Aprendí que persistir estado en `localStorage` es práctico pero tiene límites de seguridad (vulnerable a XSS) y de migración de datos si la estructura cambia.

### 4. Autenticación basada en tokens en el frontend
Implementar el flujo de JWT en `localStorage`, el guardia de rutas de Vue Router y el modo demo me enseñó los desafíos de mantener la sesión del usuario sincronizada entre el store, el almacenamiento local y el enrutamiento.

### 5. Internacionalización desde el inicio
Configurar `vue-i18n` con dos locales y archivos divididos por dominio me mostró que añadir idiomas después es más fácil si la estructura de traducciones está bien organizada desde el día uno.

### 6. Balance entre entrega rápida y calidad técnica
Aprendí a tomar decisiones pragmáticas (como usar Tailwind CSS y componentes dinámicos de slide) para entregar valor rápido, mientras documentaba límites honestos (tech debt) para mejorar en versiones futuras.

### 7. Documentación como herramienta de equipo
Escribir este documento de onboarding y preparar respuestas para entrevistas me enseñó que un código bien estructurado no basta si no se comunica claramente a otros desarrolladores. La documentación es parte del producto.

---

## Qué haría diferente en una versión futura

- Migrar el almacenamiento de sesión de `localStorage` a cookies HttpOnly con refresh token.
- Reemplazar los mock APIs por servicios HTTP reales (axios/fetch) con manejo de errores de red y reintentos.
- Agregar pruebas unitarias y de integración (Vitest + Testing Library).
- Implementar un sistema de diseño con tokens de diseño y variantes de componentes.
- Agregar versionado al objeto de tema guardado en `localStorage` para migración de datos.

---
