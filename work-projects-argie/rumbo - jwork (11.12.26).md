# 1. ONBOARDING DE LA PLATAFORMA
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## A. ¿Qué es este proyecto? ¿Qué hace y para qué sirve?

Jockey Cowork Web es una aplicación web corporativa construida con Next.js 15, React 19 y TypeScript. Es el portal digital de JWORK OFICINAS (espacios de coworking de Jockey Plaza), cuyo lema es "Alquiler de espacios de coworking".

### ¿Qué hace?

La plataforma cumple dos funciones principales en una sola aplicación:

1. **Sitio web público (landing page)**: Presenta los planes de coworking, galerías de oficinas, ubicación, servicios ofrecidos y un formulario de contacto para captar clientes.
2. **Portal de usuarios y administración**: Área autenticada donde los clientes pueden gestionar su perfil, suscribirse a planes, realizar pagos y consultar su historial; y donde los administradores pueden gestionar usuarios, planes e historial de pagos.

### Para qué sirve

Sirve como canal de venta y autogestión del espacio de coworking: permite a usuarios interesados conocer los servicios, contratar un plan y pagar en línea, y al equipo operativo administrar membresías sin procesos manuales.

### Stack tecnológico clave

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 15 |
| UI | React 19 |
| Componentes | TypeScript + Diseño atómico |
| Autenticación | Auth0 |
| Estado global | Zustand |
| Pagos | Culqi |
| HTTP client | Axios |
| API externa | http://54.205.145.77/api/v1 |
| Contenedores | Docker (Node 20 Alpine) |
| Estructura de componentes | Átomos → Moléculas → Organismos → Templates → Páginas |

### Rutas principales

- `/` — Landing page pública (Hero, Planes, Galería, Servicios, Ubicación, Contacto)
- `/perfil/*` — Área del usuario regular (cuenta, planes, proceso de compra, detalle de pago)
- `/admin/*` — Área de administrador (cuenta, historial de pagos, historial de usuarios)
- `/auth-redirect`, `/verify-email`, `/legales`, `/sobre-jockey-plaza`, `/detalle-de-pago`, `/plan`

---

## B. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Título: Problema que resuelve

**El problema: la gestión manual y descentralizada de un espacio de coworking.**

Sin una plataforma como esta, un coworking enfrenta estas dificultades reales:

1. **Captación limitada**: Depender de contacto telefónico, correo o visitas presenciales para dar a conocer planes y disponibilidad de oficinas.
2. **Contratos y pagos manuales**: Procesos de suscripción, renovación y cobro realizados por correo o en persona, propensos a errores y demoras.
3. **Falta de autogestión del cliente**: El usuario no puede consultar su plan, historial de pagos ni facturas sin pedir soporte.
4. **Visibilidad operativa ciega**: El administrador no tiene un panel centralizado con historial de usuarios, pagos pendientes o reportes de ocupación.
5. **Experiencia fragmentada**: Información dispersa en redes sociales, WhatsApp y hojas de cálculo, sin una única fuente de verdad.

### ¿Es un problema real en el mercado?

Sí. Es un problema muy real y creciente, por varias razones:

- El modelo de coworking y espacios de trabajo flexibles se expandió masivamente tras la pandemia y sigue en auge en Latinoamérica y el mundo.
- Los clientes actuales (freelancers, pymes, equipos remotos) esperan experiencias digitales de self-service: ver precios, reservar y pagar en línea sin intervención humana.
- Los operadores de coworking necesitan digitalizar operaciones (cobros recurrentes, gestión de membresías, reportes) para escalar sin aumentar proporcionalmente su equipo administrativo.
- Existe una demanda real de plataformas de gestión de membresías y pagos recurrentes en el sector inmobiliario flexible y de oficinas compartidas.

Este proyecto ataca ese problema directamente: unifica la presencia web, la venta de planes, los pagos en línea (Culqi) y la administración de usuarios en una sola plataforma.

---

## C. Estructura, arquitectura y entorno de ejecución

### Estructura del proyecto

```
coworking/
├── src/
│   ├── app/                 # Next.js App Router (rutas, layouts, API routes)
│   │   ├── admin/           # Módulo de administración
│   │   ├── api/             # Route handlers (auth, getToken)
│   │   ├── perfil/          # Área de usuario regular
│   │   ├── plan/, proceso-de-compra/, detalle-de-pago/
│   │   ├── page.tsx         # Landing page pública
│   │   ├── layout.tsx       # Layout raíz (Header, Footer, proveedores)
│   │   └── middleware.ts    # Middleware de Auth0 (control de acceso por rol)
│   ├── components/          # Diseño atómico
│   │   ├── atoms/           # Elementos atómicos (inputs, íconos, snippets)
│   │   ├── molecules/       # Compuestos simples (tarjetas, galerías, carrusel)
│   │   ├── organisms/       # Componentes complejos (Header, Footer, formularios)
│   │   └── templates/       # Secciones de página (Hero, Plans, Location, etc.)
│   ├── store/               # Stores de Zustand (usuario, planes, pagos, admin)
│   ├── context/             # Contextos de React (PaymentFlow)
│   ├── providers/           # Proveedores (AppProvider, AuthProvider)
│   ├── lib/                 # Utilidades (fetch token, axios configurado)
│   ├── config/              # Configuración (axios instance)
│   ├── hooks/               # Hooks personalizados (permisos, cálculo de precios)
│   ├── data/                # Datos estáticos (planes, oferta, ubicación, galería)
│   ├── interfaces/          # Interfaces y tipos TypeScript
│   └── utils/               # Utilidades varias (descarga de archivos)
├── public/                  # Archivos estáticos
├── Dockerfile               # Imagen Node 20 Alpine
├── docker-compose.yml       # Orquestación de contenedores
├── next.config.js           # Configuración de Next.js (alias @/ → src/)
├── tailwind.config.ts       # Tailwind con tokens de marca JWORK
├── tsconfig.json            # Configuración TypeScript estricto
├── .env                     # Variables de entorno (Auth0, Culqi, API)
└── package.json             # Dependencias y scripts
```

### Arquitectura

- **Frontend monorepo (Next.js App Router)**: Renderizado híbrido (SSR/SSG/CSR) con componentes de servidor y cliente (`'use client'` donde se requiere interactividad).
- **Autenticación delegada a Auth0**: Login, sesiones y JWT gestionados por Auth0. El middleware de edge (`middleware.ts`) intercepta rutas `/admin/*` y `/perfil/*`, lee los permisos del usuario (`read:admin`) y redirige según el rol (admin ↔ usuario regular).
- **Estado global con Zustand**: Stores especializados por dominio (`userProvider`, `usePlans`, `usePayment`, `useAdminReports`, `contactsProvider`, `claimsProvider`, `subscriptionMembersProvider`) que persisten sesión y datos en js-cookie/localStorage.
- **Capa de datos**: Axios configurado (`src/config/axios.ts`) contra una API externa en `http://54.205.145.77/api/v1` (instancia AWS EC2). Obtención de token vía `src/lib/fetch/fetchToken.ts`.
- **Pagos**: Integración con Culqi (`NEXT_PUBLIC_CULQI_PUBLIC_KEY`) para pagos en línea de planes de coworking.
- **Diseño atómico**: Separación clara de responsabilidades de UI: átomos → moléculas → organismos → plantillas → páginas.
- **Middleware de control de acceso**: Protege rutas por rol de usuario, evitando que admins entren en áreas de clientes y viceversa.

