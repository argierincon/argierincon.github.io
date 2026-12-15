# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

## 1. ¿Qué es este proyecto?

**Timer** es una aplicación nativa multiplataforma desarrollada en **Swift** con **SwiftUI**, diseñada para ejecutarse en **iPhone (iOS)** y **Apple Watch (watchOS)** de forma sincronizada. Su propósito es funcionar como un **temporizador de entrenamientos y sesiones deportivas** que permite al usuario configurar, ejecutar y monitorizar rutinas de ejercicio con control preciso del tiempo, fases de trabajo y descanso, y registro de métricas de salud.

El proyecto fue creado por **Argie Rincón** (fecha de inicio: enero 2026) y está estructurado como un proyecto de Xcode (`.xcodeproj`) con dos targets principales:

- `Timer` → app para iOS
- `Timer Watch App` → app para Apple Watch (complementaria y espejada)

Ambos targets comparten lógica de negocio a través del módulo `Shared/`, lo que permite mantener una única fuente de verdad para el estado del entrenamiento, el temporizador, las fases y la sincronización entre dispositivos.

---

## 2. ¿Qué hace y para qué sirve?

Timer permite al usuario:

1. **Seleccionar el tipo de entrenamiento** desde la pantalla principal (`HomeView`):
   - **Series**: ciclos de trabajo y descanso repetidos un número de series determinado.
   - **Circuito**: estaciones de ejercicio con tiempo de cambio entre ellas, repetidas en vueltas.
   - **Mindfulness**: sesiones de atención plena / meditación.

2. **Configurar la sesión** (`SessionConfigView`): definir tiempos de preparación, entrenamiento, descanso, número de series/estaciones/vueltas, tipo de actividad y observar la duración neta calculada de la sesión.

3. **Ejecutar la sesión** (`WorkoutSessionView`): visualizar un temporizador grande y legible, barra de progreso, fase actual (preparación / entrenamiento / descanso / cambio), número de serie o vuelta, y controles integrados de pausa y parada.

4. **Sincronizar en tiempo real** entre iPhone y Apple Watch mediante **HealthKit mirroring** (`HKWorkoutSession`), de modo que el reloj y el teléfono muestren el mismo tiempo restante, fase actual y métricas de salud (frecuencia cardíaca, energía activa).

5. **Registrar el entrenamiento en HealthKit**: al finalizar, la sesión queda guardada en la app Salud del usuario con ruta (GPS), frecuencia cardíaca, calorías activas y tipo de actividad.

6. **Ver un resumen** (`ResumenView`) al finalizar con el tiempo total de la sesión.

---

## 3. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### ¿Qué problema resuelve?

Timer resuelve la **fragmentación y falta de sincronización entre dispositivos al entrenar**, específicamente:

- **Desfase entre iPhone y Apple Watch**: al iniciar un entrenamiento en el reloj, el iPhone no sabe qué fase está en curso ni cuánto tiempo queda. Timer sincroniza ambos dispositivos en tiempo real mediante mirroring de HealthKit, para que el usuario pueda dejar el reloj en la muñeca y consultar el progreso desde el iPhone (o viceversa) sin perder información.
- **Falta de temporizadores especializados por tipo de rutina**: los relojes y teléfonos incluyen cronómetros genéricos, pero no ofrecen plantillas para series, circuitos con estaciones ni mindfulness con fases diferenciadas y sonidos de transición.
- **Pérdida de métricas al no registrar entrenamientos**: muchos usuarios hacen entrenamiento por intervalos sin que quede constancia en Salud. Timer integra HealthKit para que cada sesión quede documentada con ruta GPS, FC y calorías.
- **Experiencia visual deficiente durante el esfuerzo**: Timer usa interfaz de alto contraste (fondo negro, temporizador grande, colores por fase) pensada para ser legible con un vistazo mientras se hace ejercicio.

### ¿Es un problema real en el mercado?

**Sí.** Es un problema real y vigente:

- El mercado de **wearables y fitness tech** está en expansión (Apple Watch, Garmin, Fitbit, etc.), y los usuarios buscan aplicaciones que aprovechen el reloj como compañero de entrenamiento, no solo como notificador.
- La **sincronización iPhone ↔ Apple Watch** no es trivial para desarrolladores de terceros (requiere `WCSession`, `HKWorkoutSession`, background modes, manejo de latencia). Una app que lo resuelva de forma fluida tiene valor diferencial.
- Existen apps de temporizador (Interval Timer, Seconds, etc.), pero pocas combinan **temporizador por fases + mirroring entre dispositivos + registro automático en HealthKit** en una sola experiencia nativa de Apple.
- El enfoque en **entrenamiento por series y circuitos** cubre un nicho concreto de usuarios de gimnasio, crossfit, HIIT y running que necesitan temporizadores específicos y no genéricos.

---

## 4. Estructura, arquitectura y entorno de ejecución

### 4.1 Estructura de directorios

