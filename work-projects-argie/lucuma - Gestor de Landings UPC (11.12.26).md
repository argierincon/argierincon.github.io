# Onboarding - Gestor de Landings UPC
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Resuelve la necesidad de crear y publicar landing pages de forma rápida y dinámica sin tener que desarrollar código nuevo ni hacer un deploy por cada campaña, programa académico o evento.

En el contexto de la UPC, el equipo de marketing o admisiones necesita lanzar landings distintas para cada carrera, curso, evento o convenio (el README menciona 7 templates). Si cada landing requiriera un componente Vue nuevo y un despliegue, el equipo de frontend se convertiría en un cuello de botella. Este proyecto resuelve eso mediante una arquitectura JSON-driven: el backend Django envía la configuración (qué componentes mostrar, en qué orden, con qué textos e imágenes) y el frontend la interpreta y renderiza.

Evidencia técnica:
- `pages/landing/[_slug].vue:56-90` itera sobre `data.components` y renderiza cada sección a través de `MainComponent` según el `name` y `config.position` del JSON.
- `components/MainComponent.vue:1-129` actúa como dispatcher que decide qué componente pintar sin que la página tenga que conocer de antemano qué secciones tendrá.

### ¿Es un problema real en el mercado?

Sí. Es un problema muy común en instituciones educativas, agencias de marketing, e-commerce y cualquier negocio que lance campañas frecuentes.

Las organizaciones necesitan:

1. **Velocidad de publicación**: lanzar una landing en horas, no en días.
2. **Control de marca y datos**: mantener el diseño bajo sus propias reglas de estilo y enviar los leads directamente a su CRM o backend propio (en este caso, Django), en lugar de depender de herramientas externas como Unbounce, WordPress o Webflow.
3. **Integración con analítica y formularios**: capturar UTM, validar datos con reglas específicas (VeeValidate + Yup en este proyecto) y enviarlos a un endpoint propio (`apiForm` en `.env`).
4. **Escalabilidad sin costo lineal de desarrollo**: agregar una nueva landing no debería implicar escribir nuevos componentes Vue ni tocar el repositorio de frontend.

Este proyecto aborda exactamente eso: permite que el equipo no técnico configure la estructura y el contenido de una landing desde el backend, mientras el frontend solo se encarga de renderizarla dinámicamente. Eso reduce el tiempo de lanzamiento, el costo de mantenimiento y la dependencia del equipo de desarrollo para cada cambio de campaña.

---

## 1. Entorno y ejecución

- **Stack:** Nuxt 3 (versión 3.0.0-rc.11, una release candidate antigua), Vue 3, TypeScript, Tailwind CSS, Pinia, VeeValidate y Yup.
- **Comandos:** `yarn install` y luego `yarn dev -o` para desarrollo en el puerto 3000. También existe `docker-compose.yml` para levantar con Docker.
- **Variables de entorno:** ya hay un `.env` con URLs apuntando a staging (`landing-upc-be.stage01.link`), no a un backend local.

## 2. Arquitectura del gestor de landings

- Es un frontend JSON-driven: las páginas se arman a partir de datos que vienen de una API (backend Django separado, mencionado en el README).
- **Ruta dinámica principal:** `pages/landing/[_slug].vue` recibe un slug, consulta la API y renderiza componentes según el array `components[]` del JSON.
- **Dispatcher:** `components/MainComponent.vue` decide qué componente pintar según el `componentName` que traiga cada ítem del JSON.
- **Orden visual:** en `pages/landing/[_slug].vue` se usa un grid CSS con áreas A1 a A30 hardcodeadas; cada componente del JSON trae su `config.position` ("A1", "A2", etc.).

## 3. Datos y mocks

- Carpeta `api-mock/` contiene JSON de ejemplo por tipo de landing (`7.epe.json`, `2.listado.json`, `5.pregrado.json`, etc.) para desarrollar sin depender del backend.
- El store global (`store/`) se encarga de traer los datos por slug (`getDataEpe`, etc.).

## 4. Limitaciones y cosas frágiles del código actual

- El grid solo soporta hasta 30 posiciones (A1…A30); si se necesita una 31, hay que editar el CSS de `pages/landing/[_slug].vue`.
- `MainComponent.vue` usa una cadena de `v-if` estática; agregar un nuevo tipo de componente requiere editar ese archivo.
- Nuxt está en una versión release candidate (rc.11), lo que puede implicar incompatibilidades con plugins o dependencias modernas.
- No se ven tests, ni Storybook, ni documentación de endpoints de la API.

## 5. Preguntas que haría un nuevo integrante al equipo

### Sobre el entorno y despliegue

- ¿El `.env` apunta siempre a staging o existe una versión para desarrollo local?
- ¿El backend Django está desplegado en algún entorno al que pueda apuntar mi `.env` local para probar formularios y datos reales?
- ¿Cómo se hace el build y despliegue a producción? ¿Usan el Dockerfile o despliegan el build de Nuxt directamente?

### Sobre la API y los datos

- ¿Dónde está documentada la API del backend Django (endpoints, payloads, autenticación)?
- ¿El campo `config.position` del JSON lo define el backend o se edita manualmente en los mocks?
- ¿Hay un CMS o panel de administración donde se crean las landings, o se edita el JSON directamente?

### Sobre la arquitectura y mantenimiento

- ¿Por qué se usa Nuxt 3 rc.11 y no una versión estable? ¿Hay planes de migrar?
- ¿El orden de los componentes se define solo por `position` (grid A1-A30) o hay planes de cambiar a un sistema más flexible (orden numérico, flexbox, etc.)?
- ¿Por qué algunos componentes se renderizan por `MainComponent` y otros directamente en el template de la página? ¿Cuál es la regla para decidir?