### Entorno de ejecución

- **Desarrollo local**: `npm run dev` (Next.js con Turbopack en `http://localhost:3000`).
- **Producción**: `npm run build && npm run start`.
- **Contenedorización**: Docker (`node:20-alpine`) orquestado con Docker Compose. Nombre del contenedor: `jockey-cowork-web`. Puerto expuesto configurable vía `PORT` (por defecto 3000).
- **Variables de entorno críticas**:
  - `AUTH0_SECRET`, `AUTH0_BASE_URL`, `AUTH0_ISSUER_BASE_URL`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, `AUDIENCE` — configuración de Auth0.
  - `BASE_URL`, `LOGIN_REDIRECT_URL` — URLs de redirección post-login.
  - `NEXT_PUBLIC_API_BASE_URL` — endpoint de la API backend.
  - `NEXT_PUBLIC_CULQI_PUBLIC_KEY` — llave pública de Culqi para pagos.
- **Despliegue**: Compatible con Vercel (Next.js nativo) o cualquier proveedor que soporte Docker/Node.js.
- **Estilos**: Tailwind CSS con tokens de marca propios de JWORK (`black-jwork`, `pink-jwork`, `gold-jwork`, `beige-jwork`, `gray-jwork`) y tipografía Work Sans.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

## Requisitos previos

- Node.js 20+ (se recomienda usar nvm o fnm)
- npm, yarn, pnpm o bun
- Docker y Docker Compose (opcional, para despliegue contenedorizado)
- Cuenta de Auth0 con credenciales configuradas (Dominio, Client ID, Client Secret, Secret, Audience)
- Cuenta de Culqi con llave pública de pruebas o producción

## Instalación y ejecución local

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd coworking

# Instalar dependencias
npm install

# Copiar variables de entorno (si existe template)
cp .env.example .env   # o crear .env manualmente

# Ejecutar en modo desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

### Scripts disponibles en package.json

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo con Turbopack |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | ESLint |

## Variables de entorno críticas (.env)

El archivo `.env` no se sube a git (está en `.gitignore`). Debes crearlo localmente con estas variables:

```
NEXT_PUBLIC_API_BASE_URL=http://54.205.145.77/api/v1
BASE_URL=http://localhost:3000/
AUTH0_BASE_URL=$BASE_URL
AUTH0_ISSUER_BASE_URL=https://tu-dominio.us.auth0.com
AUTH0_CLIENT_ID=tu_client_id
AUTH0_CLIENT_SECRET=tu_client_secret
AUTH0_SECRET=un_secreto_aleatorio_de_almenos_32_caracteres
AUDIENCE=jockey-cowork-auth-ident
LOGIN_REDIRECT_URL=$BASE_URL/inicio
NEXT_PUBLIC_CULQI_PUBLIC_KEY=pk_test_tu_llave_publica
```

**Importante:** nunca commitees `.env`. Los secretos de Auth0 y Culqi son sensibles.

## Estructura de carpetas clave

```
src/
├── app/                # Next.js App Router (rutas, layouts, API routes)
│   ├── admin/          # Módulo de administración (solo rol admin)
│   ├── perfil/         # Área de usuario regular
│   ├── api/            # Route handlers (auth, getToken)
│   ├── layout.tsx      # Layout raíz (Header, Footer, proveedores)
│   ├── middleware.ts   # Middleware de Auth0: protege /admin y /perfil
│   └── page.tsx        # Landing page pública
├── components/         # Diseño atómico
│   ├── atoms/          # Elementos básicos (inputs, íconos, snippets)
│   ├── molecules/      # Compuestos simples (tarjetas, galerías)
│   ├── organisms/      # Componentes complejos (Header, Footer, formularios)
│   └── templates/      # Secciones de página (Hero, Plans, Location...)
├── store/              # Stores de Zustand (usuario, planes, pagos, admin)
├── providers/          # Proveedores (AppProvider, AuthProvider)
├── context/            # Contextos de React (PaymentFlow)
├── lib/                # Utilidades (fetchToken, axios)
├── config/             # Configuración (axios instance)
├── hooks/              # Hooks personalizados (permisos, cálculo de precios)
├── data/               # Datos estáticos (planes, oferta, ubicación)
├── interfaces/         # Interfaces y tipos TypeScript
└── utils/              # Utilidades varias
```

## Convenciones de código

- TypeScript estricto (`strict: true` en `tsconfig.json`). No uses `any` sin justificación.
- Alias de ruta: `@/` apunta a `src/`. Ejemplo: `import { Button } from '@/components/atoms/...'`
- `'use client'` obligatorio en componentes que usen hooks, estado o interactividad del navegador.
- Componentes de servidor por defecto en `app/`. Usa `'use client'` solo cuando sea necesario.
- Tailwind CSS con tokens de marca JWORK: `black-jwork`, `pink-jwork`, `gold-jwork`, `beige-jwork`, `gray-jwork`.
- Tipografía: Work Sans.

## Autenticación y control de acceso (Auth0)

La autenticación está delegada a Auth0 mediante `@auth0/nextjs-auth0`.

### Middleware (`src/app/middleware.ts`)

- Intercepta rutas `/admin/:path*` y `/perfil/:path*`.
- Lee los permisos de la sesión (`session.user.permissions`).
- Si el usuario tiene permiso `read:admin`, se considera administrador.
- Redirecciones:
  - Admin accediendo a `/perfil/*` → `/admin/cuenta`
  - Usuario regular accediendo a `/admin/*` → `/perfil/cuenta`

### Protección de rutas

Las páginas protegidas deben validar la sesión en el cliente. El middleware solo redirige según rol; no reemplaza la validación de Auth0 en componentes cliente.

## Gestión de estado (Zustand)

Los stores están en `src/store/`:

| Store | Archivo | Propósito |
|-------|---------|-----------|
| Usuario | `userProvider.ts` | Sesión y datos del usuario logueado |
| Planes | `usePlans.ts` | Catálogo y selección de planes |
| Pagos | `usePayment.ts` | Flujo de pago y Culqi |
| Reportes admin | `useAdminReports.ts` | Reportes para administradores |
| Contactos | `contactsProvider.ts` | Formularios de contacto |
| Miembros suscripción | `subscriptionMembersProvider.ts` | Gestión de miembros |
| Claims | `claimsProvider.ts` | Reclamos/claims |

