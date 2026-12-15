# ONBOARDING DE LA PLATAFORMA
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## ¿Qué es este proyecto?

**Blooz-app** es una aplicación móvil nativa (React Native) destinada a los repartidores o conductores de reparto de la plataforma Blooz. Su propósito es ser el puente móvil entre el repartidor (dentro de la plataforma llamado **Bloozer**) y el backend de Blooz, permitiéndole autenticarse, visualizar sus rutas/órdenes asignadas, consultar el historial y gestionar su perfil de cuenta.

Según el README.md original:

> App for blooz drivers, connects to blooz API to maintain data with web platform.

Es decir, es la app móvil para conductores que se comunica con la API de Blooz para mantener sincronizada la información con la plataforma web.

## ¿Qué hace / Para qué sirve?

La app permite a un conductor (Bloozer):

1. Iniciar sesión con email y contraseña (`/auth/request-token`).
2. Persistir la sesión mediante **AsyncStorage** (token y datos de usuario) para no pedir login en cada apertura.
3. Ver sus rutas asignadas (**AssignedRoutes**), consultando los pedidos/órdenes desde la API (`/order/orders/{rango_de_fechas}`).
4. Ver el detalle de una orden (**OrderDetail**).
5. Consultar su historial de rutas (**History**).
6. Ver sus distritos de cobertura (**MyDistricts**).
7. Gestionar su cuenta (**Account**).
8. Cerrar sesión (**logOut**), eliminando token y usuario del almacenamiento local.

La navegación se organiza así:

- **LoginStackNavigator**: decide si mostrar la pantalla de Login (si no está autenticado) o el AppStackNavigator (si ya está autenticado). Mientras se verifica el token guardado, muestra una LoadingScreen.
- **AppStackNavigator**: pila con RoutesTopTabNavigator y la pantalla de OrderDetail.
- **RoutesTopTabNavigator**: pestañas superiores con AssignedRoutes (rutas asignadas) y RoutesInProgress (rutas en progreso, en estado de prueba/"Test").
- **AppDrawerNavigator**: menú lateral con Mis Rutas, Historial de rutas, Mis Distritos y Mi cuenta.

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Blooz-app resuelve la necesidad de digitalizar y movilizar la gestión de operaciones de reparto (**last-mile delivery**) para conductores independientes o flotillas de entrega. Específicamente:

| Área | Problema resuelto |
|------|-------------------|
| Despliegue de órdenes en campo | El repartidor no necesita llamar ni consultar en una computadora de oficina para saber qué repartir; recibe sus asignaciones directamente en su dispositivo móvil. |
| Trazabilidad de entregas | Cada orden tiene estados (state, humanize_state), tracking (tracking[]), destinos (destinations[]) y detalles de pago, lo que permite conocer el avance de cada entrega. |
| Gestión de autonomía del conductor | Permite al Bloozer autenticarse, conocer sus distritos asignados, ver sus ganancias estimadas (for_pay, total_payment, price_km, kms) y gestionar su disponibilidad (available). |
| Sincronización con plataforma web | Al consumir la API REST de Blooz, los datos de la app móvil se mantienen consistentes con el backoffice/web usado por los coordinadores de logística. |

### ¿Es un problema real en el mercado?

Sí, es un problema real y muy relevante. En el sector de logística y reparto de última milla (last-mile delivery), existen varios desafíos de mercado que esta app aborda:

- **Fragmentación de la comunicación**: Muchas operaciones de reparto aún dependen de llamadas telefónicas, WhatsApp o planillas manuales para asignar órdenes, lo que genera errores, tiempos muertos y falta de trazabilidad.
- **Falta de visibilidad en tiempo real**: Los coordinadores no saben en qué estado está cada entrega sin contactar al conductor.
- **Gestión de flotas de repartidores independientes**: Plataformas tipo Uber Eats, Rappi, Glovo o mensajerías B2B necesitan herramientas donde el conductor vea sus asignaciones, confirme entregas y registre evidencias desde su móvil.
- **Diferenciación de Blooz**: Al parecer, Blooz se enfoca en un modelo **B2B** (clientes con commercial_name, company_name, ficha_ruc, society_type), es decir, reparto de mercancía entre empresas, no solo comida. El conductor (Bloozer) gestiona rutas con múltiples destinos, paquetes, cotizaciones (Quotation) y kilómetros recorridos.

Por tanto, el proyecto responde a una necesidad tangible del mercado de logística y mensajería: una app móvil para conductores que centralice la asignación, ejecución y trazabilidad de órdenes de reparto.

## Estructura, arquitectura y entorno de ejecución

### 1. Entorno de ejecución y stack tecnológico

| Capa | Tecnología | Versión aproximada |
|------|------------|--------------------|
| Framework | React Native | 0.64.0 |
| Lenguaje de UI | React | 17.0.1 |
| Tipado | TypeScript | 3.8.3 |
| Navegación | React Navigation (v5) | Stack, Drawer, Material Top Tabs |
| UI Kit | Native Base | 2.15.2 |
| Íconos | React Native Vector Icons | 8.1.0 |
| HTTP Client | Axios | 0.21.1 |
| Almacenamiento local | @react-native-async-storage/async-storage | 1.15.4 |
| Gestos / Animaciones | react-native-gesture-handler, react-native-reanimated | 1.10.3 / 2.1.0 |
| Área segura | react-native-safe-area-context | 3.2.0 |
| Bundler | Metro | config propio en metro.config.js |
| Testing | Jest + react-test-renderer | 26.6.3 / 17.0.1 |
| Lint | ESLint (@react-native-community config) | 7.14.0 |
| Formato | Prettier | .prettierrc.js |
| Plataformas objetivo | Android (Gradle) + iOS (CocoaPods / Xcode) | carpetas android/ e ios/ |
| API base | http://localhost:8383/api (desarrollo) | comentada https://api.blooz.pe/api |