```
Timer/
├── Timer.xcodeproj/               # Proyecto de Xcode (targets iOS + watchOS)
├── Timer-Watch-App-Info.plist     # Configuración del target watchOS
├── Timer/
│   ├── TimerApp.swift             # Punto de entrada iOS (@main)
│   ├── Info.plist                 # Configuración iOS (background location)
│   ├── Timer.entitlements         # Capacidades iOS
│   ├── ContentView.swift
│   ├── LocationManager.swift
│   ├── LocationPermissionAnchor.swift
│   ├── Components/                # Componentes reutilizables iOS
│   │   ├── ActivitySettingRow.swift
│   │   ├── ActivityTypePicker.swift
│   │   ├── ProgressBar.swift
│   │   ├── SettingRow.swift
│   │   └── WheelPicker.swift
│   └── Views/                     # Vistas iOS
│       ├── HomeView.swift
│       ├── SessionConfigView.swift
│       ├── TimerView.swift
│       ├── WorkoutSessionView.swift
│       ├── ControlesView.swift
│       ├── ResumenView.swift
│       ├── MindfulnessView.swift
│       ├── FinalizarTimerView.swift
│       └── SoundCheckView.swift
├── Timer Watch App/               # Target watchOS
│   ├── TimerApp.swift             # Punto de entrada watchOS (@main)
│   ├── AppDelegate.swift
│   ├── Timer Watch App.entitlements
│   ├── Components/                # Componentes watchOS
│   │   ├── ActivitySettingRow.swift
│   │   ├── ActivityTypeSettingRow.swift
│   │   ├── ActivityTypePickerView.swift
│   │   ├── ProgressBar.swift
│   │   ├── SettingRow.swift
│   │   └── WheelPickerView.swift
│   └── Views/                     # Vistas watchOS
│       ├── HomeView.swift
│       ├── TimerView.swift
│       ├── WorkoutSessionView.swift
│       ├── SessionConfigView.swift
│       ├── ControlesView.swift
│       ├── ResumenView.swift
│       ├── MindfulnessView.swift
│       └── FinalizarTimerView.swift
└── Shared/                        # Código compartido iOS + watchOS
    ├── WorkoutManager.swift                  # Singleton central de estado
    ├── WorkoutManager+Controles.swift
    ├── WorkoutManager+HealthKit.swift
    ├── WorkoutManager+iOS.swift
    ├── WorkoutManager+Location.swift
    ├── WorkoutManager+UI-Mirroring.swift
    ├── WorkoutManager+watchOS.swift
    ├── Models/
    │   ├── StructTimer.swift         # Configuración de temporizador (Codable)
    │   ├── FaseSchema.swift          # Estados de fase (enum con título y color)
    │   ├── TimerType.swift           # series / circuito
    │   ├── ActivityTypeOption.swift  # Tipo de actividad + mapeo HealthKit
    │   ├── FaseTimer.swift
    │   ├── Colors.swift
    │   ├── ActivePicker.swift
    │   └── SessionViewModel.swift    # ViewModel de configuración de sesión
    ├── WorkoutEngine/                # Motor del temporizador y fases
    │   ├── TimerManager.swift        # Cuenta atrás (ticker 0.1s)
    │   ├── PhaseManager.swift        # Máquina de estados de fases
    │   ├── SoundManager.swift        # Gestión de sonidos
    │   └── LocationTrackerManager.swift
    └── Utils/
        ├── FuncionesAuxiliares.swift
        └── TimerFormatter.swift      # Formateo de tiempos
```

### 4.2 Arquitectura

El proyecto sigue una arquitectura **basada en SwiftUI + estado centralizado (singleton)**, con separación clara por capas:

| Capa | Responsabilidad | Archivos clave |
|------|----------------|----------------|
| **Presentación** | Vistas declarativas SwiftUI, navegación, controles de usuario | `Views/`, `Components/` |
| **ViewModel / Estado de sesión** | Configuración de sesión, cálculo de duración, estado de UI | `SessionViewModel.swift`, `WorkoutManager` (@Published) |
| **Dominio / Lógica de negocio** | Máquina de estados de fases, cuenta atrás, sonidos | `PhaseManager.swift`, `TimerManager.swift`, `SoundManager.swift` |
| **Integración / Plataforma** | HealthKit, CoreLocation, mirroring iPhone ↔ Watch | `WorkoutManager+HealthKit.swift`, `WorkoutManager+Location.swift`, `WorkoutManager+iOS/watchOS.swift` |
| **Modelos de datos** | Structs y enums que representan la configuración y el estado | `Models/` |

**Patrones de diseño identificados:**

- **Singleton**: `WorkoutManager.shared` es la instancia única que expone el estado de la sesión a toda la jerarquía de vistas mediante `.environmentObject`.
- **ObservableObject / @Published**: el manager publica cambios de estado (`sessionState`, `heartRate`, `activeEnergy`, `faseEstado`, `tiempoRestante`, etc.) que las vistas reaccionan automáticamente.
- **Compiler directives (`#if os(iOS)` / `#if os(watchOS)`)**: el código compartido en `Shared/` se compila condicionalmente según la plataforma, permitiendo una única base de lógica para ambos targets.
- **AsyncStream + Combine**: `WorkoutManager` usa un `AsyncStream` para serializar cambios de estado de la sesión de entrenamiento (`HKWorkoutSessionState`) y un `Set<AnyCancellable>` para bindings de Combine.
- **Máquina de estados (PhaseManager)**: define el flujo de fases (`preparación → entrenamiento → descanso → cambioEjercicio`) con lógica distinta para `series` y `circuito`.
- **Mirroring (espejado)**: comunicación bidireccional iPhone ↔ Apple Watch a través de `HKWorkoutSession.sendToRemoteWorkoutSession`, enviando paquetes `WorkoutElapsedTime` (tiempo restante, fase, métricas de salud) codificados en JSON.

### 4.3 Entorno de ejecución

- **Lenguaje**: Swift 5.x
- **Framework de UI**: SwiftUI (declarativo)
- **Frameworks de sistema**: HealthKit, CoreLocation, Combine, AVFoundation, os.log
- **Sistemas operativos objetivo**: iOS y watchOS
- **Entorno de desarrollo**: Xcode (`.xcodeproj`), macOS
- **Diseño visual**: Modo oscuro forzado (`.preferredColorScheme(.dark)`), fondo negro en sesiones, tipografía redondeada y monospaced para el temporizador.
- **Ejecución en segundo plano**:
  - iOS: `UIBackgroundModes = location` (para registrar ruta GPS mientras se entrena)
  - watchOS: `WKBackgroundModes = workout-processing` (para procesar entrenamientos en segundo plano)
- **Persistencia**: no hay base de datos local; las sesiones se persisten en HealthKit (app Salud de Apple). La configuración de la sesión viaja codificada entre dispositivos vía mirroring.
- **Ciclo de vida**: `@main` en `TimerApp.swift` (iOS) y `TimerApp.swift` (watchOS), con `WindowGroup` / `NavigationStack` y gestión de `@WKApplicationDelegateAdaptor` en watchOS.

---

## 5. Flujo de uso resumido