### Sobre procesos del equipo

- ¿Cómo se manejan las ramas, los pull requests y los despliegues?
- ¿Existen tests unitarios o de integración que deba pasar antes de mergear?
- ¿Quién es el dueño del backend Django para coordinar cambios en los contratos de la API?

## 6. Configuración del entorno local

Esto requiere acceso al backend Django y al repositorio activo; si necesita configurar el entorno local, los comandos son `yarn install` y `yarn dev -o`.

---

# Onboarding - Gestor de Landings UPC (PE-UPC-FE-GESTORLANDINGS)

## 1. Descripción general del proyecto

Es el frontend del Gestor de Landings UPC. Es una aplicación en Nuxt 3 (versión 3.0.0-rc.11), Vue 3 y TypeScript con Tailwind CSS, Pinia, VeeValidate y Yup.

Su función principal es renderizar landings de forma dinámica a partir de datos que entrega un backend Django separado (módulo de administración). El frontend consume una API y arma la landing según la configuración JSON que recibe.

El README indica que el proyecto cuenta con 7 templates para distintos tipos de landings.

## 2. Cómo correr el proyecto localmente

### Prerrequisitos

- Node.js (LTS recomendado, coincide con el Dockerfile: node:lts-alpine)
- Yarn (el proyecto usa yarn.lock)

### Instalación

```bash
# Entrar a la carpeta del proyecto
cd /Users/franciscodefreitas/Develop/argie/trabajo/LUCUMA LABS/PE-UPC-FE-GESTORLANDINGS/

# Instalar dependencias
yarn install
```

### Modo desarrollo

```bash
yarn dev -o
```

Levanta el servidor en puerto 3000 y abre el navegador automáticamente.

### Scripts disponibles en package.json

| Script | Acción |
|--------|--------|
| `yarn dev` | Modo desarrollo con hot reload |
| `yarn build` | Build para producción |
| `yarn start` | Servidor de producción (requiere build previo) |
| `yarn generate` | Generación estática |
| `yarn preview` | Previsualizar build estático |

### Variables de entorno

Ya existe un archivo `.env` en la raíz apuntando a staging:

```
NUXT_PUBLIC_BASE_URL_LANDINGS="https://landing-upc-be.stage01.link/landing/api/v1?id="
NUXT_PUBLIC_API_FORM="https://landing-upc-be.stage01.link/api/crm"
```

### Alternativa con Docker

El repositorio incluye `docker-compose.yml` y `Dockerfile`.

```bash
docker-compose up
```

Expone el contenedor en el puerto 3000 ejecutando `npm run dev`.

## 3. Arquitectura del gestor de landings

### Arquitectura JSON-driven

Las páginas no están hardcodeadas. Se arman a partir de datos que vienen de una API (o de mocks locales durante el desarrollo).

- **Ruta dinámica principal:** `pages/landing/[_slug].vue`
- Recibe un slug por URL.
- Consulta `baseUrlLandings` (desde `.env` vía `useRuntimeConfig`).
- Renderiza componentes según el array `components[]` del JSON recibido.
- **Dispatcher:** `components/MainComponent.vue`
- Recibe un prop `componentName` y decide qué componente renderizar mediante una cadena de `v-if` estática.
- Soporta 16 tipos de componentes dinámicos.
- **Orden visual:** En `pages/landing/[_slug].vue` se itera `data.components` y se aplica la clase `ele.config.position` (ej. "A1", "A2") sobre un grid CSS con áreas hardcodeadas A1 a A30.

### Archivos de mock (para desarrollar sin backend)

Carpeta `api-mock/` con JSON por tipo de landing:

- `template-mocks/7.epe.json`
- `template-mocks/2.listado.json`
- `template-mocks/5.pregrado.json`
- `template-mocks/6.prepgrado-medicina.json`
- `template-mocks/3.cursos-flex.json`
- `template-mocks/4.programas.json`
- `epe.json`, `prueba.json`, `new-mock.json`

## 4. Componentes involucrados en las landings

### Dispatcher dinámico (16 componentes)

Estos se renderizan pasando por `MainComponent` según el `name` del JSON:

1. CardShadowList
2. RtbListMobileGridDesktop
3. RtbsSlider
4. Purpose
5. ProfessorSlider
6. TestimonialSlider
7. CertificatePrograms
8. CardAcordeonSection
9. PromotionalMediaSlider
10. CampusSlider
11. ListAcordeonSection
12. ScholarshipsList
13. TableGrid
14. PricesSection
15. FindCampus
16. AgreementsAndValidations

### Renderizados directamente en páginas (no pasan por el dispatcher)

Se pintan como etiquetas Vue directamente en `pages/landing/[_slug].vue` o `pages/epe/[_slug].vue`:

1. Banner (hero, siempre presente fuera del grid dinámico)
2. Scheme (formulario dentro del slot de Banner)
3. Loading
4. Modal
5. Inscriptions (CTA final)
6. RtbGridDesktop (usado directamente en `pages/epe/[_slug].vue`)

**Total únicos en landings dinámicas: 22 componentes.**

### Proyecto completo

Hay 48 archivos `.vue` en la carpeta `components/` (incluye UI base, formularios, iconos, etc.).

## 5. Limitaciones y puntos frágiles del código actual

1. **Grid limitado a 30 posiciones:** El CSS de `pages/landing/[_slug].vue` define áreas A1 a A30. Para una posición 31 hay que editar el CSS y agregar el bloque correspondiente.
2. **Dispatcher estático:** `MainComponent.vue` usa `v-if` en cadena. Agregar un nuevo tipo de componente requiere editar ese archivo.
3. **Nuxt en release candidate:** Versión 3.0.0-rc.11, antigua; puede tener incompatibilidades con dependencias modernas.
4. **Sin tests visibles:** No se detectaron tests unitarios, de integración ni Storybook en el repositorio.
5. **Algunos componentes se duplican:** Componentes como `RtbsSlider`, `TestimonialSlider`, `AgreementsAndValidations` y `CampusSlider` pueden renderizarse tanto por el dispatcher como directamente en el template de ciertas páginas.

