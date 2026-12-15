# ✅ 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

## a. ¿Qué es Impulsus? ¿Qué hace? ¿Para qué sirve?

**Impulsus** es una aplicación frontend (cliente web) de planificación y gestión de tareas minimalista, desarrollada con tecnologías web puras (**HTML5, CSS3 y JavaScript ES6+**), sin frameworks de frontend (no usa React, Vue, Angular, Svelte, etc.).

Está inspirada en la filosofía del libro **"El Efecto Compuesto" (*The Compound Effect*) de Darren Hardy**, que sostiene que los resultados extraordinarios no vienen de cambios drásticos de la noche a la mañana, sino de la acumulación constante y silenciosa de pequeñas acciones diarias.

### Qué hace (funcionalidad principal)

Impulsus permite a los usuarios:

- **Crear, editar y eliminar tareas** rápidamente mediante un formulario dedicado.
- **Organizar tareas en un tablero tipo Kanban** por estados (columnas de estado), visualizando el avance de cada actividad.
- **Clasificar tareas en 8 categorías clave de impacto** (hábitos, carrera, vitalidad, hitos de vida, inversiones, esparcimiento, deseos y acción transitoria) para identificar en qué área de la vida se está generando progreso.
- **Gestionar comentarios por tarea**, añadiendo, editando y eliminando notas dentro de cada tarjeta.
- **Consultar métricas del dashboard** con conteos de tareas por estado.
- **Asignar usuarios** a las tareas y visualizar avatares y etiquetas de categoría.

### Para qué sirve

Sirve como una herramienta de productividad personal y de equipo ligera que:

- Visibiliza cada paso y tarea pequeña para llevarla a la acción de inmediato y sin distracciones.
- Mantiene el control del progreso diario y transforma cada avance completado en un catalizador de inercia positiva.
- Ayuda a superar la gratificación instantánea, anclando al usuario en el presente y valorando la constancia del proceso.
- Fomenta la **responsabilidad radical**: todo lo que se logra o deja de lograr es el reflejo acumulado de las propias elecciones.

### Persistencia de datos

**No usa `localStorage` como fuente de verdad.** Todas las tareas, usuarios, categorías, estados, métricas y comentarios se persisten en un **backend Spring Boot** (Java 21 + MySQL 8.0) expuesto mediante una **API REST** en `http://localhost:8080/api`. El frontend se comunica con ese backend a través de `fetch`.

---

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Título grande y visible: EL PROBLEMA QUE RESUELVE IMPULSUS

### La paradoja de la productividad: demasiadas herramientas, poca ejecución

El mercado actual de herramientas de productividad está saturado de aplicaciones complejas, con decenas de funcionalidades, notificaciones constantes, curvas de aprendizaje pronunciadas y diseños que terminan convirtiéndose en una distracción en lugar de una ayuda. El usuario pasa más tiempo configurando la herramienta que ejecutando sus tareas.

**El problema real que resuelve Impulsus es el exceso de fricción y complejidad en las herramientas de gestión de tareas.** La mayoría de las personas abandonan sus sistemas de productividad porque:

1. **Son demasiado complejas:** requieren configurar proyectos, etiquetas, prioridades, sprints, etiquetas, dependencias, etc., antes de poder escribir la primera tarea.
2. **Generan distracción:** interfaces ruidosas, notificaciones permanentes y paneles abrumadores que alejan del foco.
3. **No conectan con el "porqué":** no ayudan al usuario a ver en qué área de su vida está invirtiendo su energía ni si está avanzando hacia sus metas reales.
4. **No aprovechan el efecto compuesto:** no refuerzan visualmente la inercia de las pequeñas acciones diarias, por lo que el usuario pierde motivación al no ver resultados inmediatos.

### ¿Es un problema real en el mercado?

**Sí.** Es un problema documentado y real:

- **Abandono de herramientas de productividad:** una gran proporción de usuarios descarga aplicaciones de gestión de tareas y las abandona en pocas semanas por complejidad o falta de hábito.
- **Fatiga de decisión:** frente a demasiadas opciones y funcionalidades, el usuario sufre parálisis por análisis y termina sin ejecutar nada.
- **Necesidad de minimalismo:** existe una tendencia creciente hacia herramientas "light", de propósito único y bajo ruido visual, que permitan empezar sin configuración previa.
- **Gestión por áreas de vida:** los usuarios cada vez buscan no solo "hacer tareas", sino equilibrar distintas dimensiones (salud, carrera, finanzas, ocio, crecimiento personal), algo que las herramientas tradicionales de listas de tareas no abordan de forma integrada.

Impulsus ataca ese nicho con una apuesta deliberadamente minimalista: **mínimas decisiones, máximos avances.**

---

## c. Estructura, arquitectura y entorno de ejecución

### Estructura del proyecto

```
impulsus-frontend/
├── .gitignore                 # Ignora archivos del sistema macOS (.DS_Store)
├── README.MD                  # Documentación original del proyecto
├── .github/                   # Configuración de CI/CD y workflows de GitHub
├── .vscode/                   # Configuración del editor Visual Studio Code
└── src/                       # Código fuente del frontend
    ├── index.html             # Punto de entrada (shell de la aplicación)
    ├── old-index.html         # Prototipo original en Tailwind (respaldo)
    ├── favicon.svg            # Icono de la pestaña del navegador
    ├── css/
    │   ├── global.css         # Estilos globales y variables CSS
    │   └── dashboard.css      # Estilos del tablero principal
    ├── js/
    │   ├── api.js             # Cliente HTTP centralizado (fetch) hacia el backend
    │   ├── app.js             # Punto de arranque: instancia TaskManager e inyección de partials
    │   ├── task.js            # Utilidades y constantes relacionadas con tareas
    │   ├── taskManager.js     # Singleton con patrón Observer: fuente de verdad de las tareas
    │   ├── ui.js              # Utilidades de UI: renderizado de partials, resolución de rutas
    │   └── users.js           # Lógica de carga y gestión de usuarios
    ├── assets/
    │   └── img/
    │       ├── compound-effect.png
    │       └── categories-new.png
    └── components/            # Componentes reutilizables (HTML partial + JS + CSS)
        ├── header/            # Cabecera de la aplicación
        ├── sidebar/           # Barra lateral (navegación y lista de usuarios)
        │   ├── bar/
        │   └── item/
        ├── task-card/         # Tarjetas de tarea del tablero Kanban
        │   ├── card/
        │   ├── chip/
        │   ├── team/
        │   └── tooltip/
        ├── task-category/     # Selector y visualización de categoría de tarea
        ├── task-columns-status/ # Columnas del Kanban por estado
        ├── task-form/         # Formulario de creación y edición de tareas
        ├── task-comments/     # Panel de comentarios de una tarea
        ├── metric-card/       # Tarjetas de métricas del dashboard
        ├── user-avatar/       # Componente de avatar de usuario
        └── ...                # Cada componente lleva su propio .html, .js y .css
```