### 2. Arquitectura general

Se trata de una arquitectura monolítica móvil de una sola capa de presentación que consume una API REST externa. No hay lógica de negocio pesada en el cliente; la app actúa como cliente ligero (**thin client**) de la API de Blooz.

Patrones y capas identificadas:

- **Entry point**: `index.js` registra el componente raíz App (AppRegistry.registerComponent).
- **Raíz de la app**: `App.tsx` envuelve todo en NavigationContainer (React Navigation) y AuthProvider (contexto de autenticación).
- **Estado de autenticación**: Patrón Context + Reducer (AuthContext.tsx + AuthReducer.tsx). Estados: `checking`, `authenticated`, `not-authenticated`. El token y usuario se persisten en AsyncStorage.
- **Capa de servicios**: `src/services/api.ts` define dos instancias de Axios:
  - `publicApi`: para endpoints abiertos (login).
  - `protectedApi`: para endpoints autenticados, con un interceptor de request que inyecta el token desde AsyncStorage en el header `Authorization: Token <token>`.
- **Capa de dominio/integración**: `src/services/backend.ts` expone el método `login` (aunque gran parte de la lógica de autenticación vive directamente en AuthContext.tsx).
- **Interfaces/Contratos TypeScript**: `src/interfaces/appInterfaces.tsx` y `routeInterfaces.tsx` definen los modelos de datos (User, Bloozer, Client, Order, Destination, Package, Tracking, Quotation, etc.).
- **Navegación**: React Navigation v5 con navegadores anidados:
  - LoginStackNavigator (stack condicional Login / App).
  - AppStackNavigator (stack con pestañas y detalle de orden).
  - RoutesTopTabNavigator (pestañas superiores: Rutas asignadas / Rutas en progreso).
  - AppDrawerNavigator (menú lateral/cajón).
- **Hooks personalizados**:
  - `useForm<T>`: hook genérico para manejo de estados de formularios.
  - `useOrdersBloozer` (definido como `useRoutesBloozer` internamente): obtiene las rutas del conductor desde la API (`/order/orders/{fecha_inicio}:{fecha_fin}`).
- **Pantallas (screens)**: Componentes de página bajo `src/screens/`. Algunas están completas (Login, AssignedRoutes) y otras son placeholders (Account, History, MyDistricts, OrderDetail, RoutesInProgress).
- **Componentes reutilizables**: MainBtn, UnderlineInput, OrderCard bajo `src/components/`.
- **Tema y estilos**: `src/assets/Theme/Theme.tsx` centraliza colores (`primary: #0047bc`) y estilos globales (generalStyles).
- **Recursos estáticos**: `src/assets/images/logo-blooz-color.png`.

### 3. Estructura de directorios (resumen)

```
Blooz-app/
├── App.tsx                  # Componente raíz
├── index.js                 # Registro en AppRegistry
├── app.json                 # Configuración de la app (nombre)
├── package.json             # Dependencias y scripts
├── tsconfig.json            # Configuración TypeScript
├── babel.config.js          # Babel para Metro
├── metro.config.js          # Configuración de Metro
├── .eslintrc.js             # ESLint (config React Native community)
├── .prettierrc.js           # Prettier
├── src/
│   ├── components/          # Componentes UI reutilizables
│   ├── context/             # Contexto y reducer de autenticación
│   ├── hooks/               # Hooks custom (useForm, useOrdersBloozer)
│   ├── interfaces/          # Interfaces TypeScript (modelos de datos)
│   ├── navigator/           # Navegadores de React Navigation
│   ├── screens/             # Pantallas de la app
│   │   └── routesTabs/      # Pantallas de pestañas de rutas
│   ├── services/            # Capa de API (axios) y backend
│   └── assets/              # Imágenes y tema
├── __tests__/               # Pruebas unitarias (Jest)
├── android/                 # Código nativo Android (Gradle, Java)
└── ios/                     # Código nativo iOS (Xcode, CocoaPods)
```

### 4. Flujo de ejecución típico

1. El usuario abre la app → se ejecuta `index.js` → `App.tsx`.
2. AuthProvider ejecuta `checkToken()`: lee token y user de AsyncStorage.
   - Si no existen → estado `not-authenticated` → se muestra LoginStackNavigator con pantalla Login.
   - Si existen → estado `authenticated` → se muestra AppStackNavigator.
3. En Login, el usuario ingresa credenciales → `signIn()` llama a `publicApi.post('/auth/request-token')` → obtiene token → lo guarda en AsyncStorage → consulta `/profile/profile/` para obtener el usuario → lo guarda en AsyncStorage → redirige al menú principal.
4. En el menú principal (RoutesTopTabNavigator → AssignedRoutes), se ejecuta `useOrdersBloozer()` que consulta la API y renderiza una lista de OrderCard con los datos de cada ruta (código, kms, tiempo, pago, fecha).
5. Al presionar una orden → navegación a OrderDetail.

### 5. Observaciones y estado actual