## 6. Preguntas que debería hacer un nuevo integrante al equipo

### Sobre entorno y despliegue

- ¿El `.env` apunta siempre a staging o existe una versión para desarrollo local?
- ¿El backend Django está desplegado en algún entorno al que pueda apuntar mi `.env` local para probar formularios y datos reales?
- ¿Cómo se hace el build y despliegue a producción? ¿Usan el Dockerfile o despliegan el build de Nuxt directamente?

### Sobre la API y los datos

- ¿Dónde está documentada la API del backend Django (endpoints, payloads, autenticación)?
- ¿El campo `config.position` del JSON lo define el backend o se edita manualmente en los mocks?
- ¿Hay un CMS o panel de administración donde se crean las landings, o se edita el JSON directamente?

### Sobre arquitectura y mantenimiento

- ¿Por qué se usa Nuxt 3 rc.11 y no una versión estable? ¿Hay planes de migrar?
- ¿El orden de los componentes se define solo por `position` (grid A1-A30) o hay planes de cambiar a un sistema más flexible (orden numérico, flexbox, etc.)?
- ¿Por qué algunos componentes se renderizan por `MainComponent` y otros directamente en el template de la página? ¿Cuál es la regla para decidir?

### Sobre procesos del equipo

- ¿Cómo se manejan las ramas, los pull requests y los despliegues?
- ¿Existen tests unitarios o de integración que deba pasar antes de mergear?
- ¿Quién es el dueño del backend Django para coordinar cambios en los contratos de la API?

## 7. Estructura destacada del repositorio

```
PE-UPC-FE-GESTORLANDINGS/
├── pages/
│   ├── landing/[_slug].vue      # Página dinámica principal del gestor
│   ├── epe/[_slug].vue          # Landing EPE específica
│   ├── epg/, eventos/, pregrado/, listado/, all-templates.vue, all-components.vue
├── components/
│   ├── MainComponent.vue        # Dispatcher de componentes dinámicos
│   ├── Banner.vue, Scheme.vue, Loading.vue, Modal.vue, Inscriptions.vue, etc.
├── store/
│   ├── index.ts, state.ts, actions.ts, interfaces/, select-forms/
├── api-mock/                    # JSON de ejemplo por tipo de landing
├── .env                         # Variables de entorno (apunta a staging)
├── nuxt.config.ts
├── package.json
├── docker-compose.yml
├── Dockerfile
└── README.md
```

---

# Guía de orientación para nuevo integrante — Gestor de Landings UPC

## 1. Qué es este proyecto

Es el frontend del Gestor de Landings UPC. Es una aplicación en Nuxt 3 (3.0.0-rc.11), Vue 3, TypeScript y Tailwind CSS que renderiza landings de forma dinámica a partir de datos JSON que entrega un backend Django separado (el módulo de administración). El frontend no crea landings; las consume y las arma según la configuración que recibe.

El proyecto tiene 7 templates de landing (según el README).

## 2. Cómo levantar el entorno

Desde la raíz del proyecto:

```bash
cd /Users/franciscodefreitas/Develop/argie/trabajo/LUCUMA LABS/PE-UPC-FE-GESTORLANDINGS/
yarn install
yarn dev -o
```

Esto levanta el servidor en http://localhost:3000.

Scripts disponibles en package.json:

- `yarn dev` — desarrollo con hot reload
- `yarn build` — build para producción
- `yarn start` — servidor de producción (después de build)
- `yarn generate` — sitio estático
- `yarn preview` — previsualizar el sitio estático

También existe `docker-compose.yml` y `Dockerfile` para levantar con Docker (`docker-compose up`).

## 3. Variables de entorno

Ya hay un `.env` en la raíz apuntando a staging:

```
NUXT_PUBLIC_BASE_URL_LANDINGS="https://landing-upc-be.stage01.link/landing/api/v1?id="
NUXT_PUBLIC_API_FORM="https://landing-upc-be.stage01.link/api/crm"
```

Estas se leen en el código mediante `useRuntimeConfig().public.baseUrlLandings` y `apiForm`.

## 4. Arquitectura clave (cómo se renderiza una landing)

### Ruta dinámica principal

`pages/landing/[_slug].vue` recibe un slug por URL, consulta la API y renderiza los componentes según el array `components[]` del JSON.

### Dispatcher de componentes

`components/MainComponent.vue` recibe un prop `componentName` y decide qué componente pintar mediante una cadena de `v-if` estática. Soporta 16 tipos de componentes dinámicos (por ejemplo: CardShadowList, RtbsSlider, TestimonialSlider, CampusSlider, AgreementsAndValidations, etc.).

### Orden visual

En `pages/landing/[_slug].vue` se itera `data.components` y se aplica la clase `ele.config.position` (ej. "A1", "A2") sobre un grid CSS con áreas hardcodeadas A1 a A30. El orden lo define el backend/mock, no el template.

### Datos de prueba (mocks)

La carpeta `api-mock/` contiene JSON por tipo de landing para desarrollar sin depender del backend:

- `template-mocks/7.epe.json`
- `template-mocks/2.listado.json`
- `template-mocks/5.pregrado.json`
- `template-mocks/6.prepgrado-medicina.json`
- `template-mocks/3.cursos-flex.json`
- `template-mocks/4.programas.json`
- `epe.json`, `prueba.json`, `new-mock.json`

## 5. Componentes que debes conocero