### Arquitectura técnica

El proyecto sigue una **arquitectura de frontend estático sin framework**, construida sobre patrones de diseño clásicos implementados a mano:

| Patrón / Estrategia | Descripción | Archivo clave |
|---------------------|-------------|---------------|
| **Shell HTML estático** | `index.html` es un contenedor con divs vacíos donde se inyectan los componentes dinámicamente | `src/index.html` |
| **Partials (plantillas parciales)** | Fragmentos HTML reutilizables cargados con `fetch()` e inyectados en contenedores del DOM | `src/js/ui.js` (`renderPartial`) |
| **Singleton TaskManager** | Única instancia que concentra los datos de tareas y notifica a los suscriptores | `src/js/taskManager.js` |
| **Patrón Observer** | `subscribe()` / `notify()` permiten que la UI reaccione automáticamente a cambios de datos | `src/js/taskManager.js` |
| **MutationObserver** | API nativa del navegador que espera a que existen nodos del DOM antes de renderizar | `src/js/taskManager.js` / `src/js/ui.js` |
| **Template strings** | Funciones que generan HTML dinámico a partir de datos (cards, chips, métricas, etc.) | Varios archivos en `src/components/` |
| **Cliente HTTP centralizado** | Toda la comunicación con el backend pasa por un solo objeto `api` con `fetch` | `src/js/api.js` |
| **Rutas relativas al script** | Las rutas se resuelven a partir de `document.currentScript.src` para no depender de `location.href` | `src/js/ui.js` |

**Flujo de arranque de la aplicación:**

1. Se carga `index.html`.
2. Se ejecutan los scripts en orden: `api.js` → `users.js` → `task.js` → `taskManager.js` → `ui.js` → `app.js` → componentes.
3. `app.js` crea el `TaskManager` singleton y, al `DOMContentLoaded`:
   - Carga los usuarios (`loadUsers`).
   - Inyecta los partials (sidebar, header, columnas, formulario, comentarios) mediante `fetch`.
   - Carga las tareas desde el backend (`taskManager.load()`).
4. Cada mutación de datos (`addTask`, `updateTask`, `deleteTask`, `addComment`, etc.) llama a `notify()`, que ejecuta los suscriptores y repinta el tablero.

### Entorno de ejecución

| Requisito | Detalle |
|-----------|---------|
| **Navegador** | Cualquier navegador moderno que soporte ES6+, `fetch`, `MutationObserver` y CSS Grid/Flexbox |
| **Servidor local obligatorio** | Como los componentes se cargan con `fetch()`, la app **no funciona abriendo el HTML con `file://`**. Debe servirse por HTTP |
| **Puertos CORS permitidos** | `http://127.0.0.1:5500`, `http://localhost:5500`, `http://localhost:3000` |
| **Backend requerido** | `impulsus-backend` (Spring Boot 3.5, Java 21, MySQL 8.0) en `http://localhost:8080` |
| **Base de datos** | MySQL 8.0 (el backend ejecuta `schema.sql` y `data.sql` al arrancar) |

#### Opciones para servir el frontend localmente

**Opción A — Python 3 (puerto 5500):**
```bash
# Desde impulsus-frontend/src/
python3 -m http.server 5500 --bind 127.0.0.1
# Abrir http://127.0.0.1:5500/
```

**Opción B — Node.js con `npx serv` (puerto 3000):**
```bash
# Desde impulsus-frontend/src/
npx serv -p 3000
# Abrir http://localhost:3000/
```

#### Dependencias externas (CDN)

La aplicación carga librerías desde CDN en `index.html`:

- **Bootstrap 5.3.3** (CSS y JS bundle)
- **Bootstrap Icons 1.11.3**
- **Remixicon 4.9.1**
- **Font Awesome 7.0.0**
- **Bootstrap Datepicker 1.10.0** (CSS + JS + locale español)
- **jQuery 3.7.1** (requerido por Bootstrap Datepicker)
- **Google Fonts: Plus Jakarta Sans** (pesos 400, 500, 600, 700)

---

> Este documento es el punto 1 de 5 del proceso de onboarding de la plataforma Impulsus.

---

# ✅ 2. ONBOARDING PARA NUEVOS INTEGRANTES

Si te acabas de sumar al equipo de desarrollo de **Impulsus**, esta sección resume lo más importante que debes saber para empezar a trabajar con el proyecto sin fricciones.

## 1. Qué necesitas saber antes de escribir código

### Contexto del producto

- **Impulsus es un planificador de tareas minimalista** inspirado en *El Efecto Compuesto* de Darren Hardy. Su lema es *"Minima decisiones, magna incrementa"* (pequeñas decisiones, grandes avances).
- No busca ser una herramienta empresarial compleja con decenas de módulos. Su valor está en la simplicidad, el bajo ruido visual y el foco en la ejecución de pequeñas acciones diarias.
- Clasifica tareas en **8 categorías de impacto** (hábitos, carrera, vitalidad, hitos de vida, inversiones, esparcimiento, deseos y acción transitoria).

### Stack tecnológico (frontend)

| Capa | Tecnología | Notas |
|------|-----------|-------|
| Lenguaje | JavaScript (ES6+) | Sin frameworks (no hay React, Vue, Angular, etc.) |
| Estructura | HTML5 | `index.html` es un shell con contenedores vacíos |
| Estilos | CSS3 | Variables CSS, Flexbox/Grid, animaciones |
| Comunicación | `fetch` API | Cliente HTTP centralizado en `src/js/api.js` |
| Backend | Spring Boot 3.5 + Java 21 + MySQL 8.0 | API REST en `http://localhost:8080/api` |
| CDN | Bootstrap 5, jQuery, Datepicker, FontAwesome, Remixicon, Google Fonts | Cargados vía CDN en `index.html` |

**Regla de oro:** No uses `localStorage` para tareas. Toda la persistencia va al backend vía API REST.

---

## 2. Estructura de carpetas que debes conocer