1. El usuario abre la app y ve `HomeView` con tres opciones: **Series**, **Circuito**, **Mindfulness**.
2. Al elegir una, llega a `SessionConfigView`, ajusta tiempos, actividad y series/estaciones, y ve la duración neta calculada.
3. Pulsa **INICIAR** → se abre `WorkoutSessionView`.
4. `WorkoutManager.preparar(...)` configura la sesión de HealthKit y el temporizador; `iniciarEntrenamiento()` arranca la fase de preparación.
5. Durante la sesión, `TimelineView` refresca la UI cada 0.1s; el temporizador cuenta atrás y las fases avanzan automáticamente.
6. El usuario puede pausar/reanudar o finalizar desde `ControlesView`.
7. Al terminar, se muestra `ResumenView` con el tiempo total y la sesión queda registrada en HealthKit.
8. Si el usuario tiene un Apple Watch emparejado, tanto el reloj como el iPhone se espejan en tiempo real durante toda la sesión.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

## 1. Contexto general del proyecto

Timer es una app nativa multiplataforma (iOS + watchOS) escrita en Swift y SwiftUI que funciona como temporizador de entrenamientos. Su valor diferencial está en la **sincronización en tiempo real entre iPhone y Apple Watch mediante HealthKit mirroring** y en el registro automático de sesiones en la app Salud de Apple. Antes de tocar código, el nuevo integrante debe entender:

- Hay **dos targets** en el mismo `.xcodeproj`: `Timer` (iOS) y `Timer Watch App` (watchOS).
- La lógica de negocio vive en `Shared/` y se comparte entre ambas plataformas mediante directivas `#if os(iOS)` / `#if os(watchOS)`.
- El estado central de toda la app lo maneja el **singleton `WorkoutManager.shared`**, inyectado a las vistas mediante `.environmentObject`.

---

## 2. Arquitectura y capas que debe conocer

| Capa | Qué hace | Dónde mirar |
|------|----------|-------------|
| **Presentación** | Vistas SwiftUI, navegación, controles de usuario | `Timer/Views/`, `Timer Watch App/Views/`, `Components/` |
| **Estado de sesión** | Publica estado reactivo (`@Published`) y expone la sesión activa | `Shared/WorkoutManager.swift` y sus extensiones |
| **Lógica de dominio** | Máquina de estados de fases, cuenta atrás, sonidos | `Shared/WorkoutEngine/` (`PhaseManager.swift`, `TimerManager.swift`, `SoundManager.swift`) |
| **Integración plataforma** | HealthKit, CoreLocation, mirroring iPhone ↔ Watch | `Shared/WorkoutManager+HealthKit.swift`, `+Location.swift`, `+iOS.swift`, `+watchOS.swift` |
| **Modelos de datos** | Structs/enums de configuración y estado | `Shared/Models/` |

### Patrones clave a dominar

1. **Singleton `WorkoutManager.shared`**: es la única fuente de verdad del entrenamiento. Nunca crear instancias nuevas; siempre usar `.shared`.
2. **ObservableObject / @Published**: las vistas reaccionan a cambios publicados por el manager.
3. **`#if os(iOS)` / `#if os(watchOS)`**: el código en `Shared/` se compila condicionalmente. Modificar aquí afecta a ambas plataformas.
4. **Mirroring HealthKit**: comunicación bidireccional mediante `HKWorkoutSession.sendToRemoteWorkoutSession` con paquetes `WorkoutElapsedTime` codificados en JSON.
5. **AsyncStream + Combine**: `WorkoutManager` serializa cambios de estado de sesión mediante `AsyncStream` y usa `Set<AnyCancellable>` para bindings.

---

## 3. Flujo de ejecución de una sesión

Entender este orden es fundamental para no romper el comportamiento:

1. **HomeView**: el usuario elige Series, Circuito o Mindfulness.
2. **SessionConfigView**: se configuran tiempos, actividad y series/estaciones. Se genera un `StructTimer` vía `SessionViewModel.crearConfiguracion()`.
3. **WorkoutSessionView**: en `.onAppear` llama a `WorkoutManager.preparar(...)` y `iniciarEntrenamiento()`.
4. Durante la sesión, `TimelineView(.periodic)` refresca la UI cada 0.1s; `TimerManager` lleva la cuenta atrás y `PhaseManager` avanza las fases (preparación → entrenamiento → descanso → cambioEjercicio).
5. Los controles de pausa/parada viven en `ControlesView`.
6. Al finalizar, se muestra `ResumenView` y la sesión queda registrada en HealthKit.

---

## 4. Áreas de mayor complejidad (atención especial)

Si el nuevo integrante va a modificar estas zonas, debe leer el código con cuidado y hacer pruebas en dispositivo real:

- **WorkoutManager.swift**: singleton central, manejo de sesión HealthKit, mirroring, `AsyncStream` y delegados `HKWorkoutSessionDelegate`. Cambios aquí pueden desincronizar iPhone y Watch.
- **Shared/WorkoutEngine/PhaseManager.swift**: define el orden de fases. La lógica difiere entre `.series` y `.circuito`.
- **Shared/WorkoutEngine/TimerManager.swift**: temporizador con ticker de 0.1s. Pausa/reanudar/detener deben mantener consistencia con `fechaFinFase`.
- **Mirroring (espejado)**: el envío de datos entre dispositivos usa reintentos y validaciones de estado de sesión. Probar solo en simulador no basta; se necesita Apple Watch real.
- **Background modes**: iOS usa `UIBackgroundModes = location` y watchOS usa `WKBackgroundModes = workout-processing`. Afectan ejecución en segundo plano y permisos.

---

## 5. Requisitos de entorno y configuración

- **Xcode** en macOS.
- **Dispositivos físicos**: iPhone y Apple Watch emparejados (el mirroring no funciona bien solo en simulador).
- **Certificados y provisioning**: ambos targets necesitan firmado válido y entitlements (`Timer.entitlements`, `Timer Watch App.entitlements`).
- **HealthKit**: requiere permiso del usuario para leer/escribir entrenamientos, frecuencia cardíaca, energía activa y rutas.
- **CoreLocation**: requiere permiso de ubicación en uso y background para registrar ruta GPS.
- **Info.plist**: revisar claves de privacidad (`NSLocationWhenInUseUsageDescription`, etc.) antes de correr en dispositivo.

---

## 6. Recomendaciones de trabajo para el nuevo integrante