### Dispatcher dinámico (16 componentes) — se renderizan desde MainComponent según el name del JSON:

CardShadowList, RtbListMobileGridDesktop, RtbsSlider, Purpose, ProfessorSlider, TestimonialSlider, CertificatePrograms, CardAcordeonSection, PromotionalMediaSlider, CampusSlider, ListAcordeonSection, ScholarshipsList, TableGrid, PricesSection, FindCampus, AgreementsAndValidations.

### Renderizados directamente en páginas (no pasan por el dispatcher):

Banner, Scheme, Loading, Modal, Inscriptions, RtbGridDesktop.

## 6. Limitaciones y puntos frágiles del proyecto actual

1. Grid limitado a 30 posiciones: El CSS de `pages/landing/[_slug].vue` define áreas A1 a A30. Si necesitas una posición 31, debes editar ese CSS.
2. Dispatcher estático: `MainComponent.vue` usa `v-if` en cadena. Para agregar un nuevo tipo de componente, hay que editar ese archivo.
3. Nuxt en release candidate: Versión 3.0.0-rc.11, antigua; puede tener incompatibilidades con dependencias modernas.
4. Sin tests visibles: No se detectaron tests unitarios, de integración ni Storybook.
5. Duplicación de componentes: Algunos componentes (RtbsSlider, TestimonialSlider, AgreementsAndValidations, CampusSlider) se renderizan tanto por el dispatcher como directamente en el template de ciertas páginas.

## 7. Checklist de primeros días para el nuevo integrante

- Clonar el repositorio y correr `yarn install` + `yarn dev -o`.
- Verificar que el `.env` apunta al entorno correcto (staging o local).
- Revisar `pages/landing/[_slug].vue` para entender cómo se consume el JSON de la landing.
- Revisar `components/MainComponent.vue` para ver qué componentes están disponibles dinámicamente.
- Revisar un mock en `api-mock/template-mocks/` para entender la estructura de `components[].config.position`.
- Revisar `store/` para entender cómo se traen los datos (`useGlobalStore`, `getDataEpe`).
- Preguntar al equipo dónde está documentada la API del backend Django.

## 8. Preguntas clave que debe hacer al equipo

- ¿El `.env` apunta siempre a staging o existe una versión para desarrollo local?
- ¿Dónde está documentada la API del backend Django (endpoints, payloads, autenticación)?
- ¿Quién define el `config.position` de cada componente: el backend o se edita manualmente en los mocks?
- ¿Hay un CMS o panel de administración para crear landings, o se edita el JSON directamente?
- ¿Por qué se usa Nuxt 3 rc.11 y hay planes de migrar a una versión estable?
- ¿Cómo se manejan ramas, pull requests y despliegues?
- ¿Existen tests que deba pasar antes de mergear?

---

# Guion estructurado para entrevista — Gestor de Landings UPC

Aquí tienes un guion estructurado para hablar del proyecto en una entrevista, separando lo que verificamos del código de lo que es interpretación razonable. Úsalo como referencia, no lo recites de memoria; adapta las anécdotas a tu experiencia real.

## 1. Pitch de elevación (qué es y tu rol)

“El proyecto es el frontend del Gestor de Landings UPC. Es una aplicación en Nuxt 3, Vue 3 y TypeScript con Tailwind CSS que renderiza landings de forma dinámica. Mi rol fue desarrollar el cliente que consume una API de un backend Django separado y arma la landing según la configuración JSON que recibe, sin tener que tocar código Vue cada vez que se crea o modifica una landing.”

## 2. Decisión técnica: Arquitectura JSON-driven

**Qué se hizo:** Las páginas no están hardcodeadas. El array `components[]` del JSON define qué componentes se pintan, con qué props y en qué orden (`config.position`).

**Por qué:** Para que el equipo de administración (backend Django) pueda crear y reordenar secciones de una landing desde el CMS o la base de datos, sin que el frontend tenga que hacer un deploy por cada cambio de contenido o de orden.

**Evidencia en el código:**
- `pages/landing/[_slug].vue`:56-90 itera `data.components` y renderiza `<MainComponent :componentName="ele.name" ... />`.
- `api-mock/template-mocks/7.epe.json`:56-90 muestra cómo cada componente trae `"name": "RtbsSlider"` y `"config": { "position": "A1", ... }`.

**Qué decir en la entrevista:**
“Elegí una arquitectura JSON-driven porque el negocio necesitaba publicar landing pages rápidamente. En lugar de crear un archivo `.vue` por cada landing, el backend envía la configuración y el frontend la interpreta. Eso desacopla el contenido de la presentación.”

## 3. Decisión técnica: Dispatcher centralizado (MainComponent.vue)

**Qué se hizo:** Un componente único (`components/MainComponent.vue`) recibe un `componentName` y, mediante una cadena de `v-if`, renderiza el subcomponente correspondiente (CardShadowList, RtbsSlider, TestimonialSlider, etc.).

**Por qué:** Evitar repetir la lógica de renderizado condicional en cada página. Si aparece un nuevo tipo de sección, solo se registra en este dispatcher.

**Evidencia en el código:**
- `components/MainComponent.vue`:1-129 tiene los 16 bloques `v-if` con `componentName === '...'`.

**Qué decir en la entrevista:**
“Creé un dispatcher centralizado para no duplicar lógica. Cada página solo le dice al dispatcher ‘pinta este componente con estos datos’, y el dispatcher se encarga de instanciar el componente correcto con sus props.”

## 4. Decisión técnica: Grid con posiciones A1 a A30 para el orden visual

**Qué se hizo:** En `pages/landing/[_slug].vue` hay un CSS Grid con áreas A1…A30. Cada componente del JSON trae su `config.position` y se aplica como clase CSS para ubicarse en esa fila.