- La URL de la API está hardcodeada a `http://localhost:8383/api` (entorno de desarrollo local). La URL de producción (`https://api.blooz.pe/api`) está comentada.
- Varias pantallas son placeholders (Account, History, MyDistricts, RoutesInProgress muestran solo texto estático).
- El hook `useOrdersBloozer` consulta un rango de fechas fijo (`2021-07-31:2021-08-31`), por lo que no es dinámico por ahora.
- El proyecto usa TypeScript con `strict: true` pero `noEmit: true` (solo type-check, no genera salida).
- Existe una prueba básica en `__tests__/App-test.tsx` que solo verifica que App renderiza sin errores.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

## 1. Qué necesitas saber antes de empezar

Este proyecto es la app móvil para conductores (Bloozer) de la plataforma Blooz. Está construida con React Native 0.64.0, React 17, TypeScript 3.8 y usa React Navigation v5 para la navegación. Consume una API REST externa (api.blooz.pe en producción, localhost:8383 en desarrollo).

## 2. Entorno de ejecución y requisitos

- Node.js (versión compatible con React Native 0.64, típicamente Node 14 o 16)
- Yarn o npm
- Para Android: Android Studio, SDK de Android, variables de entorno ANDROID_HOME
- Para iOS: Xcode, CocoaPods (solo macOS)

## 3. Comandos principales

| Comando | Qué hace |
|---------|----------|
| `npm install` o `yarn` | Instala dependencias |
| `npm start` | Inicia el bundler Metro |
| `npm run android` | Compila y ejecuta en Android |
| `npm run ios` | Compila y ejecuta en iOS |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto |
| `npm test` | Ejecuta los tests con Jest |

## 4. Estructura clave que debes conocer

```
src/
├── navigator/      # Navegadores (LoginStack, AppStack, RoutesTopTab, AppDrawer)
├── screens/        # Pantallas (Login, AssignedRoutes, OrderDetail, etc.)
├── components/     # Componentes reutilizables (OrderCard, MainBtn, UnderlineInput)
├── context/        # AuthContext + AuthReducer (estado de autenticación)
├── hooks/          # Hooks custom (useForm, useOrdersBloozer)
├── services/       # Capa de API (api.ts con axios, backend.ts)
├── interfaces/     # Interfaces TypeScript (modelos de datos)
└── assets/         # Imágenes y Theme.tsx (colores y estilos globales)
```

## 5. Flujo de autenticación (muy importante)

La app usa Context + Reducer en `src/context/AuthContext.tsx` y `AuthReducer.tsx`.

- Estados posibles: `checking`, `authenticated`, `not-authenticated`.
- El token y el usuario se persisten en AsyncStorage.
- `src/services/api.ts` tiene dos instancias de Axios:
  - `publicApi`: para endpoints sin auth (ej. login).
  - `protectedApi`: con un interceptor que inyecta el header `Authorization: Token <token>` desde AsyncStorage en cada request.
- El login se hace contra `/auth/request-token`. Luego se consulta `/profile/profile/` para obtener los datos del usuario.

## 6. Navegación

El flujo principal está en `App.tsx`:

1. **LoginStackNavigator**: si el estado es `checking` muestra LoadingScreen; si no está autenticado muestra Login; si está autenticado muestra AppStackNavigator.
2. **AppStackNavigator**: contiene RoutesTopTabNavigator y la pantalla OrderDetail.
3. **RoutesTopTabNavigator**: pestañas superiores con AssignedRoutes y RoutesInProgress.
4. **AppDrawerNavigator**: menú lateral (Mis Rutas, Historial, Mis Distritos, Mi cuenta).

## 7. Convenciones de código

- TypeScript: todo en `.tsx` / `.ts`. tsconfig.json tiene `strict: true`.
- ESLint: extiende `@react-native-community`. Ejecutá `npm run lint` antes de commitear.
- Prettier: comillas simples, `trailingComma: 'all'`, `arrowParens: 'avoid'`, `jsxBracketSameLine: true`.
- Estilos: centralizados en `src/assets/Theme/Theme.tsx` (`colors.primary = '#0047bc'` y `generalStyles`).

## 8. Puntos críticos / gotchas

- URL de la API: en `src/services/api.ts` la `baseURL` está hardcodeada a `http://localhost:8383/api`. La URL de producción (`https://api.blooz.pe/api`) está comentada. No olvides cambiarla según el entorno.
- Hook `useOrdersBloozer`: consulta un rango de fechas fijo (`2021-07-31:2021-08-31`). Si necesitas fechas dinámicas, hay que modificarlo.
- Pantallas placeholders: varias pantallas (Account, History, MyDistricts, RoutesInProgress) solo muestran texto estático. Son candidatas a implementar.
- React Native 0.64: es una versión antigua. Cuidado al agregar dependencias nuevas; verificá compatibilidad.
- Metro: si tenés problemas de caché, ejecutá `npx react-native start --reset-cache`.

## 9. Cómo contribuir (primeros pasos)

1. Cloná el repositorio y ejecutá `npm install`.
2. Corré `npm run lint` para verificar que no hay errores de estilo.
3. Corré `npm test` para verificar que los tests pasan.
4. Explorá `src/screens/Login.tsx` y `src/context/AuthContext.tsx` para entender el flujo de entrada.
5. Explorá `src/screens/routesTabs/AssignedRoutes.tsx` y `src/hooks/useOrdersBloozer.tsx` para entender cómo se listan las órdenes.

## 10. Contacto y soporte

Si tenés dudas sobre la API, los modelos de datos o la navegación, revisá primero `src/interfaces/` y `src/services/`. Si la duda persiste, preguntá al responsable del backend o al líder técnico del equipo móvil.

---

# 3. DEFENSA TÉCNICA

## ¿Qué es este proyecto?