Ejemplo de uso:

```ts
import { useUserStore } from '@/store/userProvider'

const { user, setUser, login, logout } = useUserStore()
```

## Capa de datos y API

- Axios configurado en `src/config/axios.ts` contra `NEXT_PUBLIC_API_BASE_URL`.
- Token de autenticación: `src/lib/fetch/fetchToken.ts` obtiene el token para llamadas al backend.
- API externa: `http://54.205.145.77/api/v1` (instancia AWS EC2). Verifica que esté accesible desde tu red.

## Pagos (Culqi)

- Se integra Culqi para pagos en línea de planes de coworking.
- Llave pública: `NEXT_PUBLIC_CULQI_PUBLIC_KEY` en `.env`.
- Flujo manejado en el contexto `PaymentFlowContext` y store `usePayment`.

## Rutas principales

| Ruta | Descripción | Acceso |
|------|-------------|--------|
| `/` | Landing page pública | Público |
| `/perfil/*` | Área de usuario regular | Autenticado (no admin) |
| `/admin/*` | Panel de administración | Autenticado (rol admin) |
| `/auth-redirect` | Redirección post-login Auth0 | Público |
| `/verify-email` | Verificación de email | Público |
| `/plan` | Detalle de planes | Público |
| `/proceso-de-compra` | Checkout | Autenticado |
| `/detalle-de-pago` | Detalle de pago | Autenticado |
| `/legales` | Términos y condiciones | Público |
| `/sobre-jockey-plaza` | Acerca de | Público |

## Comandos útiles con Docker

```bash
# Levantar contenedores (desarrollo)
docker-compose up

# Levantar en segundo plano
docker-compose up -d

# Detener
docker-compose down

# Rebuild sin caché
docker-compose build --no-cache

# Ver logs
docker-compose logs -f

# Ejecutar comando dentro del contenedor
docker-compose exec app npm install <paquete>
```

## Alertas importantes para nuevos integrantes

1. No commitees `.env` ni archivos con secretos reales.
2. Auth0: asegúrate de que las URLs permitidas en el dashboard de Auth0 incluyan `http://localhost:3000` (y tu dominio de producción).
3. Culqi: usa llaves de prueba (`pk_test_...`) en desarrollo y llaves de producción solo en entorno productivo.
4. Middleware: si agregas nuevas rutas protegidas, actualiza el matcher en `src/app/middleware.ts`.
5. Build de producción: `npm run build` fallará si hay errores de TypeScript. Corrige antes de hacer push.
6. Imágenes y fuentes: las fuentes se cargan de Google Fonts (Material Icons). Verifica conectividad si no se ven íconos.

## ¿Dónde empezar?

1. Ejecuta `npm run dev` y navega a `http://localhost:3000`.
2. Revisa `src/app/page.tsx` para entender la landing page.
3. Revisa `src/app/middleware.ts` para entender el control de acceso.
4. Explora `src/store/` para ver cómo se maneja el estado global.
5. Revisa `src/components/templates/` para ver las secciones de la página principal.

---

# 3. DEFENSA TÉCNICA

## Presentación del proyecto (Elevator Pitch)

JWORK es una plataforma web para el alquiler y gestión de espacios de coworking. Unifica tres funciones en una sola aplicación: una landing page pública para captar clientes, un portal de autogestión donde los usuarios contratan planes y pagan en línea, y un panel de administración para que el operador gestione membresías, pagos y usuarios. Está construida con Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, autenticación con Auth0, estado global con Zustand, pagos con Culqi y desplegable con Docker.

## ¿Qué hace técnicamente?

- **Renderizado híbrido**: Next.js App Router con componentes de servidor por defecto y `'use client'` solo donde hay interactividad, optimizando SEO y performance de la landing pública.
- **Autenticación y autorización delegada**: Auth0 maneja login, sesiones y JWT. Un middleware de edge (`src/app/middleware.ts`) lee los permisos del usuario (`read:admin`) y redirige automáticamente entre rutas `/admin/*` y `/perfil/*` según el rol, evitando accesos cruzados.
- **Estado global descentralizado**: Múltiples stores de Zustand (`userProvider`, `usePlans`, `usePayment`, `useAdminReports`, etc.) separan el dominio del usuario, planes, pagos y reportes, con persistencia mediante cookies/localStorage.
- **Integración de pagos**: Flujo de checkout con Culqi, gestionado vía `PaymentFlowContext` y el store de pagos, permitiendo cobros recurrentes en línea.
- **Capa de datos**: Axios configurado contra una API externa (`http://54.205.145.77/api/v1`) con obtención de token dedicada (`fetchToken.ts`).
- **Arquitectura de componentes atómicos**: Organización atoms → molecules → organisms → templates, facilitando reutilización y mantenimiento de la UI.
- **Contenedores**: Docker (`node:20-alpine`) + Docker Compose para entornos consistentes de desarrollo y producción.

## ¿Para qué sirve en el negocio?

Resuelve la gestión manual y descentralizada de un coworking: digitaliza la captación de clientes, la venta de planes, los pagos en línea y la administración operativa en una única plataforma. El cliente se autogestiona (perfil, historial, pagos) y el operador tiene visibilidad centralizada (usuarios, pagos, reportes) sin depender de hojas de cálculo o WhatsApp.

## Puntos fuertes para defender en entrevista

1. **Stack moderno y maduro**: Next.js 15 con Turbopack, React 19 y TypeScript estricto (`strict: true`) reducen errores en tiempo de ejecución y mejoran el developer experience.
2. **Seguridad por diseño**: Autenticación con Auth0 en el edge, middleware de control de acceso basado en permisos, y variables de entorno nunca commitadas.
3. **Escalabilidad de estado**: Zustand evita props drilling innecesario y permite escalar la aplicación sin depender de Context API para todo.
4. **SEO y performance**: Componentes de servidor en la landing pública garantizan carga rápida y buena indexación en buscadores, crítica para captación orgánica.
5. **Despliegue listo para producción**: Docker Compose con variables configurables, compatible con cualquier proveedor cloud o Vercel.

## Tradeoffs y decisiones conscientes

- **API externa acoplada**: El backend vive en una instancia EC2 separada; el frontend es el orquestador de la experiencia. Esto permite cambiar el backend sin tocar el frontend, pero requiere gestión de CORS y tokens.
- **Middleware en edge**: Protege rutas sensibles antes de que lleguen al cliente, aunque las páginas protegidas aún validan sesión en el cliente como defensa en profundidad.
- **No hay tests automatizados visibles**: Si se pregunta, se puede proponer agregar Jest/Playwright como siguiente paso para cubrir flujos críticos (login, checkout, admin).

---

# 4. DECISIONES TÉCNICAS