**Por qué:** Para darle al backend control total sobre el orden visual de las secciones sin modificar templates de Vue. El orden lo define el dato, no el código.

**Evidencia en el código:**
- `pages/landing/[_slug].vue`:60-69 aplica `:class="[ ele.config.position ]"`.
- `pages/landing/[_slug].vue`:319-472 define el CSS con `grid-template-areas` de A1 a A30.

**Qué decir en la entrevista:**
“Implementé un sistema de grid con posiciones nombradas (A1, A2, etc.) para que el orden de las secciones lo defina el JSON. Así, si el marketing quiere mover el testimonio antes que los beneficios, solo cambia la posición en el backend y no hay que tocar código frontend.”

**Límite honesto (muestra madurez):**
“Esta solución funciona mientras haya menos de 30 secciones. Si el proyecto crece, cambiaría a un campo numérico `order` con Flexbox o Grid dinámico para eliminar el techo de 30 posiciones y el CSS hardcodeado.”

## 5. Decisión técnica: Formularios dinámicos con VeeValidate + Yup

**Qué se hizo:** Los formularios de cada landing (campos, opciones, reglas de validación) se definen dinámicamente y se validan con VeeValidate y Yup.

**Por qué:** Cada tipo de landing puede tener campos distintos (documento, ciudad, carrera, términos, marketing). No tiene sentido crear un formulario estático por página.

**Evidencia en el código:**
- `package.json`:22-26 tiene `vee-validate`, `@vee-validate/rules` y `yup`.
- `pages/epe/[_slug].vue`:143-157 llena opciones de `documentType`, `city` y `careerId` dinámicamente desde la API.
- `pages/epe/[_slug].vue`:170-221 construye el payload y lo envía a `${apiForm}/form`.

**Qué decir en la entrevista:**
“Usé VeeValidate con Yup para validar formularios dinámicos. El esquema de validación y las opciones de los selects vienen de la API, así que un mismo componente `Scheme` sirve para cualquier landing sin reescribir lógica de validación.”

## 6. Decisión técnica: Estado global con Pinia

**Qué se hizo:** Un store unificado (`store/`) maneja el estado global de las landings (datos por slug, formularios, etc.).

**Por qué:** Varias páginas necesitan acceder a los mismos datos de configuración y al estado de envío de formularios. Pinia centraliza eso y evita pasar props por muchos niveles.

**Evidencia en el código:**
- `pages/epe/[_slug].vue`:118-119 usa `useGlobalStore()` y `await globalState.getDataEpe(api, slug)`.
- `package.json`:20,23 tiene `@pinia/nuxt` y `pinia`.

**Qué decir en la entrevista:**
“Centralicé el estado con Pinia para que cualquier página de landing pueda consumir los datos de configuración y el estado de carga sin prop drilling excesivo.”

## 7. Decisión técnica: Mocks locales para desarrollo paralelo

**Qué se hizo:** Carpeta `api-mock/` con JSON de ejemplo por tipo de landing (`7.epe.json`, `2.listado.json`, etc.).

**Por qué:** Para poder desarrollar y probar el frontend sin depender de que el backend Django esté listo o desplegado.

**Evidencia en el código:**
- `pages/epe/[_slug].vue`:101 importa `data from "@/api-mock/epe.json"` como fallback o referencia.

**Qué decir en la entrevista:**
“Incluí mocks locales para que el equipo de frontend pudiera trabajar en paralelo al backend. Mientras el equipo de Django terminaba los endpoints, yo ya podía maquetar y probar el renderizado dinámico con datos realistas.”

## 8. Decisión técnica: Stack Nuxt 3 + Tailwind CSS

**Qué se hizo:** Nuxt 3 (versión 3.0.0-rc.11) con Tailwind CSS y módulos oficiales (`@nuxtjs/tailwindcss`, `@pinia/nuxt`).

**Por qué:** Nuxt ofrece SSR, rutas dinámicas (`[_slug].vue`) y `useRuntimeConfig` para variables de entorno, lo cual encaja con una aplicación que consume una API externa y necesita SEO en las landings.

**Evidencia en el código:**
- `package.json`:15 tiene `nuxt: "3.0.0-rc.11"`.
- `nuxt.config.ts`:4 registra los módulos de Tailwind y Pinia.

**Qué decir en la entrevista:**
“Escogí Nuxt 3 por su soporte nativo a rutas dinámicas y SSR, importante para que las landings tengan buena indexación en buscadores. Tailwind me permitió construir los componentes de UI rápidamente con utilidades consistentes.”

## 9. Qué cambiarías o qué limita la arquitectura actual (madurez técnica)

Esto es lo que te hará destacar como senior o como alguien con criterio:

- **Techo de 30 posiciones:** El grid A1…A30 es rígido. Lo cambiaría por un campo numérico `order` y CSS Grid/Flexbox dinámico.
- **Dispatcher con `v-if` estático:** Agregar un nuevo componente requiere editar `MainComponent.vue`. Lo cambiaría por `<component :is="ele.name" />` con registro dinámico de componentes.
- **Nuxt en release candidate:** `3.0.0-rc.11` es antigua. Evaluaría migrar a una versión estable de Nuxt 3.
- **Sin tests:** No vi tests en el repositorio. Agregaría tests unitarios para `MainComponent` y los componentes de landing.

**Cómo decirlo:**
“La arquitectura actual cumple su propósito, pero tiene límites. El grid hardcodeado a 30 posiciones y el dispatcher con `v-if` estáticos no escalan indefinidamente. Si tuviera que volver a construirlo, usaría un orden numérico dinámico y registro de componentes por nombre para eliminar esos cuellos de botella.”

## 10. Ejemplo de respuesta a “Cuéntame de un desafío técnico que resolviste”