Blooz-app es la aplicación móvil para los conductores de reparto ("Bloozer") de la plataforma Blooz. Está construida con React Native 0.64.0, React 17 y TypeScript 3.8, usando React Navigation v5 para la navegación. Funciona como un cliente ligero (thin client) que consume una API REST externa para sincronizar datos con la plataforma web de Blooz.

## ¿Qué hace?

La app permite a un conductor:

1. Autenticarse con email y contraseña (`/auth/request-token`).
2. Persistir la sesión mediante AsyncStorage (token y datos de usuario), evitando pedir login en cada apertura.
3. Visualizar sus rutas y órdenes asignadas (AssignedRoutes), consultando los pedidos desde la API con un rango de fechas.
4. Ver el detalle de una orden (OrderDetail), incluyendo código, estado, tracking, destinos, cliente y totales de pago.
5. Consultar su historial de rutas, distritos de cobertura y datos de su cuenta.
6. Cerrar sesión, eliminando token y usuario del almacenamiento local.

## ¿Para qué sirve?

Sirve para digitalizar la operación de última milla (last-mile delivery) en un modelo B2B de logística. Permite que el repartidor reciba, ejecute y haga seguimiento de sus entregas directamente desde su dispositivo móvil, sin depender de llamadas, WhatsApp o planillas manuales. A su vez, la plataforma mantiene trazabilidad en tiempo real del estado de cada orden.

## Puntos fuertes para defender en una entrevista

### Arquitectura limpia y separada de responsabilidades

- **Capa de servicios**: `api.ts` define dos instancias de Axios: `publicApi` (endpoints abiertos) y `protectedApi` con un interceptor de request que inyecta el header `Authorization: Token <token>` desde AsyncStorage automáticamente.
- **Estado global de autenticación**: Patrón Context + Reducer (`AuthContext.tsx` + `AuthReducer.tsx`) con estados explícitos: `checking`, `authenticated`, `not-authenticated`.
- **Contratos TypeScript**: Interfaces fuertes en `src/interfaces/` para User, Bloozer, Client, Order, Destination, Package, Tracking, Quotation, etc., lo que reduce errores al consumir la API.

### Navegación profesional y anidada

- **LoginStackNavigator**: decide condicionalmente entre Login y la app principal según el estado de auth, mostrando LoadingScreen mientras se verifica el token guardado.
- **AppStackNavigator**: pila con pestañas superiores (RoutesTopTabNavigator) y detalle de orden.
- **RoutesTopTabNavigator**: pestañas con AssignedRoutes y RoutesInProgress.
- **AppDrawerNavigator**: menú lateral para navegación secundaria (Historial, Distritos, Cuenta).

### Stack tecnológico maduro para la época

- React Navigation v5 (estándar en RN).
- Native Base para componentes UI consistentes.
- React Native Vector Icons para iconografía.
- react-native-safe-area-context para manejo de notches y barras de sistema.
- Jest + react-test-renderer para pruebas unitarias.

## Trade-offs y qué mejoraría (muestra criterio técnico)

- URL de API hardcodeada: en desarrollo apunta a `localhost:8383`; debería usar variables de entorno (react-native-config o similar) para distinguir dev/staging/prod.
- Hook con fechas fijas: `useOrdersBloozer` consulta un rango estático (`2021-07-31:2021-08-31`). Debería aceptar fechas dinámicas desde la UI.
- Pantallas placeholders: varias vistas (Account, History, MyDistricts, RoutesInProgress) son esqueletos con texto estático; faltan por completar.
- Versión antigua de React Native (0.64): limita el uso de librerías modernas y el upgrade a la nueva arquitectura (Fabric/TurboModules).
- Cobertura de tests mínima: solo existe una prueba de renderizado del App; faltan tests de integración para auth y servicios.

## Cierre de la defensa

"En resumen, Blooz-app es una solución móvil enfocada en operadores logísticos B2B que resuelve un problema real del mercado: la falta de herramientas móviles para conductores de última milla. Desde el punto de vista técnico, demuestra buena aplicación de React Navigation, manejo de estado con Context/Reducer, capa de servicios con Axios e interceptores de autenticación, y tipado estricto con TypeScript. Tiene áreas de mejora obvias, pero la base está bien estructurada para escalar."

---

# 4. DECISIONES TÉCNICAS

## 1. Decisión técnica: Navigator centralizado de autenticación

**Qué se hizo:** En `src/navigator/LoginStackNavigator.tsx` se creó un navegador stack que evalúa el estado de autenticación (`checking`, `authenticated`, `not-authenticated`) proveniente del AuthContext. Mientras el estado es `checking` renderiza `LoadingScreen`; si no está autenticado muestra `Login`; si está autenticado renderiza `AppStackNavigator`.

**Por qué:** Para evitar repetir la lógica de "si el usuario tiene sesión mostrar la app, si no mostrar el login" en cada pantalla. El dispatcher centraliza la decisión de qué navegar según el estado de sesión, y cualquier cambio en el flujo de entrada se hace en un solo lugar.

**Evidencia en el código:**
- `src/navigator/LoginStackNavigator.tsx:12-33` tiene el condicional basado en `status` que renderiza `LoadingScreen`, `Login` o `AppStackNavigator`.

**Qué decir en la entrevista:**
"Creé un dispatcher de navegación centralizado para la autenticación. Cada pantalla no necesita preguntar '¿está logueado el usuario?'; el `LoginStackNavigator` evalúa el estado del contexto y decide qué renderizar. Así centralizo el control de acceso y evito duplicar lógica condicional en cada componente."