## 1. Decisión técnica: Middleware de Auth0 para control de acceso basado en roles

**Qué se hizo:**

Se creó un middleware en el edge (`src/app/middleware.ts`) que usa `withMiddlewareAuthRequired` y `getSession` de `@auth0/nextjs-auth0/edge`. Lee los permisos del usuario (`session.user.permissions`), detecta si tiene el permiso `read:admin` y redirige automáticamente: si un admin entra a `/perfil/*` lo manda a `/admin/cuenta`, y si un usuario regular entra a `/admin/*` lo manda a `/perfil/cuenta`.

**Por qué:**

Para evitar duplicar la lógica de autorización en cada página protegida. El middleware actúa como una capa de seguridad en el edge antes de que llegue al cliente, separando claramente las rutas de administración (`/admin`) de las rutas de usuario regular (`/perfil`).

**Evidencia en el código:**

- `src/app/middleware.ts:11-52` — lógica de detección de `isAdmin` y redirecciones.
- `src/app/middleware.ts:59-61` — matcher: `['/admin/:path*', '/perfil/:path*]`.

**Qué decir en la entrevista:**

“Implementé un middleware de edge con Auth0 que centraliza el control de acceso por rol. En lugar de validar permisos en cada página, el middleware intercepta las rutas protegidas y redirige al usuario según si es administrador o cliente regular. Esto mejora la seguridad y evita repetir lógica de autorización.”

**Límite honesto:**

El middleware solo redirige según el rol; las páginas protegidas aún deben validar la sesión en el cliente como defensa en profundidad. Además, si se agregan nuevos roles o rutas protegidas, hay que actualizar el matcher y la lógica del middleware manualmente.

---

## 2. Decisión técnica: Arquitectura de componentes atómicos (atoms, molecules, organisms, templates)

**Qué se hizo:**

Se organizó la UI en carpetas por nivel de complejidad: atoms (elementos básicos como inputs, íconos, spinners), molecules (tarjetas, galerías, carruseles), organisms (Header, Footer, formularios complejos) y templates (secciones de página como Hero, Plans, Location).

**Por qué:**

Para lograr reutilización de componentes, mantener la consistencia visual y facilitar el mantenimiento. Un cambio en un átomo (por ejemplo, un input) se refleja en todas las moléculas y organismos que lo usen.

**Evidencia en el código:**

- `src/components/atoms/`, `src/components/molecules/`, `src/components/organisms/`, `src/components/templates/`
- `src/app/layout.tsx:5-6` importa organismos (Header, Footer) directamente.

**Qué decir en la entrevista:**

“Usé un diseño atómico para estructurar la interfaz. Esto permite construir páginas complejas a partir de piezas pequeñas y reutilizables. Si el equipo de diseño cambia un color o un componente base, solo se toca en un lugar y se propaga a toda la aplicación.”

**Límite honesto:**

A medida que crece el proyecto, las fronteras entre moléculas y organismos pueden volverse difusas, y algunos componentes pueden quedar atrapados en niveles intermedios sin una reutilización clara.

---

## 3. Decisión técnica: Estado global con Zustand en lugar de Context API o Redux

**Qué se hizo:**

Se implementaron múltiples stores de Zustand en `src/store/`: `userProvider.ts`, `usePlans.ts`, `usePayment.ts`, `useAdminReports.ts`, `contactsProvider.ts`, `subscriptionMembersProvider.ts` y `claimsProvider.ts`.

**Por qué:**

Zustand es ligero, no requiere providers envueltos en el árbol de componentes y evita el “props drilling”. Tener stores separados por dominio (usuario, planes, pagos, reportes) mantiene el estado cohesionado y fácil de probar.

**Evidencia en el código:**

- `src/store/userProvider.ts`
- `src/store/usePayment.ts`
- `src/context/PaymentFlowContext.tsx` (complementa a Zustand para el flujo de pago)

**Qué decir en la entrevista:**

“Elegí Zustand por su simplicidad y bajo boilerplate. En lugar de envolver toda la aplicación en proveedores de Context, cada dominio tiene su propio store. Esto hace que el estado sea predecible y fácil de leer sin sacrificar rendimiento.”

**Límite honesto:**

Con muchos stores dispersos, puede ser difícil rastrear de dónde viene cierto estado si no se documenta bien qué store es dueño de qué dato. En un proyecto mucho más grande, podría evaluarse una solución más centralizada.

---

## 4. Decisión técnica: Carga dinámica de componentes pesados con next/dynamic

**Qué se hizo:**

En la página principal (`src/app/page.tsx`) se importa `HeavyOfficeGallery` de forma dinámica con `ssr: false`:

```ts
const HeavyOfficeGallery = dynamic(
  () => import('@/components/templates/office-gallery/OfficeGallery'),
  { ssr: false },
);
```

**Por qué:**

La galería de oficinas es un componente visualmente pesado. Al renderizarla solo en el cliente, se evita bloquear el SSR de la landing page, mejorando el First Contentful Paint y la experiencia de carga inicial.

**Evidencia en el código:**

- `src/app/page.tsx:14-19`

**Qué decir en la entrevista:**

“Usé importación dinámica con `ssr: false` para componentes pesados que no son críticos en la carga inicial. Así, la página pública se renderiza rápido en el servidor y la galería se carga solo cuando el navegador la necesita.”

**Límite honesto:**

Como se desactiva el SSR, el contenido de esa componente no se indexa por buscadores y puede haber un “layout shift” leve al hidratar. Solo aplica a componentes no críticos para SEO.

---

## 5. Decisión técnica: Configuración de Axios con utilidad dedicada para obtener token de Auth0

**Qué se hizo:**

Se configuró una instancia de Axios en `src/config/axios.ts` apuntando a la API externa (`http://54.205.145.77/api/v1`) y se creó `src/lib/fetch/fetchToken.ts` para obtener el token de autenticación antes de realizar llamadas al backend.

**Por qué:**

Para centralizar la configuración HTTP (base URL, headers, interceptores) y asegurar que cada petición al backend incluya el token de Auth0 válido, sin repetir la lógica de obtención de token en cada servicio.

**Evidencia en el código:**

- `src/config/axios.ts`
- `src/lib/fetch/fetchToken.ts`

**Qué decir en la entrevista:**

“Centralicé el cliente HTTP con Axios y separé la obtención del token en una utilidad dedicada. Así, cualquier llamada al backend reutiliza la misma configuración y el token se inyecta automáticamente, reduciendo duplicación y errores de autenticación.”

**Límite honesto:**

Depende de una API externa en una instancia EC2 específica. Si esa instancia cae o cambia de IP, el frontend deja de funcionar hasta que se actualice la variable de entorno.

---

## 6. Decisión técnica: Tokens de diseño de marca en Tailwind CSS

**Qué se hizo:**