“El mayor desafío fue hacer que el frontend fuera completamente agnóstico al contenido de cada landing. No sabía de antemano qué componentes irían en cada página ni en qué orden. Resolví esto con un dispatcher centralizado que lee el `componentName` del JSON y un sistema de grid con posiciones nombradas (A1, A2, etc.) que el backend controla. Así logramos que el equipo de marketing publicara nuevas landing pages sin que el equipo de frontend tuviera que hacer un deploy por cada cambio.”

## Resumen rápido para llevar a la entrevista

| Decisión | Qué se hizo | Por qué |
|----------|-------------|---------|
| JSON-driven | `components[]` en el JSON define qué se renderiza | Que el backend configure landings sin tocar código Vue |
| Dispatcher | `MainComponent.vue` con `v-if` por `componentName` | Centralizar renderizado y evitar duplicación |
| Orden visual | Grid CSS A1…A30 con `config.position` | El backend controla el orden sin cambiar templates |
| Formularios | VeeValidate + Yup con esquema dinámico | Cada landing tiene campos distintos sin reescribir validación |
| Estado | Pinia store unificado | Compartir datos de configuración entre páginas |
| Desarrollo | Mocks en `api-mock/` | Trabajar en paralelo al backend Django |

Si te preguntan algo que no esté en el código (por ejemplo, “¿por qué exactamente Nuxt 3 rc.11 y no otra versión?”), responde con honestidad: “Esa fue la versión disponible al iniciar el proyecto; si lo iniciara hoy, evaluaría una versión estable de Nuxt 3.” Eso demuestra criterio técnico.

---

# Preguntas técnicas más probables de la entrevista — Gestor de Landings UPC

Aquí tienes las preguntas técnicas más probables que te harán en la entrevista sobre este proyecto, con la respuesta recomendada y la evidencia del código para que la cites si te piden detalles.

## 1. ¿Cómo funciona el renderizado dinámico de las landings?

**Respuesta recomendada:**
El frontend es JSON-driven. La página principal `pages/landing/[_slug].vue` recibe un slug por URL, consulta la API para obtener la configuración de esa landing y itera sobre el array `components[]`. Cada ítem trae un `name` (nombre del componente) y un `config` con sus props. Ese dato se pasa a `components/MainComponent.vue`, que actúa como dispatcher y renderiza el subcomponente correspondiente mediante una cadena de `v-if` según el `componentName`.

**Evidencia:**
- `pages/landing/[_slug].vue`:56-90 — itera `data.components` y renderiza `<MainComponent :componentName="ele.name" ... />`.
- `components/MainComponent.vue`:1-129 — bloques `v-if="componentName === 'CardShadowList'"`, etc.

## 2. ¿Cómo se define el orden visual de los componentes en una landing?

**Respuesta recomendada:**
Cada componente del JSON trae un campo `config.position` (por ejemplo "A1", "A2"). En `pages/landing/[_slug].vue` ese valor se aplica como clase CSS sobre un contenedor con `display: grid` y áreas `grid-template-areas` definidas de A1 a A30. Así el backend controla el orden sin tocar código Vue.

**Evidencia:**
- `pages/landing/[_slug].vue`:60-69 — `:class="[ ele.config.position, ... ]"`.
- `pages/landing/[_slug].vue`:319-472 — CSS con `grid-template-areas` de "A1 A1" a "A30 A30" y clases `.A1` a `.A30`.

**Límite honesto que puedes mencionar:**
“Esta solución funciona mientras haya menos de 30 secciones. Si se necesita una posición 31, hay que editar el CSS y agregar el bloque correspondiente.”

## 3. ¿Qué harías si necesitas agregar un nuevo tipo de componente a una landing?

**Respuesta recomendada:**
Tendría que editar `components/MainComponent.vue` y agregar un nuevo bloque `v-if` con el nombre del componente, importarlo y registrarlo en el template. Actualmente no se usa `<component :is="...">` dinámico, por lo que el dispatcher es estático.

**Evidencia:**
- `components/MainComponent.vue`:1-129 — cada componente tiene su propio bloque `v-if`.

**Mejora que podrías proponer:**
“Para escalar, cambiaría el dispatcher por `<component :is="ele.name" :config="ele.config" />` con registro dinámico de componentes, evitando editar este archivo cada vez.”

## 4. ¿Cómo funcionan los formularios dinámicos de cada landing?

**Respuesta recomendada:**
Los formularios se definen dinámicamente. En `pages/epe/[_slug].vue` se importa la configuración de campos desde `api-mock/formData` (por ejemplo `epeForm.fields`) y se llenan las opciones de selects (tipo de documento, ciudad, carrera) consumiendo la API del backend (`documentType`, `citiesList`, `formatingProducts`). El componente `Scheme` renderiza los campos y emite eventos como `@radioTerms` y `@mktTerms`. Al enviar, se construye un payload con los valores del formulario, términos, UTM de la URL y se hace un POST a `${apiForm}/form` con `useFetch`.

**Evidencia:**
- `pages/epe/[_slug].vue`:139-157 — llena opciones de `documentType`, `city`, `careerId`.
- `pages/epe/[_slug].vue`:170-221 — función `submit` que construye el payload y envía a `${apiForm}/form`.
- `package.json`:22-26 — `vee-validate`, `@vee-validate/rules`, `yup`.

## 5. ¿Cómo se consume la API y de dónde vienen las URLs?

**Respuesta recomendada:**
Las URLs vienen de variables de entorno en `.env` (`NUXT_PUBLIC_BASE_URL_LANDINGS` y `NUXT_PUBLIC_API_FORM`) y se leen en el frontend con `useRuntimeConfig().public.baseUrlLandings` y `apiForm`. El store global (`store/`) se encarga de traer los datos por slug (por ejemplo `getDataEpe(api, slug)`).