**Límite honesto:**
"Este enfoque acopla la navegación al estado de auth. Si en el futuro necesito rutas públicas dentro de la app autenticada (por ejemplo, una pantalla de recuperación de contraseña accesible sin sesión), tendría que refactorizar el navegador para permitir rutas públicas y privadas dentro del mismo stack."

---

## 2. Decisión técnica: Dos instancias de Axios con interceptor de token automático

**Qué se hizo:** En `src/services/api.ts` se crearon dos instancias de Axios: `publicApi` para endpoints abiertos (login) y `protectedApi` para endpoints autenticados. La instancia `protectedApi` tiene un interceptor de request que lee el token desde AsyncStorage y lo inyecta en el header `Authorization: Token <token>` de cada petición.

**Por qué:** Para separar claramente las llamadas que requieren autenticación de las que no, y para no tener que agregar manualmente el header de autorización en cada servicio o componente que consuma la API. El token se gestiona en un solo lugar.

**Evidencia en el código:**
- `src/services/api.ts:16-32` define `protectedApi` con el interceptor que obtiene el token de AsyncStorage y lo agrega al header común.

**Qué decir en la entrevista:**
"Implementé una instancia de Axios protegida con un interceptor que inyecta el token automáticamente desde el almacenamiento local. Así, cualquier servicio que use `protectedApi` ya viene autenticado por defecto, y no olvido enviar el header en ninguna petición."

**Límite honesto:**
"Si el token expira o es inválido, el interceptor no maneja automáticamente un refresh token ni redirige al login; la app simplemente recibiría un error 401 y debería manejarse caso por caso en cada pantalla."

---

## 3. Decisión técnica: Estado de sesión con Context + Reducer y persistencia en AsyncStorage

**Qué se hizo:** En `src/context/AuthContext.tsx` y `src/context/AuthReducer.tsx` se implementó un proveedor de contexto con un reducer que maneja los estados `checking`, `authenticated` y `not-authenticated`. Al montarse el `AuthProvider`, ejecuta `checkToken()` que lee token y user de AsyncStorage y restaura la sesión si existen. El login guarda ambos valores en AsyncStorage y el logout los elimina.

**Por qué:** Para tener una fuente única de verdad sobre la sesión del usuario, accesible desde cualquier componente mediante `useContext`, y para que la app recuerde al usuario entre reinicios sin pedir credenciales nuevamente.

**Evidencia en el código:**
- `src/context/AuthContext.tsx:32-128` contiene el `AuthProvider` con `useReducer`, `checkToken`, `signIn` y `logOut`.
- `src/context/AuthReducer.tsx:18-60` define el reducer con los estados de autenticación.

**Qué decir en la entrevista:**
"Usé Context API combinado con un reducer para manejar el estado de autenticación de forma predecible. Los estados son explícitos (`checking`, `authenticated`, `not-authenticated`) y la sesión se persiste en AsyncStorage, por lo que el usuario no tiene que iniciar sesión cada vez que abre la app."

**Límite honesto:**
"Al guardar el token y el usuario en AsyncStorage sin cifrado, la información viaja en texto plano en el dispositivo. Para producción agregaría cifrado o un almacén más seguro como Keychain (iOS) / EncryptedSharedPreferences (Android)."

---

## 4. Decisión técnica: Contratos de datos con TypeScript por dominio

**Qué se hizo:** En `src/interfaces/appInterfaces.tsx` y `src/interfaces/routeInterfaces.tsx` se definieron interfaces TypeScript para modelar las respuestas de la API: User, Bloozer, Client, Order, Destination, Package, Tracking, Quotation, DeliveryAddress, entre otras.

**Por qué:** Para tener tipado estricto al consumir la API, evitar errores de propiedad `undefined` o tipos incorrectos, y servir como documentación viva de la estructura de datos que devuelve el backend. También facilita el trabajo en equipo porque todos usan los mismos contratos.

**Evidencia en el código:**
- `src/interfaces/appInterfaces.tsx:20-180` define User, Orders, Client, Tracking, Quotation, etc.
- `src/interfaces/routeInterfaces.tsx:1-153` define BloozerRoutes, Destination, Package, Route, Location, etc.

**Qué decir en la entrevista:**
"Definí interfaces TypeScript separadas por dominio para que cada objeto de la API tenga un contrato claro. Esto me permitió trabajar con autocompletado y detección de errores en tiempo de compilación, y evita que la app falle en runtime por campos faltantes o mal tipados."

**Límite honesto:**
"Las interfaces se definieron manualmente basadas en la documentación de la API. Si el backend cambia un campo, TypeScript no lo detecta automáticamente; idealmente usaría codegen o validación en runtime con Zod para mayor seguridad."

---

## 5. Decisión técnica: Hooks personalizados para lógica reutilizable

**Qué se hizo:** Se crearon hooks custom en `src/hooks/`: `useForm.tsx` es un hook genérico que maneja el estado de cualquier formulario dado un estado inicial; `useOrdersBloozer.tsx` (definido internamente como `useRoutesBloozer`) encapsula la llamada a `protectedApi.get('/order/orders/...')` y expone la lista de rutas.

**Por qué:** Para extraer la lógica de negocio de los componentes de UI y hacerla reutilizable y testeable. Los componentes se quedan encargados solo de renderizar, mientras los hooks manejan el estado y las llamadas a la API.

**Evidencia en el código:**
- `src/hooks/useForm.tsx:1-18` implementa el hook genérico de formularios.
- `src/hooks/useOrdersBloozer.tsx:5-20` encapsula el fetch de órdenes y su estado local.