- **No crear instancias de `WorkoutManager`**: siempre usa `WorkoutManager.shared`.
- **Probar en dispositivo real**: las funcionalidades de HealthKit y mirroring requieren hardware físico.
- **Mantener la separación iOS/watchOS**: si agregas lógica nueva en `Shared/`, usa `#if os(...)` correctamente y verifica que compile en ambos targets.
- **Actualizar la documentación**: si cambia el flujo de sesiones, la arquitectura o los modelos, reflejarlo aquí.
- **Revisar logs con `os.log`**: el proyecto usa `Logger(subsystem: "com.Timer.app", ...)` para rastrear eventos críticos del manager.

---

# 3. DEFENSA TÉCNICA

## 3.1 ¿Qué es este proyecto? (Pitch de ascensor)

Timer es una aplicación nativa multiplataforma (iPhone + Apple Watch) desarrollada en Swift y SwiftUI que funciona como **temporizador inteligente de entrenamientos deportivos**. Permite configurar, ejecutar y monitorizar rutinas por series, circuitos y sesiones de mindfulness, con sincronización en tiempo real entre dispositivos mediante HealthKit mirroring y registro automático de cada entrenamiento en la app Salud de Apple.

---

## 3.2 ¿Qué hace técnicamente?

Desde el punto de vista de ingeniería, el proyecto implementa:

- **Arquitectura multiplataforma con código compartido**: dos targets (`Timer` para iOS y `Timer Watch App` para watchOS) que comparten la lógica de negocio en el módulo `Shared/` mediante directivas `#if os(iOS)` / `#if os(watchOS)`.
- **Estado centralizado y reactivo**: un singleton `WorkoutManager.shared` expone el estado de la sesión (`@Published`) a toda la jerarquía de vistas mediante `.environmentObject`, siguiendo el patrón ObservableObject de SwiftUI.
- **Máquina de estados de fases**: `PhaseManager` controla el flujo preparación → entrenamiento → descanso → cambio de ejercicio, con lógica distinta para modo series y modo circuito.
- **Temporizador de precisión**: `TimerManager` mantiene una cuenta atrás con ticker de 0.1s, soporte de pausa/reanudar/detener y sincronización con la sesión de HealthKit.
- **Mirroring iPhone ↔ Apple Watch**: comunicación bidireccional en tiempo real mediante `HKWorkoutSession.sendToRemoteWorkoutSession`, enviando paquetes `WorkoutElapsedTime` (tiempo restante, fase actual, frecuencia cardíaca, energía activa) codificados en JSON, con lógica de reintentos y estabilización de conexión.
- **Integración con HealthKit y CoreLocation**: solicitud de permisos, registro de entrenamientos (tipo de actividad, ruta GPS, FC, calorías), y background modes (`UIBackgroundModes = location` en iOS, `WKBackgroundModes = workout-processing` en watchOS).
- **Interfaz optimizada para esfuerzo físico**: modo oscuro forzado, fondo negro, temporizador grande tipografía monospaced, barra de progreso y colores por fase para legibilidad de un vistazo mientras se entrena.

---

## 3.3 ¿Para qué sirve y cuál es su valor diferencial?

Sirve para que un usuario pueda entrenar con su Apple Watch y, al mismo tiempo, tener el control y la visibilidad completa de su sesión desde el iPhone (o viceversa), sin perder el rastro de en qué fase está, cuánto tiempo queda ni qué métricas de salud se están generando.

**Argumentos para defenderlo en una entrevista técnica:**

1. **Resuelve un problema real de sincronización entre wearables y móvil.** La mayoría de las apps de temporizador son islas: el reloj sabe una cosa y el teléfono otra. Timer unifica ambos dispositivos en una sola sesión espejada técnicamente mediante HealthKit mirroring, algo que no es trivial de implementar y requiere manejo de estados de sesión, latencia, reconexión y persistencia de datos entre dispositivos.

2. **Demuestra dominio del ecosistema de Apple.** El proyecto integra HealthKit, CoreLocation, Combine, AsyncStream, SwiftUI, `@WKApplicationDelegateAdaptor`, background modes y entitlements. No es una app de tutoriales sencillos; toca APIs avanzadas del sistema.

3. **Arquitectura escalable y mantenible.** Separación clara por capas (presentación, dominio, integración, modelos), uso de singletons para estado global, código compartido condicional entre plataformas, y una máquina de estados explícita para las fases del entrenamiento. Esto facilita añadir nuevos tipos de rutina o nuevos dispositivos sin reescribir la lógica existente.

4. **Enfoque en experiencia de usuario real.** El diseño (fondo negro, texto grande, alto contraste, controles integrados de pausa/parada) está pensado para usarse mientras se hace ejercicio, no solo para verse bien en capturas de pantalla. Eso demuestra pensamiento centrado en el usuario final.

5. **Registro de datos con propósito.** Cada sesión queda documentada en la app Salud de Apple, dando al usuario historial real de su actividad. Esto conecta el temporizador con el ecosistema de salud del usuario, no es solo un cronómetro que se borra al cerrar la app.

---

## 3.4 Resumen para la entrevista (talking points)

> "Timer es una app de entrenamiento nativa para iOS y watchOS construida en Swift y SwiftUI. Su núcleo es un singleton `WorkoutManager` que sincroniza en tiempo real el estado de una sesión de ejercicio entre iPhone y Apple Watch mediante HealthKit mirroring, ejecutando una máquina de estados de fases (preparación, entrenamiento, descanso, cambio) con un temporizador de 0.1s de precisión. Cada sesión se registra en la app Salud con GPS, frecuencia cardíaca y calorías. Desde una perspectiva técnica, el proyecto demuestra manejo de APIs avanzadas de Apple (HealthKit, CoreLocation, Combine, AsyncStream), arquitectura multiplataforma con código compartido condicional, y una UI optimizada para uso físico real. Es un proyecto que une complejidad técnica de backend-dispositivo con una experiencia de usuario concreta y diferenciada en el mercado de wearables."

---

# 4. DECISIONES TÉCNICAS

## 4.1 Decisión técnica: Estado centralizado con singleton WorkoutManager.shared