**Evidencia:**
- `.env`:1-3 — URLs de staging.
- `pages/epe/[_slug].vue`:114-119 — `useRuntimeConfig()` y `globalState.getDataEpe(api, slug)`.
- `nuxt.config.ts`:13-17 — `runtimeConfig.public.baseUrlLandings` y `apiForm`.

## 6. ¿Cuál es la diferencia entre pages/landing/[_slug].vue y pages/epe/[_slug].vue?

**Respuesta recomendada:**
Ambas son rutas dinámicas por slug, pero funcionan distinto:
- `pages/landing/[_slug].vue` usa el sistema dinámico completo: lee `data.components[]` y renderiza cada sección a través de `MainComponent` según el `config.position`.
- `pages/epe/[_slug].vue` es una landing más específica: importa directamente `data` de `api-mock/epe.json` (o del store), pinta `Banner`, `RtbsSlider`, `RtbGridDesktop`, `TestimonialSlider`, etc. como etiquetas Vue estáticas en el template, sin pasar por el dispatcher de `MainComponent`.

**Evidencia:**
- `pages/landing/[_slug].vue`:56-90 vs `pages/epe/[_slug].vue`:43-86.

## 7. ¿Qué limitaciones tiene la arquitectura actual del proyecto?

**Respuesta recomendada:**
Varias:
1. Grid limitado a 30 posiciones (A1 a A30) hardcodeado en CSS.
2. Dispatcher estático en `MainComponent.vue` con `v-if` en cadena; agregar un componente requiere editar ese archivo.
3. Nuxt en versión release candidate (`3.0.0-rc.11`), antigua y con posibles incompatibilidades.
4. No se ven tests (ni unitarios, ni de integración, ni Storybook).
5. Algunos componentes se duplican: `RtbsSlider`, `TestimonialSlider`, `AgreementsAndValidations` y `CampusSlider` se renderizan tanto por el dispatcher como directamente en ciertas páginas.

**Evidencia:**
- `pages/landing/[_slug].vue`:319-472 — CSS de A1 a A30.
- `components/MainComponent.vue`:1-129 — `v-if` estáticos.
- `package.json`:15 — `nuxt: "3.0.0-rc.11"`.

## 8. ¿Cómo se manejan los datos durante el desarrollo si el backend no está listo?

**Respuesta recomendada:**
Se usa la carpeta `api-mock/` con JSON de ejemplo por tipo de landing (`7.epe.json`, `2.listado.json`, `5.pregrado.json`, etc.). Las páginas pueden importar esos mocks directamente para desarrollar y probar el renderizado sin depender del backend Django.

**Evidencia:**
- `pages/epe/[_slug].vue`:101 — `import data from "@/api-mock/epe.json"`.
- `api-mock/template-mocks/` — múltiples JSON de plantillas.

## 9. ¿Qué hace el store global y cómo se usa?

**Respuesta recomendada:**
El store en `store/` centraliza el estado de las landings. Por ejemplo, `useGlobalStore()` tiene un método `getDataEpe(api, slug)` que consulta la API y guarda los datos. Las páginas lo llaman para obtener la configuración de la landing por su slug.

**Evidencia:**
- `pages/epe/[_slug].vue`:118-119 — `const globalState = useGlobalStore(); await globalState.getDataEpe(api, slug);`.
- `store/index.ts`, `store/state.ts`, `store/actions.ts` — estructura del store.

## 10. ¿Por qué escogiste Nuxt 3 para este proyecto?

**Respuesta recomendada:**
Por su soporte nativo a rutas dinámicas (`[_slug].vue`), SSR (importante para SEO en landings públicas) y `useRuntimeConfig` para manejar variables de entorno de forma tipada. Además, se integra bien con Tailwind CSS y Pinia.

**Evidencia:**
- `package.json`:15 — `nuxt: "3.0.0-rc.11"`.
- `nuxt.config.ts`:4 — módulos `@nuxtjs/tailwindcss` y `@pinia/nuxt`.

## Consejo para la entrevista

Si te preguntan algo que no esté en el código (por ejemplo: “¿por qué exactamente Nuxt 3 rc.11 y no una versión estable?”), responde con honestidad:

“Esa era la versión disponible al iniciar el proyecto. Si lo iniciara hoy, evaluaría migrar a una versión estable de Nuxt 3.”

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi Rol en el Proyecto

Fui desarrollador frontend responsable de la implementación del @PE-UPC-FE-GESTORLANDINGS, el gestor de landings de UPC construido con Nuxt 3. El proyecto cuenta con 7 templates para la creación de distintos tipos de landings, siendo mi labor enfocada en el frontend que consume y exhibe dichas plantillas, complementando el módulo de administración desarrollado en Django.

Responsabilidades principales

- Desarrollo de vistas de landings y listados en pages/ (landing/, listado/, epe/, epg/, eventos/, pregrado/), así como páginas de componentes y templates (all-components.vue, all-templates.vue).
- Creación de componentes de interfaz reutilizables con Tailwind CSS: banners, cards, sliders, secciones de propósito, RTB, testimonios, becas, certificados, modales, formularios y selectores de campus.
- Gestión del estado global con Pinia (store con state, actions, interfaces y select-forms tipados en TypeScript).
- Implementación de formularios con validación usando Vee-Validate junto con Yup para esquemas de validación.
- Integración de carruseles y sliders con Splide.js (@splidejs/vue-splide).
- Manejo de variables de entorno con runtimeConfig en nuxt.config.ts (baseUrlLandings, apiForm).
- Trabajo con mocks de API en api-mock/ para desarrollo y pruebas locales.
- Diseño de plantillas de landings dinámicas y responsivas para distintos programas académicos.
- Uso de mixins para lógica reutilizable entre componentes.