```
src/
├── index.html          # Shell de la app (no modificar markup de componentes aquí)
├── old-index.html      # Prototipo viejo en Tailwind (referencia solo)
├── favicon.svg
├── css/
│   ├── global.css      # Estilos globales y variables CSS
│   └── dashboard.css   # Estilos del tablero principal
├── js/
│   ├── api.js          # CLIENTE HTTP CENTRALIZADO. Todas las llamadas al backend van aquí.
│   ├── app.js          # Punto de arranque: crea TaskManager e inyecta partials
│   ├── taskManager.js  # SINGLETON. Fuente de verdad de las tareas + patrón Observer.
│   ├── ui.js           # Utilidades: renderPartial, resolveLinks, rutas relativas al script
│   ├── task.js         # Utilidades de tareas
│   └── users.js        # Lógica de usuarios
├── assets/img/         # Imágenes estáticas
└── components/         # Cada componente trae su propio .html, .js y .css
    ├── header/
    ├── sidebar/
    │   ├── bar/
    │   └── item/
    ├── task-card/      # Tarjetas Kanban
    │   ├── card/
    │   ├── chip/
    │   ├── team/
    │   └── tooltip/
    ├── task-category/
    ├── task-columns-status/
    ├── task-form/      # Formulario de creación/edición + validación
    ├── task-comments/
    ├── metric-card/
    └── user-avatar/
```

**Consejo:** Cada componente es independiente (HTML partial + JS + CSS). Si vas a modificar una tarjeta de tarea, ve a `src/components/task-card/`.

---

## 3. Archivos clave que debes leer primero

| Archivo | Por qué es importante |
|---------|----------------------|
| `src/js/app.js` | Punto de entrada. Aquí se crea el `TaskManager`, se inyectan los partials y se cargan los datos al arrancar. |
| `src/js/taskManager.js` | **El corazón de la app.** Es el singleton que guarda `taskList`, expone `subscribe`/`notify` (Observer) y ejecuta mutaciones async contra el backend. |
| `src/js/api.js` | Cliente HTTP. Si necesitas agregar un nuevo endpoint del backend, agrégalo aquí como método del objeto `api`. |
| `src/js/ui.js` | Utilidades de UI: `renderPartial(selector, name)` para inyectar HTML, `resolveLinks` para corregir rutas, y el cálculo de `appBase` desde `document.currentScript.src`. |
| `src/index.html` | Orden de carga de scripts y enlaces a CDN. No mover scripts sin entender dependencias. |

---

## 4. Cómo se inicia la aplicación (flujo de arranque)

1. **Servir el frontend por HTTP** (no funciona con `file://` porque los componentes se cargan con `fetch`):
   ```bash
   # Desde impulsus-frontend/src/
   python3 -m http.server 5500 --bind 127.0.0.1
   # o
   npx serv -p 3000
   ```

2. **Levantar el backend** (`impulsus-backend`) en `http://localhost:8080` con MySQL 8.0 corriendo en el puerto 3306.

3. **Abrir en el navegador:** `http://127.0.0.1:5500/` o `http://localhost:3000/`.

4. **Qué ocurre al cargar:**
   - `app.js` instancia `window.taskManager = new TaskManager()`.
   - Al `DOMContentLoaded`: carga usuarios, inyecta partials (sidebar, header, columnas, formulario, comentarios) y llama a `taskManager.load()` que trae las tareas desde `GET /api/tasks`.
   - Cada mutación (`addTask`, `updateTask`, `deleteTask`, `addComment`, etc.) llama a `this.notify()` para repintar la UI automáticamente.

---

## 5. Patrones arquitectónicos que debes respetar

### Patrón Observer (TaskManager)
No llames directamente a funciones de render desde los componentes. Suscríbete al `taskManager`:

```js
taskManager.subscribe(renderTaskCards);
```

Cualquier mutación de datos (`addTask`, `updateTask`, `deleteTask`) dispara `notify()` y los suscriptores se ejecutan solos.

### Partials (plantillas parciales)
Los componentes de markup estático se inyectan con `fetch()`:

```js
await renderPartial("#sidebar", "sidebar/bar/index.html");
```

Nunca copies y pegues el mismo HTML en dos lugares. Si cambia un componente, edita un solo archivo.

### Rutas relativas al script
No uses rutas duras contra `location.href`. Las rutas se resuelven desde `document.currentScript.src` en `src/js/ui.js`. Esto permite que la app funcione sin importar desde qué puerto se sirva.

### Un solo cliente HTTP
Toda la comunicación con el backend pasa por `src/js/api.js`. No hagas `fetch` suelto en componentes.

---

## 6. Reglas de convención para nuevos integrantes

1. **No hay módulos ES.** Todos los scripts son clásicos y se cargan en orden desde `index.html`. No uses `import/export`.
2. **CSS por componente.** Cada componente tiene su propio archivo `.css`. No agregues estilos globales innecesarios en `global.css`.
3. **Nombre de archivos en minúsculas y kebab-case.** Ej: `task-card.js`, `task-form-validation.js`.
4. **Comentarios solo si es necesario.** El código debe ser autodescriptivo.
5. **El `taskManager` es el único propietario de `taskList`.** Ningún componente fuera de `TaskManager` debe mutar `taskList` directamente.
6. **Prueba con el backend levantado.** Antes de marcar una tarea como "lista", verifica que se persistió en MySQL consultando `GET /api/tasks`.

---

## 7. Problemas comunes y cómo solucionarlos

| Síntoma | Causa probable | Solución |
|---------|---------------|----------|
| Contenedores vacíos al cargar | Abriste el HTML con `file://` | Sirve por HTTP (Python o `npx serv`) |
| Error de CORS | Origen no permitido en el backend | Agrega tu puerto a `allowedOrigins` en `WebConfig.java` del backend |
| "No se pudo conectar con el backend" | Backend no está corriendo | Ejecuta `mvn spring-boot:run` desde `impulsus-backend/` |
| Cambios de datos no se reflejan en la UI | Olvidaste llamar `notify()` o no te suscribiste | Revisa que el componente llame `taskManager.notify()` tras mutar datos |
| Rutas de imágenes rotas | Ruta relativa mal resuelta | Usa `resolveLinks` o rutas relativas a `appBase` |

---

## 8. Checklist de tu primera semana

- [ ] Leer `src/js/taskManager.js` y entender el patrón Observer.
- [ ] Leer `src/js/api.js` y conocer los endpoints disponibles.
- [ ] Levantar frontend + backend y verificar que cargan tareas.
- [ ] Crear una tarea desde la UI y confirmar que se guarda en MySQL.
- [ ] Leer un componente completo (ej. `src/components/task-card/card/task-card.js`) para entender template strings.
- [ ] Hacer un cambio pequeño (texto de un botón, estilo de una card) y desplegarlo localmente.
- [ ] Revisar el `README.MD` original para contexto adicional de filosofía y roadmap.

---

¡Bienvenido/a al equipo! Con esto tienes lo esencial para empezar a contribuir a Impulsus.

---

# ✅ 3. DEFENSA TÉCNICA

Si tienes que defender este proyecto en una entrevista técnica de trabajo, aquí tienes un guion estructurado con lo que es, qué hace, para qué sirve y los argumentos técnicos sólidos que puedes presentar.

---