**Qué se hizo:** Creé una única instancia compartida (`WorkoutManager.shared`) que concentra todo el estado de la sesión de entrenamiento: estado de la sesión HealthKit, frecuencia cardíaca, energía activa, fase actual, tiempo restante, métricas de mirroring y banderas de navegación. Esta instancia se inyecta a toda la jerarquía de vistas mediante `.environmentObject(workoutManager)` tanto en el target iOS (`TimerApp.swift`) como en watchOS (`TimerApp.swift`).

**Por qué:** Evitar propagar el estado manualmente por inicializadores de cada vista y garantizar que iPhone y Apple Watch trabajen sobre la misma fuente de verdad. Al ser un `@StateObject` vinculado al ciclo de vida del `App`, el manager vive mientras la app esté activa y no se reinicia al navegar entre vistas.

**Evidencia en el código:**
- `Shared/WorkoutManager.swift:91` → `static let shared = WorkoutManager()`
- `Timer/TimerApp.swift:14` → `@StateObject private var workoutManager = WorkoutManager.shared`
- `Timer Watch App/TimerApp.swift:17` → `@StateObject private var workoutManager = WorkoutManager.shared`

**Qué decir en la entrevista:** "Decidí usar un singleton como fuente única de estado para que cualquier vista, en iPhone o en el Watch, consuma el mismo estado de sesión sin tener que pasar el manager por inicializador. Si la sesión cambia de fase o llega un dato del reloj, todas las vistas reaccionan automáticamente gracias a `@Published` y `ObservableObject`."

**Límite honesto:** "El singleton acopla fuertemente las vistas al manager. Si el proyecto creciera mucho, evaluaría mover parte del estado a un contenedor de dependencias o a actores aislados por dominio (por ejemplo, un `HealthKitManager` separado de un `TimerManager`) para facilitar pruebas unitarias y reducir el acopamiento."

---

## 4.2 Decisión técnica: Código compartido condicional entre iOS y watchOS (#if os)

**Qué se hizo:** Ubiqué la lógica de negocio común en la carpeta `Shared/` y usé directivas de compilación `#if os(iOS)` / `#if os(watchOS)` para separar lo que es específico de cada plataforma. Por ejemplo, `contextDate` solo existe en iOS, `builder: HKLiveWorkoutBuilder?` solo en watchOS, y el configurador de mirroring se llama diferente según el sistema operativo.

**Por qué:** Duplicar toda la lógica en dos targets habría sido insostenible. Con este enfoque, una sola base de código gestiona el estado del entrenamiento, las fases, el temporizador y el mirroring, mientras que solo las llamadas a APIs exclusivas de cada plataforma se aíslan con directivas.

**Evidencia en el código:**
- `Shared/WorkoutManager.swift:64-75` → `#if os(watchOS)` / `#else` para `builder` y `contextDate`
- `Shared/WorkoutManager.swift:108-114` → `#if os(iOS)` / `#if os(watchOS)` en `init()` para llamar a `configurarMirroring()` o `configurarMirroringWatch()`
- `Shared/WorkoutManager+Location.swift`, `Shared/WorkoutManager+iOS.swift`, `Shared/WorkoutManager+watchOS.swift` → extensiones separadas por plataforma

**Qué decir en la entrevista:** "Opté por compartir la lógica en `Shared/` con directivas `#if os` para no duplicar la máquina de estados ni el temporizador en cada target. Así, cuando corrijo un bug en el flujo de fases, se corrige para iPhone y Apple Watch al mismo tiempo."

**Límite honesto:** "A medida que añado funcionalidades específicas de una sola plataforma, el archivo `Shared/WorkoutManager.swift` se vuelve más difícil de leer por las directivas anidadas. En el futuro separaría más estrictamente en protocolos o clases base con implementaciones concretas por plataforma."

---

## 4.3 Decisión técnica: Mirroring bidireccional iPhone ↔ Apple Watch con HealthKit

**Qué se hizo:** Implementé comunicación en tiempo real entre dispositivos usando `HKWorkoutSession.sendToRemoteWorkoutSession`. El Watch envía paquetes `WorkoutElapsedTime` (tiempo restante, fase actual, fecha, tiempo transcurrido, FC, energía activa) codificados en JSON, y el iPhone los decodifica para actualizar su UI. El iPhone también envía la configuración del `StructTimer` al Watch al iniciarse la sesión. Incluí lógica de reintentos (hasta 3 intentos con espera incremental de 0.5s) y manejo del error `HKErrorDomain code 3` (mirroring no vinculado físicamente).

**Por qué:** El usuario debe poder entrenar con el Watch en la muñeca y ver el mismo tiempo restante y fase actual desde el iPhone, sin desfase. HealthKit mirroring es el canal nativo de Apple para sincronizar sesiones de entrenamiento entre dispositivos, pero no es trivial: requiere que ambas sesiones estén activas, manejar desconexiones y serializar los datos de forma compacta.

**Evidencia en el código:**
- `Shared/WorkoutManager.swift:413-421` → `struct WorkoutElapsedTime: Codable`
- `Shared/WorkoutManager.swift:244-280` → `func sendData(_ data: Data) async` con reintentos y manejo de error code 3
- `Shared/WorkoutManager.swift:320-398` → `workoutSession(_:didReceiveDataFromRemoteWorkoutSession:)` con decodificación de handshake, `WorkoutElapsedTime` y `StructTimer`
- `Shared/WorkoutManager.swift:433-452` → `sincronizarAhora()` para enviar datos desde el Watch

**Qué decir en la entrevista:** "Elegí HealthKit mirroring porque es el mecanismo oficial de Apple para espejar sesiones de entrenamiento entre iPhone y Apple Watch. Implementé un protocolo de handshake (`ready_for_timer`) y paquetes JSON con tiempo restante y fase, más reintentos ante errores de vinculación, para que la experiencia sea fluida incluso si la conexión Bluetooth tarda en estabilizarse."

**Límite honesto:** "El mirroring depende de que ambos dispositivos tengan una sesión HealthKit activa y emparejada. En simulador no se puede probar bien; se necesita hardware real. Además, el envío de datos es asíncrono y puede haber latencia, por lo que no es adecuado para sincronización de frames de alta frecuencia, solo para estado de sesión cada pocos segundos."

---