Se extendió Tailwind con colores propios de la marca JWORK en `tailwind.config.ts`: `black-jwork`, `pink-jwork`, `gold-jwork`, `beige-jwork`, `gray-jwork`, entre otros, además de la tipografía Work Sans.

**Por qué:**

Para mantener la identidad visual consistente en toda la aplicación sin hardcodear colores en los componentes. Si la marca cambia su paleta, solo se modifica el archivo de configuración de Tailwind.

**Evidencia en el código:**

- `tailwind.config.ts:12-26` — definición de colores de marca.

**Qué decir en la entrevista:**

“Definí tokens de diseño en Tailwind para los colores y tipografía de la marca. Esto evita que cada desarrollador elija colores arbitrarios y garantiza que la UI siga la identidad visual de JWORK en todos los componentes.”

**Límite honesto:**

Si se necesitan temas (dark mode, múltiples marcas), esta configuración estática quedaría corta y habría que migrar a variables CSS o un sistema de temas más robusto.

---

## 7. Decisión técnica: Dockerización con Node 20 Alpine y entorno configurable

**Qué se hizo:**

Se creó un Dockerfile basado en `node:20-alpine` que instala dependencias con `npm ci`, expone el puerto configurable y arranca en desarrollo (`npm run dev`) o producción (`npm run build && npm run start`) según `NODE_ENV`. Se orquestó con `docker-compose.yml` pasando variables de entorno de Auth0 y la app.

**Por qué:**

Para garantizar que el entorno de desarrollo, pruebas y producción sean idénticos, evitando el “funciona en mi máquina”. Además, facilita el despliegue en cualquier proveedor que soporte contenedores.

**Evidencia en el código:**

- `Dockerfile:1-26`
- `docker-compose.yml:1-28`

**Qué decir en la entrevista:**

“Contenericé la aplicación con Docker Compose usando Node 20 Alpine. Las variables de entorno se inyectan desde `.env`, por lo que el mismo contenedor sirve para desarrollo y producción solo cambiando `NODE_ENV`.”

**Límite honesto:**

El volumen `.` montado en `/app` en desarrollo puede causar problemas de permisos en algunos sistemas operativos, y el `node_modules` excluido del volumen requiere cuidado al instalar nuevas dependencias dentro del contenedor.

---

## 8. Decisión técnica: Protección de rutas con 'use client' solo donde es necesario

**Qué se hizo:**

Los componentes de servidor son el por defecto en el App Router de Next.js. Se agrega `'use client'` únicamente en componentes que necesitan hooks, estado de cliente o interactividad del navegador (por ejemplo, la página principal y componentes de pago).

**Por qué:**

Next.js App Router permite renderizar en el servidor por defecto, lo que mejora el SEO y el rendimiento. Usar `'use client'` solo donde es indispensable reduce la cantidad de JavaScript enviado al navegador.

**Evidencia en el código:**

- `src/app/page.tsx:1` — `'use client'` porque usa `dynamic` y componentes de cliente.
- `src/app/layout.tsx` — sin `'use client'`, componentes de servidor.

**Qué decir en la entrevista:**

“Aproveché el App Router de Next.js para mantener la mayoría de los componentes en el servidor y solo marqué `'use client'` donde realmente lo necesitaba. Esto reduce el bundle de JavaScript y mejora el rendimiento de carga de la landing pública.”

**Límite honesto:**

Mezclar componentes de servidor y cliente puede generar confusión si un desarrollador intenta usar un hook de cliente dentro de un componente de servidor por error, lo que Next.js detecta en tiempo de compilación.

---

# 5. PREGUNTAS TÉCNICAS

## 1. ¿Cómo manejas el control de acceso por roles entre rutas de administrador y usuario regular?

**Respuesta recomendada:**

Implementé un middleware de edge con Auth0 (`src/app/middleware.ts` y `src/lib/rolesMiddleware.ts`) que lee los permisos del usuario desde la sesión (`session.user.permissions`). Si el usuario tiene el permiso `read:admin`, se considera administrador; de lo contrario, es usuario regular. El middleware redirige automáticamente: si un admin accede a `/perfil/*` lo envía a `/admin/cuenta`, y si un usuario regular intenta entrar a `/admin/*` lo redirige a `/perfil/cuenta`.

**Evidencia:**

- `src/app/middleware.ts:11-52` — detección de `isAdmin` y redirecciones por rol.
- `src/app/middleware.ts:59-61` — matcher: `['/admin/:path*', '/perfil/:path*]`.
- `src/lib/rolesMiddleware.ts` — lógica centralizada de roles y redirección.

**Límite honesto:**

El middleware solo redirige según el rol en el edge. Las páginas protegidas aún deben validar la sesión en el cliente como defensa en profundidad, y si se agregan nuevos roles hay que actualizar el matcher y la lógica del middleware manualmente.

---

## 2. ¿Cómo manejaste los errores de pago con Culqi en el frontend?

**Respuesta recomendada:**

Creé un componente Snackbar (`src/components/atoms/snackbar/Snackbar.tsx`) para mostrar mensajes de error al usuario de forma no intrusiva. Integré el manejo de errores en el store de pagos (`usePayment.ts`) y en las páginas de resumen y éxito del plan, de modo que si Culqi devuelve un error, el estado de error se actualiza y se muestra en el snackbar en posición superior.

**Evidencia:**

- `src/components/atoms/snackbar/Snackbar.tsx:1-82` — componente de notificación.
- `src/store/usePayment.ts` — estado de error y método `chargeOneClick` con manejo de errores.
- `src/app/plan/resumen/page.tsx` — integración del snackbar en el flujo de pago.

**Límite honesto:**

El snackbar actualmente se muestra en posición fija superior. Si se necesitan varios tipos de notificación (éxito, advertencia, error) con duraciones distintas, habría que extender el componente con variantes y un sistema de cola de mensajes.

---

## 3. ¿Por qué migraste el flujo de pago de localStorage a llamadas directas a la API?

**Respuesta recomendada:**

Antes, gran parte del estado del pago y la suscripción se guardaba en localStorage, lo que generaba datos redundantes y desincronización con el backend. Refactoricé para consumir directamente los endpoints de la API (`src/app/plan/resumen/page.tsx`, `src/store/usePayment.ts`, `src/store/subscriptionMembersProvider.ts`), eliminando validaciones redundantes y datos duplicados en el navegador.

**Evidencia:**

- `src/store/usePayment.ts` — estado de pago ahora sincronizado con API.
- `src/store/subscriptionMembersProvider.ts` — miembros de suscripción obtenidos vía API.
- `src/app/plan/resumen/page.tsx` — eliminación de dependencia de localStorage para datos del plan.

**Límite honesto:**

Al depender exclusivamente de la API, si el usuario pierde la conexión en medio del flujo de pago, no hay caché local que permita recuperar el estado fácilmente. Se podría añadir una capa de persistencia ligera solo para recuperación ante fallos de red.