## 1. Pitch de elevador (resumen en 30 segundos)

> "Impulsus es un planificador de tareas minimalista desarrollado con HTML5, CSS3 y JavaScript puro, sin frameworks de frontend. Está inspirado en *El Efecto Compuesto* de Darren Hardy: la idea de que los resultados extraordinarios vienen de la acumulación de pequeñas acciones diarias. Permite crear, organizar y hacer seguimiento de tareas en un tablero Kanban, clasificadas en 8 categorías de impacto de la vida, con persistencia real en un backend Spring Boot + MySQL a través de una API REST. Mi aporte principal fue construir toda la reactividad de la interfaz a mano —patrón Observer, inyección de partials con fetch, y un cliente HTTP centralizado— sin depender de librerías como React o Vue."

---

## 2. Qué es (definición técnica)

- **Frontend estático** (cliente web) construido con tecnologías nativas del navegador: HTML5 semántico, CSS3 con variables y Flexbox/Grid, y JavaScript ES6+.
- **Sin frameworks frontend:** no usa React, Vue, Angular, Svelte ni ningún bundler. Todo el código es JavaScript clásico cargado en orden desde `index.html`.
- **Comunicación con backend:** API REST en `http://localhost:8080/api` implementada con Spring Boot 3.5, Java 21 y MySQL 8.0. El cliente HTTP centralizado (`src/js/api.js`) usa `fetch` para todas las operaciones CRUD de tareas, usuarios, categorías, estados, métricas y comentarios.
- **Persistencia:** las tareas se guardan en MySQL, no en `localStorage`. El `TaskManager` sincroniza la caché en memoria con el backend y notifica a la UI mediante el patrón Observer.

---

## 3. Qué hace (funcionalidades clave)

| Funcionalidad | Descripción | Implementación técnica |
|---------------|-------------|------------------------|
| CRUD de tareas | Crear, editar, eliminar y listar tareas | `TaskManager.addTask/updateTask/deleteTask` → `api.js` → `fetch` al backend |
| Tablero Kanban | Visualización de tareas por columnas de estado | `renderTaskCards()` pinta cada columna con `.map(taskCardTemplate).join("")` |
| 8 categorías de impacto | Clasificación de tareas por área de vida | Componente `task-category` con template strings y CSS dedicado |
| Comentarios por tarea | Agregar, editar y eliminar comentarios en tarjetas | Endpoints `POST/PUT/DELETE /api/tasks/{id}/comments` |
| Métricas del dashboard | Conteos de tareas por estado | Endpoint `GET /api/metrics` y componente `metric-card` |
| Asignación de usuarios | Vincular tareas a usuarios del sistema | Endpoint `GET /api/users` y componente `user-avatar` |
| Reactividad automática | La UI se repinta sola al cambiar los datos | Patrón Observer: `subscribe()` / `notify()` en `TaskManager` |

---

## 4. Para qué sirve (valor del producto)

- **Productividad personal y de equipo ligera:** permite gestionar tareas sin la complejidad de herramientas empresariales (Jira, Asana, Trello con decenas de configuraciones).
- **Enfoque en el efecto compuesto:** refuerza visualmente la inercia de pequeñas acciones diarias, ayudando a los usuarios a mantener constancia en lugar de buscar resultados mágicos inmediatos.
- **Gestión por áreas de vida:** las 8 categorías permiten al usuario ver en qué dimensión (salud, carrera, finanzas, ocio, etc.) está invirtiendo su energía.
- **Responsabilidad radical:** todo lo que se logra o deja de lograr es el reflejo acumulado de las propias elecciones, visibles en el tablero.

---

## 5. Argumentos técnicos fuertes para defender en la entrevista

### A) Arquitectura sin framework — entendés cómo funciona la web debajo de la abstracción

> "Decidí no usar un framework frontend para construir la reactividad a mano. Implementé un **patrón Observer** en el `TaskManager` (`subscribe`/`notify`) para que la UI reaccione a cambios de datos sin acoplamiento directo. También usé **MutationObserver** de la API nativa del navegador para esperar a que existan nodos del DOM inyectados dinámicamente antes de renderizar. Esto demuestra que entiendo el ciclo de vida del DOM, el event loop y la renderización manual, no solo cómo llamar a un `useEffect`."

### B) Patrón de partials con fetch — reutilización de markup sin servidor

> "Como no tengo motor de plantillas del servidor, implementé un sistema de **partials (plantillas parciales)**: fragmentos HTML cargados con `fetch()` e inyectados en contenedores vacíos del shell `index.html`. Las rutas se resuelven desde `document.currentScript.src` para no depender de `location.href`, lo que hace que la app sea portable entre puertos (5500, 3000, etc.). Es el equivalente del `include` de PHP o el `@include` de Blade, pero ejecutado en el navegador."

### C) Singleton como única fuente de verdad

> "Existe una **única instancia de `TaskManager`** expuesta en `window.taskManager` solo para depurar. Todos los componentes leen y mutan a través de ella. Nadie fuera de `TaskManager` toca `taskList` directamente. Las mutaciones son `async` y llaman al backend; cada éxito dispara `notify()` para repintar la UI. Esto evita estados desincronizados y race conditions entre componentes."

### D) Cliente HTTP centralizado

> "Toda la comunicación con el backend está centralizada en `src/js/api.js`. Hay un solo objeto `api` con métodos tipados (`listTasks`, `createTask`, `updateTask`, `deleteTask`, `listUsers`, `getMetrics`, `addComment`, etc.). Si cambia un endpoint, se modifica en un solo lugar. Además, maneja errores de red, respuestas 204, parsing JSON seguro y alertas al usuario mediante `reportApiError`."

### E) CORS y despliegue local realista

> "El frontend debe servirse por HTTP (no funciona con `file://` por los `fetch` de partials). Configuré CORS en el backend para los puertos de desarrollo (5500, 3000). El backend corre en Spring Boot con MySQL 8.0 y ejecuta `schema.sql`/`data.sql` al arrancar, creando un usuario semilla. Esto demuestra que entiendo el entorno de ejecución completo, no solo el frontend aislado."

---

## 6. Ejemplo de respuesta a "¿Cuál fue tu mayor desafío técnico?"

> "El mayor desafío fue lograr reactividad sin framework. Como los componentes se inyectan asíncronamente con `fetch()`, cuando `task-card.js` se ejecuta los contenedores del DOM aún no existen. Resolví esto con un **`MutationObserver`** que observa cambios en `document.body` y reintenta el render hasta que las columnas están disponibles, desconectándose automáticamente al éxito. Combinado con el **patrón Observer** del `TaskManager`, logré que cualquier mutación de datos repinte el tablero automáticamente, sin llamadas manuales a funciones de render desde cada componente."

---