## 4.4 Decisión técnica: Máquina de estados de fases con PhaseManager

**Qué se hizo:** Creé `PhaseManager` como una clase que encapsula la lógica de transición entre fases del entrenamiento (`preparación → entrenamiento → descanso → cambioEjercicio`). Implementa dos algoritmos distintos: uno para modo `series` y otro para modo `circuito`. Cada fase devuelve un `PhaseState` con título, color, tiempo y overlay (GO, REST, WORK, NEXT). También expone `sincronizarDesdeWatch(nombreFase:)` para alinear el iPhone cuando el reloj reporta un cambio de fase.

**Por qué:** El entrenamiento no es un simple contador regresivo; es una secuencia de fases con reglas diferentes según el tipo de rutina. Separar esta lógica en una clase dedicada evita mezclar reglas de navegación de fases con la UI y permite probar el flujo de estados de forma independiente.

**Evidencia en el código:**
- `Shared/WorkoutEngine/PhaseManager.swift:29-40` → `siguienteEstado(faseActual:)` que delega en `siguienteFaseSeries` o `siguienteFaseCircuito`
- `Shared/WorkoutEngine/PhaseManager.swift:43-59` → lógica para series
- `Shared/WorkoutEngine/PhaseManager.swift:62-84` → lógica para circuito
- `Shared/WorkoutEngine/PhaseManager.swift:97-115` → `sincronizarDesdeWatch(nombreFase:)`

**Qué decir en la entrevista:** "Diseñé `PhaseManager` como una máquina de estados explícita para que el flujo de fases no esté esparcido por las vistas. Cada tipo de entrenamiento (series o circuito) tiene su propia tabla de transiciones, y si necesito añadir una nueva fase, solo modifico este archivo sin tocar la UI."

**Límite honesto:** "Actualmente `PhaseManager` conoce los tiempos directamente de `StructTimer`, lo que lo acopla a esa estructura. Si quisiera soportar fases dinámicas definidas por el usuario, tendría que refactorizar para que los tiempos vengan de una configuración externa y no estén hardcodeados en el switch."

---

## 4.5 Decisión técnica: Temporizador de precisión con TimerManager y ticker de 0.1s

**Qué se hizo:** Implementé `TimerManager` con un `Timer.publish(every: 0.1, on: .main, in: .common)` que actualiza `tiempoRestante` décima por décima. Soporta `iniciar(conSegundos:)`, `pausar()`, `reanudar()` y `detener()`, manteniendo internamente `fechaFinFase` y `tiempoRestanteAlPausar` para calcular el tiempo restante con precisión incluso tras pausas. Expone callbacks `onTick` y `onFinish` para notificar a `WorkoutManager` cuando termina una fase.

**Por qué:** Necesitaba un temporizador preciso y pausable que no se detuviera si la vista se desmontaba momentáneamente. Al calcular el tiempo restante como diferencia entre `fechaFinFase` y `now`, evito drift acumulado de sumar segundos manualmente. El ticker de 0.1s da suficiente fluidez para la barra de progreso y los sonidos de transición.

**Evidencia en el código:**
- `Shared/WorkoutEngine/TimerManager.swift:20-27` → `setupTicker()` con `Timer.publish(every: 0.1...)`
- `Shared/WorkoutEngine/TimerManager.swift:29-47` → `actualizarTimer()` calculando `fechaFinFase.timeIntervalSinceNow`
- `Shared/WorkoutEngine/TimerManager.swift:49-97` → `iniciar`, `pausar`, `reanudar`, `detener`

**Qué decir en la entrevista:** "En lugar de ir restando segundos en un bucle, calculo el instante de fin de fase y resto la hora actual. Así, si el usuario pausa y reanuda, el temporizador no pierde precisión. El ticker de 0.1s asegura que la UI se vea fluida sin saturar el hilo principal."

**Límite honesto:** "El ticker corre continuamente aunque el timer esté pausado (solo no actualiza `tiempoRestante`). Para ahorrar energía en watchOS, podría cancelar el `ticker` cuando no hay fase activa y recrearlo al iniciar, aunque eso añade complejidad de ciclo de vida."

---

## 4.6 Decisión técnica: Refresco visual con TimelineView(.periodic) cada 0.1s

**Qué se hizo:** En `WorkoutSessionView` envuelvo el temporizador en un `TimelineView(.periodic(from: .now, by: 0.1))` para forzar a SwiftUI a recalcular las propiedades computadas de latencia y tiempo restante 10 veces por segundo durante la sesión activa.

**Por qué:** SwiftUI no siempre re-dibuja inmediatamente cuando cambia un `@Published` si la vista depende de propiedades computadas derivadas del tiempo. `TimelineView` garantiza que el temporizador grande, la barra de progreso y los sonidos de transición se actualicen suavemente sin saltos visuales.

**Evidencia en el código:**
- `Timer/Views/WorkoutSessionView.swift:29-30` → `TimelineView(.periodic(from: .now, by: 0.1)) { timelineContext in ... }`

**Qué decir en la entrevista:** "Usé `TimelineView` periódica para que el temporizador se vea fluido y sincronizado con el motor interno. Sin él, SwiftUI podría perder actualizaciones intermedias y el usuario vería el contador saltar de golpe en lugar de bajar suavemente."

**Límite honesto:** "Un `TimelineView` periódico consume recursos incluso cuando la app está en segundo plano o la sesión pausada. Debería desactivarse o limitarse cuando no haya una fase activa para no drenar la batería del Apple Watch."

---

# 5. PREGUNTAS TÉCNICAS

## 1. ¿Cómo se sincroniza el estado de entrenamiento entre iPhone y Apple Watch?

**Respuesta recomendada:**
Ambos dispositivos comparten el estado a través de `WorkoutManager.shared` y HealthKit mirroring (`HKWorkoutSession`). El Watch envía paquetes `WorkoutElapsedTime` (tiempo restante, fase actual, FC, energía activa) codificados en JSON mediante `sendToRemoteWorkoutSession`. El iPhone los decodifica en `workoutSession(_:didReceiveDataFromRemoteWorkoutSession:)` y actualiza su UI. También existe un handshake inicial (`status: "ready_for_timer"`) para establecer el mirroring al iniciar la sesión.