---

## 4. ¿Cómo implementaste la funcionalidad de cancelar suscripción?

**Respuesta recomendada:**

Agregué un flujo de cancelación en el área del usuario (`/perfil`), con un diálogo de confirmación y un componente de timeline de pagos (`PaymentTimeline`) para mostrar el historial. La acción de cancelación se conecta al store de pagos y actualiza el estado de la suscripción en el backend, reflejándose inmediatamente en la vista de `MySubscription`.

**Evidencia:**

- `src/components/organisms/my-subscription/MySubscription.tsx` — vista de suscripción activa y cancelación.
- `src/components/organisms/PaymentTimeline/PaymentTimeline.tsx` — historial visual de pagos.
- `src/app/perfil/layout.tsx` — integración del flujo en el layout de perfil.

**Límite honesto:**

La cancelación es una acción inmediata; no incluye período de gracia ni opción de reactivación automática desde el frontend. Eso dependería de la lógica del backend y de flujos adicionales de reactivación.

---

## 5. ¿Cómo gestionas el estado global en la aplicación?

**Respuesta recomendada:**

Uso Zustand con stores separados por dominio: `userProvider.ts` (sesión y datos del usuario), `usePlans.ts` (catálogo de planes), `usePayment.ts` (proceso de pago), `useAdminReports.ts` (reportes de administración), `subscriptionMembersProvider.ts`, `contactsProvider.ts` y `claimsProvider.ts`. Esto evita prop drilling y centraliza la lógica de cada dominio sin depender de Context API para todo.

**Evidencia:**

- `src/store/userProvider.ts`
- `src/store/usePayment.ts`
- `src/store/useAdminReports.ts`

**Límite honesto:**

Con muchos stores dispersos, puede ser difícil rastrear el dueño de cierto estado sin documentación. En un proyecto mucho más grande, podría evaluarse una solución más centralizada o un patrón de módulos de estado estricto.

---

## 6. ¿Cómo proteges las rutas sensibles y qué pasa si un usuario no autenticado intenta acceder?

**Respuesta recomendada:**

Uso `withMiddlewareAuthRequired` de Auth0 en el middleware de Next.js, que obliga a autenticarse antes de acceder a `/admin/*` y `/perfil/*`. Si no hay sesión, Auth0 maneja la redirección al login. Una vez autenticado, el middleware verifica el rol (`read:admin`) y redirige al área correspondiente.

**Evidencia:**

- `src/app/middleware.ts:56` — `export default withMiddlewareAuthRequired(middleware)`.
- `src/app/middleware.ts:59-61` — rutas protegidas por matcher.

**Límite honesto:**

El middleware protege el acceso en el edge, pero las páginas cliente aún deben validar la sesión internamente para mostrar u ocultar UI condicional. No es un reemplazo completo de la validación en el componente.

---

## 7. ¿Cómo optimizaste la carga de la landing page pública?

**Respuesta recomendada:**

Aproveché el App Router de Next.js con componentes de servidor por defecto para la landing page, y usé importación dinámica con `next/dynamic` y `ssr: false` solo para componentes pesados como la galería de oficinas (`HeavyOfficeGallery`). Esto evita bloquear el SSR y mejora el First Contentful Paint.

**Evidencia:**

- `src/app/page.tsx:14-19` — `dynamic` con `ssr: false` para `HeavyOfficeGallery`.
- `src/app/page.tsx` — componentes de servidor para Hero, Plans, Offerings, Location.

**Límite honesto:**

Como la galería se renderiza solo en cliente, su contenido no se indexa en buscadores y puede haber un leve layout shift al hidratar. Solo aplica a componentes no críticos para SEO.

---

## 8. ¿Cómo organizas los componentes de interfaz y por qué?

**Respuesta recomendada:**

Seguí un diseño atómico: atoms (elementos básicos como inputs, íconos, snackbar), molecules (tarjetas, galerías, carruseles), organisms (Header, Footer, formularios complejos) y templates (secciones de página como Hero, Plans, Location). Esto permite reutilizar piezas pequeñas en toda la aplicación y mantener la consistencia visual.

**Evidencia:**

- `src/components/atoms/`, `src/components/molecules/`, `src/components/organisms/`, `src/components/templates/`
- `src/app/layout.tsx:5-6` — importación de organismos Header y Footer.

**Límite honesto:**

A medida que crece, las fronteras entre moléculas y organismos pueden volverse difusas, y algunos componentes pueden quedar atrapados en niveles intermedios sin una reutilización clara.

---

## 9. ¿Cómo gestionas los reportes de administración y descargas?

**Respuesta recomendada:**

Creé el store `useAdminReports.ts` para generar y descargar reportes de ventas, junto con una utilidad `download-file.ts` para manejar la descarga de archivos desde el frontend. También relocalicé las vistas de historial de usuarios y pagos en el layout de administración para un acceso organizado.

**Evidencia:**

- `src/store/useAdminReports.ts` — generación y descarga de reportes.
- `src/utils/download-file.ts` — utilidad de descarga de archivos.
- `src/app/admin/historial-de-pagos/` y `src/app/admin/historial-de-usuarios/` — vistas admin.

**Límite honesto:**

La descarga depende de que el endpoint del backend retorne un archivo accesible. Si el archivo es muy grande, podría bloquear el hilo del navegador; se podría mejorar con descarga por streaming o generación asíncrona en el servidor.

---

## 10. ¿Cómo despliegas la aplicación en diferentes entornos?

**Respuesta recomendada:**

Contenericé la aplicación con Docker (`node:20-alpine`) y Docker Compose. El Dockerfile instala dependencias con `npm ci`, expone el puerto configurable y arranca en desarrollo (`npm run dev`) o producción (`npm run build && npm run start`) según `NODE_ENV`. Las variables de entorno de Auth0, API y Culqi se inyectan desde `.env` mediante Docker Compose.

**Evidencia:**

- `Dockerfile:1-26` — build multi-etapa y comando condicional por entorno.
- `docker-compose.yml:1-28` — variables de entorno y puertos expuestos.

**Límite honesto:**

En desarrollo se monta el volumen `.` sobre `/app`, lo que puede causar problemas de permisos en algunos sistemas operativos. Además, al excluir `node_modules` del volumen, instalar nuevas dependencias requiere reconstruir el contenedor o ejecutar `npm install` dentro del mismo.

---

# Commits de Argie Rincón por área