## 7. Ejemplo de respuesta a "¿Qué mejorarías del proyecto?"

> "Migraría a módulos ES (`import/export`) para dejar de depender del orden de carga de scripts en `index.html`. También agregaría un estado de carga (`loading`) y manejo de errores más granular por componente en lugar de `window.alert` genérico. A largo plazo, podría evaluar un framework ligero si la app crece en complejidad, pero el enfoque sin framework fue intencional para mantenerla minimalista y entendible."

---

## 8. Tecnologías y herramientas que demuestras al defenderlo

- **JavaScript ES6+:** clases, `async/await`, `fetch`, `Set`, `Map`, template strings, `MutationObserver`, `document.currentScript`.
- **HTML5/CSS3:** semántica, variables CSS, Flexbox/Grid, responsive design, animaciones.
- **API REST:** diseño de endpoints, códigos de estado HTTP (204, 404, 4xx/5xx), CORS, JSON.
- **Backend (contexto):** Spring Boot 3.5, Java 21, MySQL 8.0, `schema.sql`/`data.sql`.
- **Patrones de diseño:** Singleton, Observer, Partial templates, Centralized HTTP client.
- **Herramientas:** navegador moderno, servidor HTTP local (Python `http.server` o `npx serv`), Git, GitHub.

---

> Este documento es el punto 3 de 5 del proceso de onboarding de la plataforma Impulsus.

---

# ✅ 4. DECISIONES TÉCNICAS

A continuación detallo las decisiones técnicas que tomé al construir Impulsus, qué se hizo, por qué se tomó esa decisión, dónde está la evidencia en el código, qué diría en una entrevista y cuál es el límite honesto de cada solución.

---

## 1. Decisión técnica: Singleton TaskManager como única fuente de verdad

**Qué se hizo:** Creé una única instancia de `TaskManager` en `src/js/app.js:1` expuesta en `window.taskManager` solo para depurar. Todos los componentes leen y mutan a través de esa instancia (`getTasksWithStatus`, `addTask`, `updateTask`, `deleteTask`, `addComment`, etc.). Ningún componente fuera de `TaskManager` toca `taskList` directamente.

**Por qué:** Evitar que cada componente mantenga su propia copia de los datos de tareas, lo que generaría estados desincronizados y race conditions. Al centralizar el estado en un solo objeto, cualquier cambio se refleja automáticamente en toda la UI mediante el patrón Observer (`subscribe`/`notify`).

**Evidencia en el código:**
- `src/js/app.js:1-4`: `const taskManager = new TaskManager(); window.taskManager = taskManager;`
- `src/js/taskManager.js:29-125`: clase completa con `taskList`, `listeners`, `subscribe`, `notify` y todos los métodos de mutación.

**Qué decir en la entrevista:**
"Creé un singleton TaskManager para que sea la única fuente de verdad de las tareas. Ningún componente guarda su propia copia del estado; todos leen y mutan a través de esa instancia. Así evito datos desincronizados entre la UI y el backend, y cualquier cambio se propaga automáticamente a los suscriptores."

**Límite honesto:**
"Esta solución funciona bien para el tamaño actual de la aplicación. Si el proyecto crece a decenas de componentes con estados complejos y anidados, podría necesitar un estado más estructurado (por ejemplo, un store tipo Redux o signals) para evitar que el singleton se vuelva un 'objeto dios' difícil de mantener."

---

## 2. Decisión técnica: Patrón Observer (subscribe/notify) para reactividad sin framework

**Qué se hizo:** Implementé el patrón Observer en `TaskManager` con `subscribe(listener)` y `notify()`. Cada método que muta datos (`addTask`, `updateTask`, `deleteTask`, `addComment`, etc.) termina llamando a `this.notify()`, que ejecuta todos los listeners registrados pasándole `taskList`. El componente `task-card.js` se suscribe al final con `taskManager.subscribe(renderTaskCards)`.

**Por qué:** Como no uso React, Vue ni ningún framework con reactividad incorporada, necesitaba que la UI se repintara sola cuando cambian los datos, sin que cada componente llame manualmente a funciones de render. Esto desacopla la lógica de datos de la lógica de presentación.

**Evidencia en el código:**
- `src/js/taskManager.js:117-124`: métodos `subscribe` y `notify`.
- `src/js/taskManager.js:64-88`: mutaciones que terminan en `this.notify()`.
- `src/components/task-card/task-card.js:89`: `taskManager.subscribe(renderTaskCards);`

**Qué decir en la entrevista:**
"Implementé reactividad manual con el patrón Observer. El TaskManager actúa como subject y los componentes como observers. Cuando se crea, edita o elimina una tarea, el TaskManager notifica automáticamente a todos los suscriptores y el tablero se repinta solo. No hay llamadas manuales a render desde cada componente."

**Límite honesto:**
"El patrón Observer es suficiente para este alcance, pero si la aplicación crece y necesita renderizados selectivos (solo actualizar una tarjeta en lugar de todo el tablero), habría que evolucionar hacia un sistema de suscripción por ID de tarea o un virtual DOM ligero."

---

## 3. Decisión técnica: Partials con fetch() e inyección dinámica de HTML

**Qué se hizo:** `index.html` es un shell con contenedores vacíos (`#sidebar`, `#header`, `#taskColumnsStatus`, `#taskFormModalMount`, `#taskCommentsPanel`). `app.js` los llena inyectando fragmentos HTML externos con `fetch()` mediante `renderPartial(selector, name)` en `src/js/ui.js:31-41`.

**Por qué:** Para reutilizar markup sin duplicar código (DRY) y sin un motor de plantillas del servidor (como PHP Blade, Twig o ERB). Cada componente se escribe una vez en su propio `index.html` y se incluye donde se necesite. Si cambia el sidebar, se edita un solo archivo.

**Evidencia en el código:**
- `src/js/app.js:9-13`: secuencia de `await renderPartial(...)`.
- `src/js/ui.js:31-41`: función `renderPartial` que hace `fetch`, inyecta `innerHTML` y llama a `resolveLinks`.

**Qué decir en la entrevista:**
"Como no tengo un backend que renderice vistas, implementé un sistema de partials con fetch(). El index.html es solo un shell con contenedores vacíos, y cada componente se inyecta dinámicamente. Esto me permite reutilizar HTML sin copiar y pegar, manteniendo el principio DRY."

**Límite honesto:**
"Como usa fetch(), el sitio debe servirse por HTTP; no funciona abriendo el archivo con file://. Además, renderPartial no inyecta CSS ni <script> automáticamente, por eso todos los estilos y scripts se declaran una sola vez en index.html."

---

## 4. Decisión técnica: Rutas relativas al script (document.currentScript.src)