**Qué decir en la entrevista:**
"Extraí la lógica de formularios y de obtención de órdenes en hooks personalizados. Así los componentes quedan limpios, enfocados en la presentación, y la lógica puede reutilizarse en otras pantallas sin duplicar código."

**Límite honesto:**
"El hook `useOrdersBloozer` consulta un rango de fechas hardcodeado (`2021-07-31:2021-08-31`), por lo que no es dinámico. Lo cambiaría para aceptar fechas como parámetro y hacerlo usable en cualquier contexto de fechas."

---

# 5. PREGUNTAS TÉCNICAS

## 1. ¿Cómo gestionan el estado de autenticación en la app?

**Respuesta recomendada:**
Usamos un patrón Context + Reducer en `src/context/AuthContext.tsx` y `src/context/AuthReducer.tsx`. El `AuthProvider` al montarse ejecuta `checkToken()`, que lee token y user desde AsyncStorage y restaura la sesión si existen. Los estados posibles son `checking`, `authenticated` y `not-authenticated`. Al hacer login, se guardan ambos valores en AsyncStorage; al cerrar sesión, se eliminan.

**Evidencia:**
- `src/context/AuthContext.tsx:32-128` — AuthProvider con `useReducer`, `checkToken`, `signIn` y `logOut`.
- `src/context/AuthReducer.tsx:18-60` — reducer con los estados de autenticación.
- `src/navigator/LoginStackNavigator.tsx:12-33` — navega según `status` del contexto.

**Límite honesto que puedes mencionar:**
"El token y el usuario se guardan en AsyncStorage sin cifrado. Para producción usaría Keychain (iOS) o EncryptedSharedPreferences (Android) en lugar de almacenamiento en texto plano."

---

## 2. ¿Cómo se realizan las llamadas a la API y cómo manejan el token de autenticación?

**Respuesta recomendada:**
En `src/services/api.ts` creamos dos instancias de Axios: `publicApi` para endpoints abiertos (como el login) y `protectedApi` para endpoints autenticados. La instancia `protectedApi` tiene un interceptor de request que lee el token desde AsyncStorage y lo inyecta en el header `Authorization: Token <token>` de cada petición, para no tener que agregarlo manualmente en cada servicio.

**Evidencia:**
- `src/services/api.ts:16-32` — definición de `protectedApi` con el interceptor que inyecta el header de autorización.
- `src/services/backend.ts:9-15` — método login que usa `protectedApi.post('/auth/request-token', payload)`.

**Límite honesto que puedes mencionar:**
"El interceptor no maneja automáticamente un refresh token ni redirige al login ante un 401; cada pantalla debe manejar el error de expiración de token por separado."

---

## 3. ¿Cómo está estructurada la navegación de la aplicación?

**Respuesta recomendada:**
Usamos React Navigation v5 con navegadores anidados. `LoginStackNavigator` actúa como dispatcher de auth: mientras el estado es `checking` muestra `LoadingScreen`; si no está autenticado muestra `Login`; si lo está, muestra `AppStackNavigator`. Dentro de la app autenticada, `AppStackNavigator` contiene `RoutesTopTabNavigator` (pestañas superiores: Rutas asignadas / Rutas en progreso) y la pantalla `OrderDetail`. También existe `AppDrawerNavigator` para el menú lateral (Mis Rutas, Historial, Mis Distritos, Mi cuenta).

**Evidencia:**
- `src/navigator/LoginStackNavigator.tsx` — flujo condicional de auth.
- `src/navigator/AppStackNavigator.tsx:8-34` — stack con pestañas y detalle de orden.
- `src/navigator/RoutesTopTabNavigator.tsx:10-32` — navegador de pestañas superiores.
- `src/navigator/AppDrawerNavigator.tsx:10-18` — menú lateral.

**Límite honesto que puedes mencionar:**
"El navegador de auth acopla la navegación al estado de sesión. Si necesitáramos rutas públicas dentro de la app autenticada (como recuperación de contraseña), habría que refactorizar para permitir rutas públicas y privadas dentro del mismo stack."

---

## 4. ¿Cómo implementaron el listado de órdenes asignadas al conductor?

**Respuesta recomendada:**
Creamos un hook personalizado `useOrdersBloozer` (definido internamente como `useRoutesBloozer`) en `src/hooks/useOrdersBloozer.tsx` que llama a `protectedApi.get('/order/orders/{rango_de_fechas}` y expone la lista de rutas. La pantalla `AssignedRoutes` consume ese hook y renderiza una lista de componentes `OrderCard` con los datos de cada orden (código, kms, tiempo, pago y fecha).

**Evidencia:**
- `src/hooks/useOrdersBloozer.tsx:5-20` — hook que obtiene las órdenes desde la API.
- `src/screens/routesTabs/AssignedRoutes.tsx:11-27` — pantalla que mapea las rutas y renderiza `OrderCard`.
- `src/components/OrderCard.tsx:1-121` — componente visual de cada orden.

**Límite honesto que puedes mencionar:**
"El hook consulta un rango de fechas hardcodeado (`2021-07-31:2021-08-31`). Lo cambiaría para aceptar fechas dinámicas como parámetro y hacerlo reutilizable en cualquier contexto."

---

## 5. ¿Cómo agregaron la pantalla de detalle de orden?

**Respuesta recomendada:**
Agregamos la pantalla `OrderDetail` en `src/screens/OrderDetail.tsx` con `useSafeAreaInsets` para respetar el área segura del dispositivo. Se navega a ella desde `AppStackNavigator` pasando el nombre de la ruta, y desde `AssignedRoutes` se dispara la navegación con `navigation.navigate('OrderDetail')` al presionar una tarjeta.