## 1. Autenticación y seguridad (Auth0)
- `0a7698f` — Feature/rp 14 auth0 (#1): Implementación base de autenticación con Auth0.
- `bdbf0d1` — Feature/rp 55 update plans (#2): Actualización de planes vinculada al flujo de auth.
- `ce089fa` — Feature/rp 31 recovery password (#3): Recuperación de contraseña.
- `f0e0957` — Feature/rp 27 services dialog (#4): Diálogo de servicios asociado al usuario.
- `5e1ec4c`, `59e8dec`, `1ecdc35`, `7848b0d` — Feature/redirect user (#90-97): Redirección de usuarios según rol.
- `92805c4`, `d0ad7a8`, `3900ba3` — Feat/role based redirect (#135-137): Middleware de redirección basado en roles (admin vs usuario regular).
- `4beff4b`, `4ae9829`, `6e856ab` — Refactor before roles redirect (#138-142): Optimización de la lógica de redirección de roles.
- `9afed52` — feat: improve data loading and add monthlyPrice in useEffect (#47): Mejora de carga de datos y precio mensual.

## 2. Pagos y suscripciones (Culqi)
- `caf2b35` — Feature/api integration (#16): Integración con API backend.
- `f8ddc28` — Feature/cancel-subscirption (#87): Funcionalidad de cancelar suscripción.
- `3ed18f9` — Feature/download report integration (#89): Integración de descarga de reportes.
- `6b78a77` — Implement purchase process new modules (#81): Nuevos módulos del proceso de compra.
- `aa5153c` — Fix/culqi handling errors (#117): Manejo de errores de Culqi con componente Snackbar.
- `092979b` — feat: remove 'other' field from the payment form (#133): Limpieza de formulario de pago.
- `323c5ef` — bug fix, localStorage to api data usage (#119): Migración de estado de pago de localStorage a API directa.

## 3. UI / Landing page y componentes
- `2467048` — Feature/rp 100 fix font weight (#5): Ajustes de tipografía.
- `ce110ee` — refactor: remove unused imports in Terms and Conditions and footer (#39).
- `6d47a96` — refactor: jwork-carousel styles (#38): Estilos del carrusel.
- `5008d2b`, `9e02f21` — Feature/replace pictures (#36-37): Reemplazo de imágenes.
- `5bb61a0` — Landing texts (#41): Textos de landing.
- `1ed9663` — refactor: add link component in logo header and footer (#18).
- `ae7a895` — refactor: update social media links and relocate about jockey page (#17).
- `83cbf1d` — Refactor Hero component styles and structure (#144): Refactor del componente Hero.
- `70e5475`, `26b7d21`, `ac42e91`, `e7a9aa3` — Fix/UI footer (#121-124): Correcciones del footer.
- `fa1abf3` — Fix qa (#147): Correcciones de QA (validaciones, bordes, tipografía, iconos, etc.).

## 4. Administración y reportes
- `d454560` — Feature/success integration (#21): Integración de página de éxito.
- `79b6f5e`, `ad90b53`, `73f471f` — Pendings (#22-24): Tareas pendientes varias.
- `1bb6caf` — Fix UI simulator merge (#85): Corrección del simulador de UI.
- `bcecaa4` — Fix tabs merge (#80): Corrección de pestañas.

## 5. Configuración y setup inicial
- `41566c6` — Fix css (#11): Corrección de estilos CSS.
- `f3ea940`, `11622d7` — feature: add favicon (#67): Favicon del proyecto.
- `1bf2723`, `99ecf00` — Update copy (#66): Actualización de textos.
- `5c80d2e` — Cherry pick argie v2 (#78): Cherry pick de versión v2.

## Resumen para entrevista: "¿Qué hiciste en este proyecto?"

Si te preguntan por tu participación específica, puedes decir algo como:

> "Fui uno de los desarrolladores principales del frontend de JWORK Cowork Web. Mi trabajo abarcó desde la configuración inicial de autenticación con Auth0 hasta la implementación del flujo completo de pagos con Culqi, el middleware de control de acceso por roles (administrador vs usuario regular), la migración del estado de pagos de localStorage a llamadas directas a la API, y la construcción de componentes de la landing page como el Hero, footer, carrusel y diálogos de servicios. También implementé la descarga de reportes de administración, la cancelación de suscripciones y corregí múltiples bugs de UI en sprints de QA."

## Puntos fuertes que puedes destacar de tus commits

1. **Auth0 desde cero** (commit #1): Implementaste la autenticación base del proyecto.
2. **Middleware de roles**: Creaste la lógica que separa rutas de admin y usuario regular en el edge.
3. **Pagos con Culqi**: Manejo de errores, eliminación de localStorage, flujo de compra y cancelación de suscripción.
4. **UI y landing**: Hero, footer, carrusel, textos, imágenes y correcciones de QA.
5. **Reportes**: Descarga de reportes de administración.

---

# CONTRIBUCIONES TÉCNICAS: ARGIE RINCÓN

## 1. Autenticación y control de acceso (Auth0)

**Qué hice:**

Implementé la autenticación base del proyecto con Auth0 desde el primer commit (`0a7698f`), incluyendo recuperación de contraseña (`ce089fa`) y actualización de planes vinculada al flujo de auth (`bdbf0d1`). Posteriormente, desarrollé el middleware de edge para redirección basada en roles (`92805c4`, `d0ad7a8`, `3900ba3`), optimizado en iteraciones posteriores (`4beff4b`, `4ae9829`, `6e856ab`), y la lógica de redirección de usuarios según permisos (`5e1ec4c`, `59e8dec`, `1ecdc35`, `7848b0d`).

**Cómo decirlo en la entrevista:**

"Diseñé e implementé la capa de autenticación con Auth0 desde cero, y construí el middleware de edge que centraliza el control de acceso por roles. El middleware lee los permisos del usuario (`read:admin`) y redirige automáticamente entre `/admin/*` y `/perfil/*`, evitando duplicar lógica de autorización en cada página y asegurando que un administrador no acceda a rutas de cliente regular y viceversa."

**Evidencia:** `src/app/middleware.ts`, `src/lib/rolesMiddleware.ts`.

---

## 2. Pagos y suscripciones (Culqi)

**Qué hice:**

Implementé la integración con Culqi para pagos en línea (`caf2b35`, `6b78a77`), incluyendo el flujo de cancelación de suscripción (`f8ddc28`) y la descarga de reportes de administración (`3ed18f9`). Refactoricé el manejo de errores de pago con un componente Snackbar (`aa5153c`), limpié el formulario eliminando campos innecesarios (`092979b`) y migré el estado de pagos de localStorage a llamadas directas a la API backend, eliminando validaciones y datos redundantes (`323c5ef`).

**Cómo decirlo en la entrevista:**

"Lideré el módulo de pagos con Culqi: desde el flujo de compra y cancelación de suscripción hasta el manejo de errores con notificaciones en tiempo real. Una decisión clave que tomé fue migrar el estado de pago de localStorage a consumo directo de API, lo que eliminó inconsistencias de datos y redujo el acoplo del frontend con el almacenamiento local del navegador."

**Evidencia:** `src/store/usePayment.ts`, `src/components/atoms/snackbar/Snackbar.tsx`, `src/app/plan/resumen/page.tsx`.

---

## 3. Arquitectura de frontend y estado global

**Qué hice:**

Implementé la integración inicial con la API externa mediante Axios (`caf2b35`) y mejoré la carga de datos en la landing con `useEffect` y `monthlyPrice` (`9afed52`). Participé en la configuración inicial del proyecto, incluyendo ESLint, Prettier y Material Tailwind (`6c68dfa`, `67a181d`, `43052d8`).

**Cómo decirlo en la entrevista:**

"Colaboré en la configuración del stack base (ESLint, Prettier, Material Tailwind) y en la integración con la API REST externa. Aplicé buenas prácticas de carga de datos en React, evitando bloqueos en el renderizado y asegurando que los precios y planes se obtuvieran de forma reactiva desde el backend."

**Evidencia:** `src/config/axios.ts`, `.eslintrc.json`, `.prettierrc`.

---

## 4. UI / Landing page y componentes de interfaz

**Qué hice:**

Construí y refactoricé componentes clave de la interfaz: el componente Hero (`83cbf1d`), el carrusel (`6d47a96`), el footer en múltiples iteraciones (`70e5475`, `26b7d21`, `ac42e91`, `e7a9aa3`), el componente de enlace del logo en header y footer (`1ed9663`), los textos de landing (`5bb61a0`), reemplazo de imágenes (`5008d2b`, `9e02f21`), y correcciones de tipografía (`2467048`). También realicé ajustes de QA en átomos y moléculas (`fa1abf3`).

**Cómo decirlo en la entrevista:**

"Desarrollé componentes de la interfaz siguiendo un diseño atómico: desde el Hero y el carrusel de la landing hasta el footer y los elementos atómicos de servicio. Ajusté la responsividad, la tipografía de marca y corrigí inconsistencias visuales en sprints de QA, alineando la implementación con los diseños de Figma."

**Evidencia:** `src/components/organisms/header/`, `src/components/organisms/footer/`, `src/components/molecules/jwork-carousel/`, `src/components/templates/hero/`.

---

## 5. Administración y reportes

**Qué hice:**

Implementé la integración de la página de éxito de compra (`d454560`), el simulador de UI (`1bb6caf`), las pestañas de navegación (`bcecaa4`) y tareas pendientes de funcionalidades varias (`79b6f5e`, `ad90b53`, `73f471f`).

**Cómo decirlo en la entrevista:**

"Contribuí al módulo de administración con la integración de flujos post-compra, componentes de simulador y mejoras de navegación por pestañas en el panel de usuario y administrador."

**Evidencia:** `src/app/plan/success/`, `src/app/admin/`, `src/components/organisms/`.

---

## 6. Configuración y despliegue

**Qué hice:**

Configuré el favicon del proyecto (`f3ea940`, `11622d7`), actualización de textos (`1bf2723`, `99ecf00`), correcciones de CSS (`41566c6`) y cherry pick de versiones (`5c80d2e`).

**Cómo decirlo en la entrevista:**

"Me encargué de tareas de configuración y mantenimiento del repositorio: favicon, estilos globales, sincronización de ramas y preparación de versiones para despliegue."

**Evidencia:** `public/favicon.ico`, `src/app/globals.css`.

---

## Frases de autoridad para cerrar en la entrevista

Si te piden resumir tu aporte en una frase:

> "Fui responsable de la capa de autenticación con Auth0, el middleware de control de acceso por roles, el módulo de pagos con Culqi (incluyendo migración de localStorage a API), y varios componentes críticos de la interfaz de la landing y el panel de administración. Mi enfoque estuvo en seguridad por diseño, estado centralizado y experiencia de usuario consistente."

O más corto:

> "Construí la columna vertebral de auth y pagos del proyecto: Auth0, middleware de roles, flujo Culqi y migración de estado a API, además de componentes clave de UI en la landing y el admin."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

Mi rol en el proyecto

Fui desarrollador frontend principal del portal JWORK Cowork Web. Mi responsabilidad abarcó desde la configuración base del stack hasta la implementación de módulos críticos de negocio:

- Autenticación y autorización: Implementé Auth0 desde cero (login, recuperación de contraseña, vinculado a planes) y construí el middleware de edge para control de acceso basado en roles (read:admin), separando rutas de administrador (/admin/*) de rutas de usuario regular (/perfil/*).
- Pagos y suscripciones: Lideré el módulo de pagos con Culqi: flujo de compra, cancelación de suscripción, manejo de errores con Snackbar, y migración del estado de pago de localStorage a llamadas directas a la API backend.
- Interfaz de usuario: Desarrollé y refactoricé componentes de la landing page (Hero, carrusel, footer, textos, imágenes) y componentes del panel de administración y perfil de usuario, siguiendo un diseño atómico (atoms → molecules → organisms → templates).
- Estado global e integración: Configuré Axios contra la API externa, implementé stores de Zustand por dominio (usuario, planes, pagos, reportes admin) y trabajé en la descarga de reportes de administración.
- Calidad y despliegue: Participé en sprints de QA (correcciones de UI, validaciones, estilos), configuración de ESLint/Prettier, y preparación del proyecto para contenedores Docker.

Aprendizajes técnicos

1. Seguridad por diseño en el edge
Aprendí que el control de acceso no debe vivir solo en el cliente. Implementar un middleware de Next.js con Auth0 permite proteger rutas antes de que lleguen al navegador, reduciendo la superficie de ataque y evitando redirecciones innecesarias del lado del cliente.

2. Estado global descentralizado vs. Context API
Usar Zustand con stores separados por dominio (usuario, pagos, planes, reportes) es más ligero y escalable que envolver toda la aplicación en Context API. Evita el "props drilling" y permite que cada módulo maneje su propio ciclo de vida sin afectar a los demás.

3. Migración de localStorage a API directa
Persistir estado de pagos y suscripciones en localStorage genera desincronización con el backend y datos huérfanos. Migrar a consumo directo de API mejora la consistencia, aunque requiere manejar estados de carga, error y reconexión de forma explícita.

4. Diseño atómico y mantenibilidad de UI
Organizar componentes en átomos, moléculas, organismos y plantillas facilita la reutilización y el mantenimiento. Un cambio en un átomo (color, tipografía, borde) se propaga de forma predecible a toda la aplicación sin tocar lógica de negocio.

5. Manejo de errores en flujos de pago
Los pagos son el punto más sensible de cualquier aplicación comercial. Implementar notificaciones no intrusivas (Snackbar), estados de error en el store y UI de fallback evita que el usuario quede bloqueado sin entender por qué falló una transacción.

6. Middleware de redirección basado en permisos
Leer permisos desde el JWT de Auth0 y redirigir automáticamente según el rol (admin → /admin/*, regular → /perfil/*) centraliza la lógica de negocio y evita que cada página valide su propio acceso, reduciendo bugs de autorización.