**Qué se hizo:** En `src/js/ui.js:1-7`, calculo `appBase` a partir de `document.currentScript.src` y de ahí derivo `componentsBase`. `renderPartial` usa `componentsBase` para pedir los partials, y `resolveLinks` reescribe rutas relativas de `<a>` e `<img>` contra `appBase`.

**Por qué:** Si cada script resolviera sus rutas contra `location.href`, el resultado cambiaría según desde qué puerto o path se sirva la app. Al basar las rutas en la URL del propio script, la aplicación es portable entre puertos (5500, 3000, etc.) sin romper las rutas de los componentes.

**Evidencia en el código:**
- `src/js/ui.js:1-7`: cálculo de `appBase` y `componentsBase`.
- `src/js/ui.js:17-29`: función `resolveLinks` que reescribe href y src relativos.

**Qué decir en la entrevista:**
"No uso rutas duras contra location.href. Las rutas se resuelven desde document.currentScript.src, así que la base de la aplicación vive en un solo lugar y funciona sin importar desde qué puerto se sirva. Esto evita que las imágenes o los partials fallen al cambiar el entorno de desarrollo."

**Límite honesto:**
"El proyecto no usa módulos ES, así que no hay import.meta.url. Si migramos a módulos ES, tendríamos que adaptar este mecanismo para usar import.meta.url en lugar de document.currentScript."

---

## 5. Decisión técnica: MutationObserver para esperar a que existen nodos del DOM inyectados asíncronamente

**Qué se hizo:** Cuando `task-card.js` se ejecuta, los contenedores de las columnas aún no existen porque se inyectan con fetch() de forma asíncrona. Uso `MutationObserver` en `taskManager.js` para observar cambios en `document.body` y reintentar `renderTaskCards()` hasta que los contenedores están disponibles; al lograr el primer render exitoso, `observer.disconnect()` lo apaga.

**Por qué:** Los componentes se cargan en orden desde `index.html`, pero los partials se inyectan asíncronamente. Sin este mecanismo, el script de las tarjetas intentaría renderizar antes de que existan los nodos del DOM y fallaría silenciosamente.

**Evidencia en el código:**
- `src/js/taskManager.js:100-111`: bloque de MutationObserver que observa `document.body` con `{ childList: true, subtree: true }`.

**Qué decir en la entrevista:**
"Como los partials se inyectan asíncronamente con fetch, los nodos del DOM no existen inmediatamente cuando se ejecutan los scripts de los componentes. Usé MutationObserver para esperar a que aparezcan los contenedores antes de renderizar, y me desconecto automáticamente una vez logrado el primer render exitoso."

**Límite honesto:**
"MutationObserver puede ser costoso si se usa en exceso o en páginas muy grandes. Aquí solo se usa una vez al arranque y se desconecta, por lo que el impacto es mínimo. Para aplicaciones más complejas, preferiría un ciclo de vida de componentes más explícito."

---

## 6. Decisión técnica: Cliente HTTP centralizado en api.js

**Qué se hizo:** Toda la comunicación con el backend está centralizada en un solo objeto `api` en `src/js/api.js:40-83` con métodos tipados (`listTasks`, `getTask`, `createTask`, `updateTask`, `deleteTask`, `listUsers`, `listCategories`, `listStatuses`, `getMetrics`, `addComment`, `updateComment`, `deleteComment`). Todas las mutaciones pasan por `apiRequest` que maneja fetch, parsing JSON, errores de red y respuestas 204/4xx/5xx.

**Por qué:** Evitar hacer fetch suelto en cada componente. Si cambia un endpoint, una cabecera o la forma de manejar errores, se modifica en un solo lugar. Además, garantiza un comportamiento consistente (Content-Type JSON, manejo de errores con `reportApiError`, alertas al usuario).

**Evidencia en el código:**
- `src/js/api.js:1-38`: función `apiRequest` genérica.
- `src/js/api.js:40-83`: objeto `api` con todos los endpoints.
- `src/js/api.js:85-87`: función `reportApiError`.

**Qué decir en la entrevista:**
"Centralicé toda la comunicación con el backend en un cliente HTTP único (api.js). No hay fetch suelto en los componentes. Si cambia un endpoint o necesito agregar autenticación, lo hago en un solo lugar. También manejo errores de red, respuestas vacías (204) y parsing JSON seguro de forma consistente."

**Límite honesto:**
"Actualmente no hay manejo de autenticación (tokens JWT, headers de autorización) ni reintentos automáticos ante fallos de red. Si el proyecto añade login y sesiones, habría que extender apiRequest para inyectar headers de auth y agregar una estrategia de reintento."

---

## 7. Decisión técnica: No usar localStorage para tareas (persistencia en backend)

**Qué se hizo:** Las tareas ya no se persisten en localStorage. El cliente HTTP en `src/js/api.js` centraliza toda la comunicación con el backend Spring Boot (`http://localhost:8080/api`), y las tareas se guardan y consultan desde MySQL. `localStorage` solo se usa para otras finalidades distintas al almacenamiento de tareas.

**Por qué:** LocalStorage es volátil (se borra al limpiar datos del navegador), no es compartido entre dispositivos ni pestañas de forma confiable, y no ofrece integridad transacional. Al usar un backend real con MySQL, las tareas persisten incluso si se reinicia el servidor, se accede desde otro navegador o se necesita escalar a múltiples usuarios.

**Evidencia en el código:**
- `src/js/taskManager.js:37-50`: `load()` llama a `api.listTasks()` (GET /api/tasks) y carga los datos en memoria.
- `src/js/api.js:41-44`: `listTasks` consulta `GET /api/tasks`.
- README.MD línea 31: "Las tareas se guardan y consultan desde el backend Spring Boot... localStorage ya no se usa como fuente de verdad para las tareas."

**Qué decir en la entrevista:**
"Decidí no usar localStorage como fuente de verdad para las tareas porque es volátil y no escala. En su lugar, las tareas se persisten en un backend Spring Boot con MySQL a través de una API REST. Esto garantiza persistencia real, integridad de datos y posibilidad de acceso multiusuario."

**Límite honesto:**
"La aplicación depende totalmente de que el backend esté levantado. Si el backend cae, el frontend no puede cargar ni guardar tareas. Para mejorar la experiencia offline, podría agregarse una capa de caché local con sincronización posterior (background sync o IndexedDB) cuando el backend vuelva a estar disponible."

---

> Este documento es el punto 4 de 5 del proceso de onboarding de la plataforma Impulsus.

---

# ✅ 5. PREGUNTAS TÉCNICAS

A continuación encontrarás las preguntas técnicas más probables que te puedan hacer en una entrevista sobre este proyecto, con una respuesta recomendada, la evidencia en el código y un límite honesto o mejora que puedes mencionar para demostrar madurez técnica.