**Evidencia:**
- `src/screens/OrderDetail.tsx:1-15` — pantalla de detalle con safe area insets.
- `src/navigator/AppStackNavigator.tsx:25-31` — registro de la pantalla `OrderDetail` en el stack.
- `src/screens/routesTabs/AssignedRoutes.tsx:25` — `onPress={() => navigation.navigate('OrderDetail')}`.

**Límite honesto que puedes mencionar:**
"Por ahora `OrderDetail` solo muestra texto estático (`Detalle de la orden`). No recibe ni renderiza los datos reales de la orden seleccionada; falta conectar la navegación con los parámetros de la orden."

---

## 6. ¿Cómo definieron los contratos de datos con TypeScript?

**Respuesta recomendada:**
Definimos interfaces TypeScript en `src/interfaces/appInterfaces.tsx` y `src/interfaces/routeInterfaces.tsx` para modelar las respuestas de la API: User, Bloozer, Client, Orders, Destination, Package, Tracking, Quotation, DeliveryAddress, entre otras. Esto da tipado estricto al consumir la API y sirve como documentación viva de la estructura de datos.

**Evidencia:**
- `src/interfaces/appInterfaces.tsx:20-180` — interfaces de dominio principal.
- `src/interfaces/routeInterfaces.tsx:1-153` — interfaces específicas de rutas y órdenes.

**Límite honesto que puedes mencionar:**
"Las interfaces se definieron manualmente. Si el backend cambia un campo, TypeScript no lo detecta automáticamente; idealmente usaría codegen o validación en runtime con Zod para mayor seguridad."

---

## 7. ¿Cómo manejan las áreas seguras del dispositivo (notch, barra de estado)?

**Respuesta recomendada:**
Usamos `react-native-safe-area-context` y el hook `useSafeAreaInsets()` en pantallas como `OrderDetail`, `Account`, `History`, `MyDistricts` y `RoutesTopTabNavigator` para aplicar `paddingTop` dinámico según el dispositivo.

**Evidencia:**
- `src/screens/OrderDetail.tsx:6-12` — `const {top: paddingTop} = useSafeAreaInsets()`.
- `src/screens/Account.tsx:6-12` — mismo patrón.
- `src/screens/History.tsx:6-12` — mismo patrón.
- `src/screens/MyDistricts.tsx:6-12` — mismo patrón.
- `src/navigator/RoutesTopTabNavigator.tsx:10-14` — `paddingTop` en el contenedor de pestañas.

**Límite honesto que puedes mencionar:**
"Solo aplicamos `paddingTop`. En dispositivos con notch en la parte inferior o gestos de navegación, faltaría manejar `bottom`, `left` y `right` de `useSafeAreaInsets`."

---

## 8. Noté muchos commits de "Renaming class names" y "Updating component name". ¿Qué indica eso sobre tu proceso?

**Respuesta recomendada:**
Esos commits reflejan un proceso de refactorización iterativa para estandarizar los nombres de clases, componentes y hooks a medida que el proyecto crecía. Por ejemplo, renombramos el hook de órdenes y sus estados, unificamos nombres entre navegadores y componentes, y actualizamos nombres de archivos para que fueran consistentes con su responsabilidad.

**Evidencia (commits reales):**
- Renaming Hook and states
- Updating component name (varios commits)
- Renaming class names (varios commits)
- Updating file name
- Unifying names (commit b1d2157)

**Límite honesto que puedes mencionar:**
"Hubo commits temporales (`Demo`, `temporal commit`) durante el desarrollo. En un flujo profesional los aplanaría o haría squash antes de hacer merge a la rama principal para mantener un historial limpio."

---

## 9. ¿Qué harías si necesitas agregar una nueva pantalla o una nueva pestaña de rutas?

**Respuesta recomendada:**
Para una nueva pantalla, la crearía en `src/screens/`, la registraría en el navegador correspondiente (`AppStackNavigator` o `RoutesTopTabNavigator`) y agregaría la navegación desde el componente que la invoque. Para una nueva pestaña, agregaría un `Tab.Screen` en `RoutesTopTabNavigator.tsx`.

**Evidencia:**
- `src/navigator/AppStackNavigator.tsx:21-31` — estructura para agregar nuevas pantallas al stack.
- `src/navigator/RoutesTopTabNavigator.tsx:17-30` — estructura para agregar nuevas pestañas.

**Límite honesto que puedes mencionar:**
"Actualmente varias pantallas son placeholders (`Account`, `History`, `MyDistricts`, `RoutesInProgress`) con solo texto estático. Antes de agregar más, completaría las existentes para no acumular deuda técnica."

---

## 10. ¿Cuál es el mayor problema o deuda técnica que ves en este proyecto y cómo lo resolverías?

**Respuesta recomendada:**
Varios puntos: la URL de la API está hardcodeada a `localhost:8383` en `src/services/api.ts` (debería usar variables de entorno); el hook de órdenes usa fechas fijas; varias pantallas son placeholders; React Native 0.64 es una versión antigua; y la cobertura de tests es mínima (solo una prueba de renderizado del `App`). Resolvería eso usando `react-native-config` para entornos, fechas dinámicas en el hook, completando las pantallas, evaluando un upgrade de RN y agregando tests de integración para auth y servicios.