**Evidencia:**
- `Shared/WorkoutManager.swift:413-421` → `struct WorkoutElapsedTime: Codable`
- `Shared/WorkoutManager.swift:244-280` → `func sendData(_ data: Data) async` con reintentos
- `Shared/WorkoutManager.swift:320-398` → recepción y decodificación de datos remotos
- `Shared/WorkoutManager.swift:433-452` → `sincronizarAhora()` desde el Watch

**Límite honesto:**
"El mirroring requiere hardware real (iPhone + Apple Watch emparejados) y una sesión HealthKit activa en ambos. No se puede probar adecuadamente solo en simulador, y si la conexión Bluetooth se pierde, los datos dejan de fluir hasta que se restablezca el vínculo."

---

## 2. ¿Por qué usaste un singleton `WorkoutManager.shared` en lugar de pasar el estado por inicializador?

**Respuesta recomendada:**
Porque el estado de la sesión debe ser accesible desde cualquier vista de iPhone o Apple Watch sin hacer *prop drilling* a través de toda la jerarquía de SwiftUI. Al declararlo como `@StateObject` en `TimerApp.swift` e inyectarlo con `.environmentObject(workoutManager)`, todas las vistas reaccionan automáticamente a los cambios publicados (`@Published`) del manager, y el ciclo de vida del manager está ligado al de la app.

**Evidencia:**
- `Shared/WorkoutManager.swift:91` → `static let shared = WorkoutManager()`
- `Timer/TimerApp.swift:14` → `@StateObject private var workoutManager = WorkoutManager.shared`
- `Timer Watch App/TimerApp.swift:17` → `@StateObject private var workoutManager = WorkoutManager.shared`

**Límite honesto:**
"El singleton acopla fuertemente las vistas al manager, lo que dificulta pruebas unitarias aisladas. Si el proyecto creciera, separaría el estado en contenedores por dominio (por ejemplo, `HealthKitManager` y `TimerManager` separados) para facilitar el testing y reducir el acopamiento."

---

## 3. ¿Cómo funciona la máquina de estados de fases (`PhaseManager`) y qué diferencia hay entre modo series y modo circuito?

**Respuesta recomendada:**
`PhaseManager` implementa una máquina de estados que define el orden de fases: preparación → entrenamiento → descanso → (cambio de ejercicio en circuito). Para modo *series*, alterna entrenamiento/descanso por el número de series configurado. Para modo *circuito*, itera estaciones dentro de cada vuelta, con un paso intermedio de cambio de estación, y repite el ciclo por el número de vueltas. Cada fase devuelve un `PhaseState` con título, color, tiempo y overlay (GO, REST, WORK, NEXT).

**Evidencia:**
- `Shared/WorkoutEngine/PhaseManager.swift:29-40` → `siguienteEstado(faseActual:)` delega en series o circuito
- `Shared/WorkoutEngine/PhaseManager.swift:43-59` → lógica de series
- `Shared/WorkoutEngine/PhaseManager.swift:62-84` → lógica de circuito

**Límite honesto:**
"Los tiempos de cada fase están hardcodeados según `StructTimer`. Si se quisiera permitir que el usuario defina fases personalizadas dinámicamente, habría que refactorizar para que los tiempos provengan de una configuración externa y no de un `switch` fijo."

---

## 4. ¿Cómo garantizas precisión en el temporizador cuando el usuario pausa y reanuda?

**Respuesta recomendada:**
`TimerManager` no resta segundos en un bucle acumulativo. Al iniciar una fase, calcula una `fechaFinFase` (`Date().addingTimeInterval(segundos)`). Un ticker de 0.1s compara esa fecha con `now` para obtener el tiempo restante. Al pausar, guarda `tiempoRestanteAlPausar` y detiene el cálculo; al reanudar, recalcula `fechaFinFase` a partir del tiempo restante guardado. Esto evita el *drift* acumulado de sumar segundos manualmente.

**Evidencia:**
- `Shared/WorkoutEngine/TimerManager.swift:20-27` → `setupTicker()` con `Timer.publish(every: 0.1...)`
- `Shared/WorkoutEngine/TimerManager.swift:29-47` → `actualizarTimer()` calculando `fechaFinFase.timeIntervalSinceNow`
- `Shared/WorkoutEngine/TimerManager.swift:66-88` → `pausar()` y `reanudar()`

**Límite honesto:**
"El ticker corre continuamente aunque el timer esté pausado (solo no actualiza el valor publicado). En watchOS esto puede afectar la batería; en el futuro cancelaría el `ticker` cuando no haya fase activa y lo recrearía al iniciar."

---

## 5. ¿Cómo comparten iOS y watchOS el mismo código sin duplicar la lógica?

**Respuesta recomendada:**
Coloqué la lógica de negocio común en la carpeta `Shared/` y uso directivas de compilación `#if os(iOS)` / `#if os(watchOS)` para aislar lo específico de cada plataforma. Por ejemplo, `HKLiveWorkoutBuilder` solo existe en watchOS, mientras que `contextDate` solo se usa en iOS. Las extensiones `WorkoutManager+iOS.swift` y `WorkoutManager+watchOS.swift` separan la configuración de mirroring por sistema operativo.

**Evidencia:**
- `Shared/WorkoutManager.swift:64-75` → `#if os(watchOS)` / `#else` para `builder` y `contextDate`
- `Shared/WorkoutManager.swift:108-114` → `#if os(iOS)` / `#if os(watchOS)` en `init()`

**Límite honesto:**
"A medida que crece el código específico de cada plataforma, `Shared/WorkoutManager.swift` se vuelve más difícil de leer por las directivas anidadas. Con el tiempo migraría a protocolos o clases base con implementaciones concretas por plataforma para mejorar la legibilidad."

---

## 6. ¿Qué permisos de sistema requiere la app y cómo afectan al funcionamiento?

**Respuesta recomendada:**
Requiere **HealthKit** para leer/escribir entrenamientos, frecuencia cardíaca, energía activa y rutas; y **CoreLocation** para registrar la ruta GPS del entrenamiento. En iOS el `Info.plist` declara `UIBackgroundModes = location` para seguir grabando en segundo plano; en watchOS declara `WKBackgroundModes = workout-processing` para procesar entrenamientos aunque la app no esté en primer plano. Ambos requieren claves de uso de ubicación (`NSLocationWhenInUseUsageDescription`) en sus respectivos `Info.plist`.