---

## 1. ¿Cómo logras reactividad en la interfaz sin usar un framework como React o Vue?

**Respuesta recomendada:**
Implementé el patrón Observer en el `TaskManager` con métodos `subscribe()` y `notify()`. El `TaskManager` es un singleton que guarda la lista de tareas en memoria. Cada vez que se mutan los datos (`addTask`, `updateTask`, `deleteTask`, `addComment`, etc.), se llama a `this.notify()`, que ejecuta todos los listeners registrados pasándoles la lista actualizada. Los componentes se suscriben al `TaskManager` y se encargan de repintarse. Además, uso `MutationObserver` de la API nativa del navegador para esperar a que existen nodos del DOM inyectados asíncronamente antes de renderizar por primera vez.

**Evidencia:**
- `src/js/taskManager.js:29-125` — clase `TaskManager` con `listeners`, `subscribe`, `notify` y mutaciones que terminan en `this.notify()`.
- `src/js/taskManager.js:100-111` — `MutationObserver` observando `document.body` para esperar contenedores inyectados con `fetch`.
- `src/components/task-card/task-card.js:89` — `taskManager.subscribe(renderTaskCards);`

**Límite honesto:**
"Este patrón funciona bien para el alcance actual, pero si la aplicación crece y necesita renderizados selectivos (actualizar solo una tarjeta en lugar de todo el tablero), habría que evolucionar hacia un sistema de suscripción por ID de tarea o un virtual DOM ligero."

---

## 2. ¿Cómo se cargan los componentes de la interfaz si no usas un motor de plantillas?

**Respuesta recomendada:**
`index.html` es un shell con contenedores vacíos (`#sidebar`, `#header`, `#taskColumnsStatus`, `#taskFormModalMount`, `#taskCommentsPanel`). Los componentes se inyectan dinámicamente con `fetch()` mediante la función `renderPartial(selector, name)` en `src/js/ui.js`. Cada componente tiene su propio archivo `index.html` con el markup y se carga bajo demanda. Así se reutiliza HTML sin duplicar código (DRY) y sin depender de un servidor que renderice vistas.

**Evidencia:**
- `src/js/app.js:9-13` — secuencia de `await renderPartial(...)` para inyectar sidebar, header, columnas, formulario y comentarios.
- `src/js/ui.js:31-41` — función `renderPartial` que hace `fetch`, inyecta `innerHTML` y llama a `resolveLinks`.

**Límite honesto:**
"Como usa `fetch()`, el sitio debe servirse por HTTP; no funciona abriendo el archivo con `file://`. Además, `renderPartial` no inyecta CSS ni `<script>` automáticamente, por eso todos los estilos y scripts se declaran una sola vez en `index.html`."

---

## 3. ¿Cómo resuelves las rutas de los componentes sin depender de `location.href`?

**Respuesta recomendada:**
En `src/js/ui.js` calculo `appBase` a partir de `document.currentScript.src` y de ahí derivo `componentsBase`. Todas las rutas de los partials se resuelven contra esa base. Así, si la app se sirve desde el puerto 5500, 3000 o cualquier otro, las rutas de los componentes siguen funcionando sin romperse.

**Evidencia:**
- `src/js/ui.js:1-7` — cálculo de `appBase` y `componentsBase` usando `document.currentScript.src`.
- `src/js/ui.js:17-29` — función `resolveLinks` que reescribe `href` y `src` relativos contra `appBase`.

**Límite honesto:**
"El proyecto no usa módulos ES, así que no hay `import.meta.url`. Si migramos a módulos ES, tendríamos que adaptar este mecanismo para usar `import.meta.url` en lugar de `document.currentScript`."

---

## 4. ¿Cómo se comunica el frontend con el backend y dónde centralizaste esa lógica?

**Respuesta recomendada:**
Toda la comunicación con el backend está centralizada en un solo objeto `api` en `src/js/api.js`. Tiene métodos tipados para cada endpoint (`listTasks`, `createTask`, `updateTask`, `deleteTask`, `listUsers`, `listCategories`, `listStatuses`, `getMetrics`, `addComment`, `updateComment`, `deleteComment`). Todas las peticiones pasan por `apiRequest`, que maneja `fetch`, parsing JSON, errores de red, respuestas 204 y códigos 4xx/5xx con alertas al usuario mediante `reportApiError`.

**Evidencia:**
- `src/js/api.js:1-38` — función `apiRequest` genérica.
- `src/js/api.js:40-83` — objeto `api` con todos los endpoints.
- `src/js/api.js:85-87` — función `reportApiError`.

**Límite honesto:**
"Actualmente no hay manejo de autenticación (tokens JWT, headers de autorización) ni reintentos automáticos ante fallos de red. Si el proyecto añade login y sesiones, habría que extender `apiRequest` para inyectar headers de auth y agregar una estrategia de reintento."

---

## 5. ¿Por qué no usas `localStorage` para guardar las tareas?

**Respuesta recomendada:**
Decidí no usar `localStorage` como fuente de verdad para las tareas porque es volátil (se borra al limpiar datos del navegador), no se comparte entre dispositivos ni pestañas de forma confiable, y no ofrece integridad transacional. En su lugar, las tareas se persisten en un backend Spring Boot con MySQL a través de una API REST (`http://localhost:8080/api`). El `TaskManager` carga los datos al arranque con `GET /api/tasks` y cada mutación se envía al backend antes de actualizar la UI.

**Evidencia:**
- `src/js/taskManager.js:37-50` — `load()` llama a `api.listTasks()` y carga los datos en memoria.
- `src/js/api.js:41-44` — `listTasks` consulta `GET /api/tasks`.
- `README.MD` línea 31: "localStorage ya no se usa como fuente de verdad para las tareas."

**Límite honesto:**
"La aplicación depende totalmente de que el backend esté levantado. Si el backend cae, el frontend no puede cargar ni guardar tareas. Para mejorar la experiencia offline, podría agregarse una capa de caché local con sincronización posterior (IndexedDB o background sync)."

---

## 6. ¿Qué harías si necesitas agregar un nuevo tipo de componente o funcionalidad a la interfaz?

**Respuesta recomendada:**
Crearía un nuevo componente bajo `src/components/` siguiendo la estructura existente (su propio `index.html`, `.js` y `.css`). Si el componente necesita mostrar datos dinámicos, exportaría una función de template string que reciba los datos y devuelva HTML. Luego lo inyectaría en `app.js` con `renderPartial` si es markup estático, o lo suscribiría al `TaskManager` si depende de los datos de tareas. No hay módulos ES, así que el nuevo script se agregaría en el orden de carga de `index.html`.