**Evidencia:**
- `src/services/api.ts:5` — `const baseURL = 'http://localhost:8383/api';` (producción comentada).
- `src/hooks/useOrdersBloozer.tsx:9` — rango de fechas hardcodeado.
- `__tests__/App-test.tsx:12-14` — única prueba existente.
- `package.json:23` — `"react-native": "0.64.0"`.

**Límite honesto que puedes mencionar:**
"React Native 0.64 limita el uso de librerías modernas y el upgrade a la nueva arquitectura (Fabric/TurboModules). Cualquier migración requeriría pruebas exhaustivas en Android e iOS antes de subir a producción."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol

En el proyecto Blooz-app fungí como Desarrollador Mobile, responsable de la creación y mantenimiento de la aplicación móvil nativa de la plataforma de entrega, desarrollada con React Native y TypeScript.

Entre mis responsabilidades destacan:

- Desarrollo de la app móvil con React Native 0.64 y TypeScript para iOS y Android.
- Implementación de navegación con React Navigation 5 (Stack Navigator, Drawer Navigator, Material Top Tabs y Bottom Tabs).
- Manejo de estado de autenticación con React Context API y useReducer (AuthContext, AuthReducer).
- Consumo de APIs REST mediante Axios y persistencia local con AsyncStorage.
- Construcción de interfaz de usuario con NativeBase y componentes reutilizables personalizados (MainBtn, UnderlineInput, OrderCard).
- Desarrollo de pantallas principales: login, historial de pedidos, detalle de orden, distritos, cuenta y loading screen.
- Creación de hooks personalizados (useForm, useOrdersBloozer) para lógica reutilizable.
- Definición de interfaces TypeScript para tipado de datos de la app y rutas (appInterfaces, routeInterfaces).
- Escritura de pruebas unitarias con Jest y react-test-renderer.
- Configuración y ejecución de linting con ESLint y formateo con Prettier.

## Aprendizajes

Durante este proyecto consolidé y adquirí los siguientes conocimientos:

- Desarrollo móvil con React Native: estructura de proyecto, ciclo de vida de componentes, estilo con StyleSheet y manejo de plataformas (iOS/Android).
- Navegación en React Native: configuración de navegadores anidados (drawer dentro de stack, tabs dentro de stack) y paso de parámetros entre pantallas.
- Gestión de estado global: uso de Context API y useReducer para manejar sesión de usuario y datos de autenticación de forma centralizada.
- Persistencia local: almacenamiento y recuperación de tokens y datos de usuario con AsyncStorage.
- Tipado con TypeScript: definición de interfaces para props, estado y respuestas de API, mejorando la mantenibilidad y detección de errores en tiempo de compilación.
- Consumo de APIs desde móvil: llamadas HTTP con Axios, manejo de loading states y errores en entorno mobile.
- Hooks personalizados: extracción de lógica de negocio y formularios en hooks reutilizables.
- Pruebas unitarias en React Native: configuración de Jest con preset de React Native y renderizado de componentes para testing.
- Calidad de código: uso de ESLint y Prettier para mantener consistencia y estilo en el código móvil.

---

# rol seccion complementaria

## Mi rol

Fui el desarrollador móvil principal de Blooz-app, responsable de construir la aplicación para conductores (Bloozer) de la plataforma Blooz. Mi trabajo abarcó desde la configuración del entorno (React Native 0.64, TypeScript, React Navigation v5) hasta la implementación de pantallas, navegación, autenticación, consumo de API REST y componentes UI reutilizables. También lideré la refactorización iterativa de nombres de componentes, hooks y archivos para mantener consistencia a medida que el proyecto crecía.

Aprendizajes clave

### 1. Arquitectura de autenticación en móvil

Aprendí a diseñar un flujo de sesión robusto usando Context + Reducer con AsyncStorage. Entendí la importancia de separar instancias de Axios (publicApi vs protectedApi) y usar interceptores para inyectar el token automáticamente, evitando repetir lógica de autorización en cada llamada.

### 2. Navegación anidada en React Native

Implementé navegadores anidados (Stack, Drawer y Material Top Tabs) con React Navigation v5. Aprendí a usar un "dispatcher" de navegación basado en el estado de autenticación (checking, authenticated, not-authenticated) para decidir qué renderizar sin duplicar condicionales en cada pantalla.

### 3. TypeScript como contrato con el backend

Definir interfaces estrictas para los modelos de dominio (User, Bloozer, Client, Order, Destination, Package, Tracking, Quotation) me ayudó a detectar errores en tiempo de compilación y a documentar la estructura de datos que consume la app.

### 4. Manejo de áreas seguras y diseño multiplataforma

Usé react-native-safe-area-context para adaptar pantallas a notches y barras del sistema en iOS y Android, aprendiendo que el padding dinámico es esencial para evitar que el contenido quede oculto.

### 5. Refactorización iterativa

Los múltiples commits de "Renaming class names", "Updating component name" y "Unifying names" me enseñaron que nombrar bien las cosas desde el inicio ahorra deuda técnica. Estandarizar nombres de componentes, hooks y archivos mejora la mantenibilidad y facilita el trabajo en equipo.

### Lo que haría diferente hoy

- Usaría variables de entorno para la URL de la API en lugar de tenerla hardcodeada a localhost.
- Implementaría validación en runtime (por ejemplo con Zod) además de las interfaces TypeScript.
- Aumentaría la cobertura de tests más allá de la prueba básica de renderizado del App.
- Usaría almacenamiento cifrado (Keychain/EncryptedSharedPreferences) para el token y datos del usuario.
- Completaría las pantallas que actualmente son placeholders (Account, History, MyDistricts, RoutesInProgress).