**Evidencia:**
- `Timer/Info.plist` → `UIBackgroundModes = location`
- `Timer-Watch-App-Info.plist` → `UIBackgroundModes = location`, `WKBackgroundModes = workout-processing`, `NSLocationWhenInUseUsageDescription`

**Límite honesto:**
"Si el usuario deniega permisos de HealthKit o ubicación, la app no puede registrar la sesión ni grabar ruta GPS. Debería manejar estos estados de denegación con mensajes claros en la UI y permitir continuar sin métricas si el usuario lo desea."

---

## 7. ¿Qué sucede si el usuario cierra la app o se sale de la vista mientras hay un entrenamiento activo?

**Respuesta recomendada:**
En `WorkoutSessionView.onDisappear`, si no se está mostrando el resumen (`!wkm.mostrarResumen`), se llama a `endWorkout()` para detener la sesión de HealthKit de forma ordenada. Además, `WorkoutManager.resetEstadoLocal()` limpia el temporizador, la sesión, las métricas y las banderas de mirroring para dejar el estado listo para una nueva sesión. En watchOS, el `AppDelegate` maneja el ciclo de vida de la extensión para no perder la sesión al cambiar de cara del reloj.

**Evidencia:**
- `Timer/Views/WorkoutSessionView.swift:121-129` → `onDisappear` con `endWorkout()`
- `Shared/WorkoutManager.swift:217-241` → `resetEstadoLocal()`
- `Timer Watch App/AppDelegate.swift` → manejo de delegado de watchOS

**Límite honesto:**
"Si la app se termina por el sistema por falta de memoria mientras hay una sesión HealthKit activa, la sesión puede quedar colgada en el reloj hasta que el usuario la detenga manualmente desde la app Entrenamiento de Apple. No hay persistencia local propia para recuperar la sesión al reiniciar la app; todo depende de HealthKit."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol

Fui el único desarrollador del proyecto Timer, responsable de todo el ciclo de vida del producto: desde la concepción de la idea y definición del alcance, hasta la arquitectura, implementación, pruebas en dispositivo real y documentación. Concretamente:

- Diseñé la arquitectura multiplataforma con dos targets (`Timer` para iOS y `Timer Watch App` para watchOS) compartiendo lógica de negocio en el módulo `Shared/`.
- Implementé el singleton `WorkoutManager.shared` como fuente única de estado de la sesión de entrenamiento, inyectado a toda la jerarquía de vistas mediante `.environmentObject`.
- Construí el motor de temporizador (`TimerManager`) con ticker de 0.1s, soporte de pausa/reanudar/detener y callbacks de tick y fin de fase.
- Creé la máquina de estados de fases (`PhaseManager`) con lógica distinta para modo *series* y modo *circuito*, incluyendo sincronización de fases desde el Apple Watch.
- Integré HealthKit para registro de entrenamientos, frecuencia cardíaca, energía activa y rutas GPS, implementando el mirroring bidireccional iPhone ↔ Apple Watch mediante `HKWorkoutSession.sendToRemoteWorkoutSession` y paquetes `WorkoutElapsedTime` codificados en JSON.
- Diseñé todas las vistas en SwiftUI tanto para iPhone como para Apple Watch, con modo oscuro forzado, fondo negro, tipografía grande y monospaced, y controles integrados de pausa y parada.
- Gestioné permisos de ubicación (`NSLocationWhenInUseUsageDescription`) y background modes (`UIBackgroundModes = location` en iOS, `WKBackgroundModes = workout-processing` en watchOS).
- Configuré los entitlements de ambos targets y escribí logs estructurados con `os.log` para rastrear eventos críticos del manager.

## Aprendizajes clave

1. **Sincronizar dos dispositivos no es trivial.** El mirroring de HealthKit requiere manejar estados de sesión, reintentos, handshakes (`ready_for_timer`) y errores de vinculación (ej. código 3 de `HKErrorDomain`). Aprendí que no basta con enviar datos; hay que garantizar que ambos dispositivos estén en el mismo estado antes de sincronizar y manejar desconexiones con lógica de reintentos.

2. **El singleton es práctico pero acopla.** `WorkoutManager.shared` simplificó el acceso al estado desde cualquier vista, pero dificulta pruebas unitarias aisladas y acopla fuertemente las vistas al manager. En el futuro separaría responsabilidades en servicios más pequeños (por ejemplo, `HealthKitManager` y `TimerManager` separados).

3. **SwiftUI necesita ayuda para animaciones basadas en tiempo.** El uso de `TimelineView(.periodic)` fue esencial para que el temporizador se viera fluido y sincronizado; sin él, la UI podía perder actualizaciones intermedias y mostrar saltos visuales.

4. **Probar en simulador no es suficiente para watchOS.** Funcionalidades como HealthKit mirroring, background modes y ubicación solo se validan correctamente en dispositivo físico (iPhone + Apple Watch emparejados).

5. **Las directivas `#if os` escalan mal si no se controlan.** Compartir código entre iOS y watchOS ahorró duplicación, pero el archivo `Shared/WorkoutManager.swift` se volvió denso por las directivas anidadas. Refactorizaría hacia protocolos o clases base con implementaciones concretas por plataforma si el proyecto crece.

6. **La UX durante el esfuerzo físico es diferente a la de una app convencional.** Fondo negro, texto grande, alto contraste y controles grandes no son decisiones puramente estéticas; son de accesibilidad y seguridad para quien entrena y necesita leer la información con un vistazo.

7. **El registro en HealthKit da propósito a los datos.** Que cada sesión quede documentada en la app Salud de Apple transforma un simple cronómetro en una herramienta de salud real con historial de actividad.

8. **Documentar mientras se construye ahorra tiempo después.** Escribir esta documentación mientras el código está fresco facilitó entender las decisiones tomadas (por qué `#if os`, por qué singleton, por qué `TimelineView`) y las deja claras para cualquier nuevo integrante o para mí mismo en el futuro.