**Evidencia:**
- `src/components/` — cada componente tiene su propia carpeta con `index.html`, `.js` y `.css`.
- `src/js/app.js:9-13` — ejemplo de cómo se inyectan nuevos partials.
- `src/index.html:69-92` — orden de carga de scripts clásicos.

**Mejora que podrías proponer:**
"Para escalar, migraría a módulos ES (`import/export`) para dejar de depender del orden manual de scripts en `index.html`. También podría agregar un sistema de registro de componentes para evitar editar `app.js` cada vez que se agregue uno nuevo."

---

## 7. ¿Qué pasa si el backend no está disponible cuando el usuario abre la app?

**Respuesta recomendada:**
Si el backend no está corriendo, `taskManager.load()` falla al llamar a `api.listTasks()` porque `fetch` lanza un error de conexión. El `TaskManager` captura el error con `try/catch`, lo imprime en consola y llama a `notify()` igual, por lo que la UI se renderiza vacía (sin tareas). El usuario verá un tablero sin datos y, si intenta crear o editar una tarea, recibirá un `window.alert` con el mensaje de error a través de `reportApiError`.

**Evidencia:**
- `src/js/taskManager.js:37-50` — `try/catch` en `load()` que captura errores de `api.listTasks()`.
- `src/js/api.js:13-18` — bloque `try/catch` alrededor de `fetch` que lanza error si no se puede conectar.
- `src/js/api.js:85-87` — `reportApiError` muestra `window.alert`.

**Límite honesto:**
"Actualmente no hay modo offline ni caché local. Si el backend cae, la app no puede funcionar. Una mejora sería agregar IndexedDB para almacenar las últimas tareas vistas y permitir crear tareas localmente con sincronización posterior cuando el backend vuelva a estar disponible."

---

> Este documento es el punto 5 de 5 del proceso de onboarding de la plataforma Impulsus.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi Rol en el Proyecto

Fui el **desarrollador frontend principal y arquitecto de frontend** de Impulsus. Mis responsabilidades abarcaron desde la concepción técnica hasta la implementación completa del cliente web:

- **Arquitectura frontend:** Diseñé la estructura de la aplicación sin frameworks (React, Vue, Angular), definiendo los patrones de diseño y la organización de carpetas.
- **Implementación de la reactividad:** Construí el sistema de estado y sincronización de la UI a mano (singleton `TaskManager`, patrón Observer, `MutationObserver`) para que la interfaz reaccionara automáticamente a los cambios de datos.
- **Integración con el backend:** Desarrollé el cliente HTTP centralizado (`api.js`) que se comunica con la API REST de Spring Boot para tareas, usuarios, categorías, estados, métricas y comentarios.
- **Desarrollo de componentes:** Creé los componentes reutilizables (tarjetas Kanban, métricas, comentarios, formularios, sidebar, header, chips, tooltips, avatares) siguiendo el patrón de partials con `fetch()`.
- **Toma de decisiones técnicas:** Elegí no usar `localStorage` para tareas, optar por persistencia real en MySQL vía backend, y resolver las rutas de componentes desde `document.currentScript.src` para portabilidad entre puertos.

---

## Aprendizajes Técnicos

### 1. Reactividad sin frameworks
Aprendí que no necesitas un framework para tener una UI reactiva. Implementar el patrón Observer (`subscribe`/`notify`) a mano te obliga a entender profundamente cómo fluyen los datos, quién es el propietario del estado y cómo se propagan los cambios al DOM. Esto te da un control total y elimina dependencias innecesarias.

### 2. Manejo del DOM y carga asíncrona
El uso de `fetch()` para inyectar partials me enseñó que los scripts no siempre encuentran los nodos del DOM listos al ejecutarse. Aprendí a usar `MutationObserver` para esperar a que existan los contenedores antes de renderizar, y a desconectar el observer una vez logrado el objetivo, evitando fugas de memoria.

### 3. Arquitectura de cliente HTTP centralizado
Centralizar toda la comunicación con el backend en un solo objeto `api` evita código duplicado, facilita el manejo de errores consistente (errores de red, respuestas 204, 4xx/5xx) y simplifica futuros cambios (por ejemplo, agregar autenticación o reintentos) en un solo lugar.

### 4. Rutas relativas al script
Resolver rutas desde `document.currentScript.src` en lugar de `location.href` hace que la aplicación sea portable entre diferentes puertos y entornos de desarrollo sin romper las referencias a imágenes, partials ni enlaces.

### 5. Persistencia real vs. localStorage
Entendí las limitaciones de `localStorage` (volátil, no compartido entre dispositivos, sin integridad transacional) y el valor de persistir en una base de datos real (MySQL) a través de una API REST, garantizando que los datos sobrevivan a reinicios y sean accesibles desde múltiples clientes.

---

## Aprendizajes Profesionales y Blandos

### 1. Pensar antes de codificar
Al no tener un framework que tome decisiones por mí, tuve que diseñar la arquitectura antes de escribir código. Aprendí que definir patrones claros (singleton, observer, partials) al inicio evita reescribir todo el proyecto después.

### 2. Comunicar decisiones técnicas
Defender por qué no usamos un framework popular, o por qué elegimos un patrón sobre otro, requiere argumentar con fundamento técnico y no por preferencia personal. Esto me ayudó a hablar con seguridad en entrevistas y revisiones de código.

### 3. Madurez para reconocer límites
Cada decisión tiene un techo. Reconocer que el singleton TaskManager puede convertirse en un "objeto dios" si el proyecto crece, o que MutationObserver no escala para páginas enormes, demuestra madurez técnica y capacidad de evolucionar la solución.

### 4. Documentar para otros (y para el futuro yo)
Escribir este documento de onboarding me obligó a ordenar mis ideas, explicar el "por qué" de cada decisión y dejar evidencia en el código. Un proyecto bien documentado es más fácil de mantener, escalar y delegar.

---

## Qué haría diferente si volviera a empezar

| Área | Qué haría | Por qué |
|------|-----------|---------|
| Módulos JS | Usaría módulos ES (`import/export`) | Para dejar de depender del orden manual de scripts en `index.html` y evitar conflictos de nombres globales. |
| Gestión de estado | Evaluaría un store más estructurado | Si el proyecto crece, un patrón tipo Redux o signals permitiría renderizados selectivos por ID de tarea en lugar de repintar todo el tablero. |
| Manejo de errores | Agregaría estados de carga (`loading`) | En lugar de `window.alert` genérico, mostraría spinners y mensajes inline por componente para mejor UX. |
| Autenticación | Implementaría JWT desde el inicio | Para proteger endpoints y asociar tareas a usuarios autenticados, no solo a un usuario semilla. |
| Offline-first | Agregaría IndexedDB con sincronización | Para que la app funcione sin backend y se sincronice cuando vuelva a estar disponible. |

---