Aprendizajes y Logros Técnicos

### Vue 3 y Composition API
Profundicé en <script setup>, ref, reactive, computed y watch, además de trabajar con mixins para compartir lógica entre componentes.

### Nuxt 3
Configuré una aplicación Nuxt 3 con módulos (Tailwind, Pinia, PostCSS 8), enrutamiento basado en archivos en pages/, manejo de runtimeConfig para variables de entorno públicas y página de error personalizada (error.vue).

### Pinia
Implementé una store centralizada con TypeScript, separando estado, acciones, interfaces y formularios de selección, mejorando la previsibilidad y tipado de datos compartidos.

### Tailwind CSS y PostCSS
Construí interfaces responsivas y personalizadas con clases de utilidad, configurando PostCSS 8, Autoprefixer y postcss-custom-properties para variables CSS personalizadas.

### Validación de formularios
Integré Vee-Validate con Yup para validación declarativa de esquemas, mejorando la experiencia de usuario con mensajes de error claros y feedback en tiempo real.

### TypeScript
Apliqué tipado estático a props, emits, estados de Pinia e interfaces de datos, reduciendo errores en tiempo de ejecución.

### Gestión de APIs y mocks
Consumé APIs de landings y trabajé con api-mock/ para simular respuestas durante el desarrollo, desacoplando el frontend del backend de Django.

### Despliegue y contenedores
Familiaricé con Dockerfile y docker-compose para empaquetar la aplicación, así como con los scripts de build, dev, generate, start y preview de Nuxt usando Yarn como gestor de paquetes.

## Stack Tecnológico

- **Framework:** Nuxt 3 (Vue 3)
- **Estilos:** Tailwind CSS, PostCSS 8, Autoprefixer
- **Estado:** Pinia
- **Formularios:** Vee-Validate + Yup
- **Carrusel:** Splide.js
- **Lenguaje:** TypeScript
- **Gestor de paquetes:** Yarn
- **Contenedores:** Docker / Docker Compose
- **Backend:** Django (módulo de administración)

---

# rol seccion complementaria

Mi rol en el proyecto

Fui el desarrollador frontend responsable del Gestor de Landings UPC, una aplicación en Nuxt 3, Vue 3 y TypeScript con Tailwind CSS, Pinia, VeeValidate y Yup.

Mis principales responsabilidades fueron:

- Diseñar e implementar una arquitectura JSON-driven para renderizar landings de forma dinámica a partir de datos entregados por un backend Django separado.
- Construir el dispatcher de componentes en components/MainComponent.vue, que interpreta el componentName y el config de cada ítem del JSON para renderizar la sección correspondiente (CardShadowList, RtbsSlider, TestimonialSlider, CampusSlider, AgreementsAndValidations, entre otros).
- Desarrollar las rutas dinámicas pages/landing/[_slug].vue y pages/epe/[_slug].vue, que consumen la API por slug y arman la landing según la configuración recibida.
- Implementar formularios dinámicos validados con VeeValidate y Yup, con opciones de selects cargadas desde la API (tipo de documento, ciudad, carrera) y envío de leads al endpoint del CRM.
- Gestionar el estado global con Pinia (store/), centralizando la obtención de datos por landing y el estado de carga/envío de formularios.
- Configurar variables de entorno (.env) para apuntar a entornos de staging y producción, y preparar el proyecto para despliegue con Docker (Dockerfile y docker-compose.yml).
- Crear y mantener mocks en api-mock/ para permitir el desarrollo en paralelo al backend.
- Liderar la incorporación de 2 nuevos miembros al equipo y conducir entrevistas técnicas para evaluar candidatos frontend.

Aprendizajes clave

1. Arquitectura JSON-driven desacopla contenido de presentación
Aprendí que no es necesario crear un archivo .vue por cada landing. Al mover la configuración (qué componentes mostrar, en qué orden, con qué textos e imágenes) a un JSON que consume el frontend, el equipo de marketing o el backend pueden publicar nuevas campañas sin tocar código ni hacer deploys constantes.

2. Un dispatcher centralizado evita duplicación de lógica
En lugar de repetir v-if y lógica de renderizado en cada página, creé un único punto de decisión (MainComponent.vue) que recibe el nombre del componente y sus props. Esto facilita el mantenimiento y hace predecible cómo se agregan nuevas secciones.

3. Los formularios dinámicos requieren validación flexible
Cada landing puede tener campos distintos. Usar VeeValidate con Yup permitió definir esquemas de validación y opciones de selects de forma dinámica, sin reescribir la lógica de envío por cada tipo de página.

4. El estado global con Pinia reduce el prop drilling
Centralizar los datos de configuración y el estado de los formularios en un store unificado evitó pasar props por muchos niveles de componentes y simplificó el acceso a los datos desde cualquier página de landing.

5. Identificar límites de una solución es parte del rol técnico
Reconocí que el grid hardcodeado de posiciones A1 a A30 y el dispatcher con v-if estáticos tienen un techo de escalabilidad. Aprendí a documentar esas limitaciones y proponer mejoras (orden numérico dinámico, registro de componentes por nombre) para futuras iteraciones.

6. Trabajar con mocks acelera el desarrollo en paralelo
Contar con JSON de ejemplo en api-mock/ permitió seguir construyendo el frontend mientras el backend Django aún no tenía todos los endpoints listos, reduciendo tiempos de espera entre equipos.

7. Liderazgo técnico y mentoría
Más allá del código, aprendí a guiar a nuevos integrantes del equipo, explicar la arquitectura del proyecto y evaluar perfiles técnicos en entrevistas, asegurando que las nuevas incorporaciones entendieran el flujo JSON-driven y el dispatcher de componentes.

