# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

---

## 📖 1. Qué es CerezoQuotes

**CerezoQuotes** es una aplicación móvil nativa para iPhone y iPad desarrollada en **Swift + SwiftUI** por **Argie Rincón** (fecha de inicio: 1 de septiembre de 2026). Su propósito es permitir al usuario guardar, organizar y recibir **frases diarias (citas)** con notificaciones programadas.

El proyecto está estructurado como un proyecto de Xcode (`.xcodeproj`) con dos targets principales:

- `CerezoQuotes` → app principal para iOS (iPhone y iPad)
- `CerezoQuotesWidget` → extensión de widgets (pantalla principal y pantalla de bloqueo)

Ambos targets comparten datos a través de un **App Group** (`group.Argie.CerezoQuotes`), lo que permite que la app escriba la frase del día y el schedule de notificaciones, y que los widgets los lean para mostrar la misma información sin servidor ni sincronización en la nube.

La app combina una base de datos local (**SwiftData**) con un sistema de notificaciones locales (**UserNotifications**) y las dos extensiones de **widgets** que comparten datos mediante ese **App Group**.

---

## 🎯 ¿Qué hace y para qué sirve?

### Funcionalidad principal

| Acción | Descripción |
|--------|-------------|
| **Guardar frases** | El usuario añade citas con texto y autor opcional a través de un formulario sencillo. |
| **Listar y buscar** | Visualiza todas las frases en una lista numerada, ordenadas por fecha de creación, con búsqueda por texto o autor. |
| **Ver detalle** | Abre una tarjeta de detalle con diseño degradado, comilla decorativa y fecha de creación. |
| **Notificaciones diarias** | Programa hasta 60 notificaciones locales (una por día) + 1 recordatorio final, sin repetir frases dentro de un ciclo. |
| **Prueba inmediata** | Envía una notificación de prueba en 1 segundo para validar permisos y contenido. |
| **Importar/Exportar** | Respalda las frases en archivos `.txt` con formato estandarizado y permite importarlas de vuelta. |
| **Widgets** | Muestra la "frase del día" en la pantalla de inicio (con botón de refresco) y en la pantalla de bloqueo. |
| **Sincronización** | Alinea la frase del día entre la app, el widget de inicio y el widget de lock screen sin reprogramar notificaciones. |

### ¿Para qué sirve?

Sirve como **app personal de inspiración diaria**: el usuario acumula sus frases favoritas y recibe una cada día en su dispositivo, manteniéndolas accesibles tanto desde la aplicación como desde los widgets del sistema.

---

## ⚠️ ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### El problema

Aunque existen decenas de aplicaciones de "frases del día" y citas célebres en el App Store, la mayoría sufren de los mismos puntos fricción:

1. **Contenido ajeno y genérico**: muestran citas de terceros que el usuario no eligió, con poco valor personal.
2. **Suscripciones de pago**: muchas requieren suscripción para desbloquear funciones básicas como guardar favoritos o recibir notificaciones.
3. **Falta de control del horario**: el usuario no puede elegir la hora exacta en que recibe su frase diaria.
4. **Sin sincronización con widgets**: pocas apps integran la frase del día en la pantalla de inicio y de bloqueo de forma coherente.
5. **Dependencia de internet**: muchas requieren conexión para servir el contenido diario.

### ¿Es un problema real en el mercado?

**Sí.** Existe un nicho real de usuarios que buscan:

- Una herramienta **privada y local** para coleccionar sus propias citas inspiradoras.
- Un recordatorio diario **programable** (hora y período personalizables) sin depender de un servidor remoto.
- Una experiencia **sin suscripciones ni rastreo**, con los datos permaneciendo en el dispositivo.
- Integración nativa con el ecosistema de Apple (widgets, notificaciones, App Group).

CerezoQuotes aborda este problema ofreciendo una solución **auto-contenida, nativa de iOS, sin dependencias de terceros y sin costo recurrente**, centrada en el contenido que el usuario mismo elige guardar.

---

## 🏗️ Estructura, arquitectura y entorno de ejecución

### Estructura del proyecto

```
CerezoQuotes/                         # Carpeta raíz del proyecto (Xcode)
├── constitution.md                   # Constitución técnica del proyecto
├── BackupMenuView.swift              # Menú de importar/exportar (fuera del grupo sincronizado)
├── CerezoQuotes.xcodeproj/           # Proyecto Xcode
├── CerezoQuotes/                     # Target principal de la app
│   ├── CerezoQuotesApp.swift         # Punto de entrada (@main) + delegado de notificaciones
│   ├── Quote.swift                   # Modelo @Model de datos (SwiftData)
│   ├── ContentView.swift             # Vista principal: frase del día + navegación
│   ├── QuoteListView.swift           # Lista numerada, búsqueda, importar/exportar
│   ├── AddQuoteView.swift            # Formulario para crear frases
│   ├── QuoteDetailView.swift         # Vista de detalle de una frase
│   ├── SettingsView.swift            # Ajustes de notificaciones (toggle, hora, período, prueba)
│   ├── BackupManager.swift           # Lógica de importación/exportación de .txt
│   ├── FileDocument.swift            # Adaptador FileDocument para exportar
│   ├── FormattedQuoteText.swift      # Parser recursivo Markdown/WhatsApp (*negrita*, _cursiva_)
│   ├── NotificationScheduler.swift   # Programación de notificaciones diarias + frase del día
│   ├── WidgetDataStore.swift         # Puente de datos al widget vía App Group
│   ├── ColorTheme.swift              # Colores de la app (quoteBurgundy)
│   ├── Assets.xcassets/              # Recursos gráficos
│   ├── CerezoQuotes.entitlements     # Entitlements de la app
│   └── Info.plist                    # Configuración del Info.plist (UIBackgroundModes)
└── CerezoQuotesWidget/               # Target de la extensión de widgets
    ├── CerezoQuotesWidgetBundle.swift # @main WidgetBundle
    ├── CerezoQuotesWidget.swift       # Widget de Home Screen (Medium + Large) con refresco
    ├── LockScreenWidget.swift         # Widget de pantalla de bloqueo (accessoryRectangular)
    ├── RefreshWidgetIntent.swift      # AppIntent para refrescar el timeline
    ├── WidgetDataSource.swift         # Lectura de frase del día desde App Group
    ├── WidgetQuoteParser.swift        # Parser de formato para widgets
    ├── Assets.xcassets/               # Recursos del widget
    ├── Info.plist                     # Configuración del widget
    └── CerezoQuotesWidgetExtension.entitlements  # App Group entitlement
```

### Arquitectura

- **Patrón**: SwiftUI + SwiftData, con lógica de negocio en structs estáticos (servicios) y estado compartido en clases `@Observable`.
- **Capa de datos**: SwiftData con el modelo `Quote` (`@Model` final class): `id: UUID`, `text: String`, `createdAt: Date`, `author: String?`.
- **Capa de UI**: Vistas SwiftUI organizadas por responsabilidad (lista, detalle, formulario, ajustes, backup).
- **Capa de notificaciones**: `NotificationScheduler` gestiona el ciclo de vida de las notificaciones locales (programar, cancelar, probar, frase del día).
- **Capa de widgets**: Target separado (`CerezoQuotesWidget`) que lee datos compartidos vía `UserDefaults` con App Group (`group.Argie.CerezoQuotes`).
- **Comunicación app ↔ widget**: App Group + `WidgetDataStore` / `WidgetDataSource` para espejar el schedule y las frases.

### Flujo de datos

```
UserNotifications (sistema)
    └─→ NotificationDelegate (willPresent / didReceive) → abre ContentView

SwiftData (Quote @Model)
    └─→ @Query en ContentView, QuoteListView, SettingsView, BackupMenuView
    └─→ modelContext en AddQuoteView (insertar) y ContentView/QuoteListView (eliminar)

UserDefaults.standard (ajustes de notificación)
    └─→ NotificationScheduler (baseDate, plannedQuoteIDs, enabled, period, hour, minute)

App Group (group.Argie.CerezoQuotes)
    └─→ WidgetDataStore (escribe schedule + quotes)
    └─→ WidgetDataSource (widget lee frase del día)
    └─→ WidgetKit (timeline de Home Screen y Lock Screen)
```

### Entorno de ejecución

| Componente | Tecnología | Versión / Detalle |
|------------|-----------|-------------------|
| Lenguaje | Swift | 5.0+ |
| Framework UI | SwiftUI | iOS 26.5 |
| Persistencia | SwiftData (`@Model`) | iOS |
| Notificaciones | UserNotifications (UNUserNotificationCenter) | iOS |
| Widgets | WidgetKit + AppIntents | iOS 17+ (botón de refresco) |
| IDE / Herramientas | Xcode | 26.5 |
| Plataforma objetivo | iOS | Deployment target 26.5 |
| Dispositivos | iPhone + iPad | `TARGETED_DEVICE_FAMILY: 1,2` |
| Actor isolation | `MainActor` por defecto | `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor` |
| Concurrencia approachable | Habilitada | `SWIFT_APPROACHABLE_CONCURRENCY = YES` |
| Firma | Automática | Equipo `QD3WDYZ7Z4` |
| Dependencias externas | Ninguna | Solo frameworks nativos de Apple |

### Convenciones de código

- Indentación: 2 espacios.
- Código en inglés, UI en español.
- Servicios estáticos (`NotificationScheduler`, `BackupManager`).
- `@Observable @MainActor` para estado compartido.
- `@AppStorage` para configuración simple.
- `@Query` para acceso a datos en vistas.
- `modelContext` para inserción/eliminación.
- Archivos nuevos en `CerezoQuotes/CerezoQuotes/` se auto-incluyen (grupo sincronizado).


# 2. ONBOARDING PARA NUEVOS INTEGRANTES

---

## 👋 Bienvenida al proyecto

Esta sección resume lo que un nuevo integrante debe saber para empezar a contribuir en **CerezoQuotes** de forma rápida y segura.

---

## 🚀 Primeros pasos

### 1. Abrir el proyecto

- Abre `CerezoQuotes.xcodeproj` en **Xcode 26.5** o superior.
- El deployment target es **iOS 26.5**, por lo que necesitas Xcode compatible con ese SDK.
- Selecciona el esquema `CerezoQuotes` (app principal) o `CerezoQuotesWidget` (extensión de widgets) según vayas a trabajar.
- Firma automática con el equipo `QD3WDYZ7Z4`; si no cuentas con acceso, avisa al dueño del proyecto para configurar tu propia cuenta de desarrollador.

### 2. Ejecutar la app

- Compila y ejecuta en un simulador o dispositivo físico (iPhone o iPad).
- La app arranca directamente en `ContentView` (pantalla principal con la frase del día).
- Usa el botón `+` para agregar frases y prueba el flujo completo: lista → detalle → ajustes → notificaciones.

---

## 🏗️ Conceptos clave que debes conocer

### Arquitectura general

| Capa | Qué hace | Archivos principales |
|------|----------|---------------------|
| **App** | Punto de entrada, delegado de notificaciones | `CerezoQuotesApp.swift` |
| **Datos** | Modelo `Quote` con SwiftData (`@Model`) | `Quote.swift` |
| **UI principal** | Lista, detalle, formulario, ajustes | `ContentView.swift`, `QuoteListView.swift`, `AddQuoteView.swift`, `QuoteDetailView.swift`, `SettingsView.swift` |
| **Backup** | Importar/exportar frases en `.txt` | `BackupManager.swift`, `BackupMenuView.swift`, `FileDocument.swift` |
| **Formato** | Parser Markdown/WhatsApp recursivo (`*negrita*`, `_cursiva_`) | `FormattedQuoteText.swift` |
| **Notificaciones** | Programación diaria, frase del día, prueba inmediata | `NotificationScheduler.swift` |
| **Widgets** | Home Screen + Lock Screen vía App Group | `CerezoQuotesWidget/` (todo el target) |
| **Puente app ↔ widget** | App Group `group.Argie.CerezoQuotes` | `WidgetDataStore.swift`, `WidgetDataSource.swift` |

### Flujo de datos más importante

```
SwiftData (Quote @Model)
    └─→ @Query en vistas (ContentView, QuoteListView, etc.)
    └─→ modelContext para insertar/eliminar

UserDefaults.standard (ajustes de notificación)
    └─→ NotificationScheduler (baseDate, plannedQuoteIDs, enabled, period, hour, minute)

App Group (group.Argie.CerezoQuotes)
    └─→ WidgetDataStore escribe schedule + quotes
    └─→ WidgetDataSource lee frase del día para widgets
    └─→ WidgetKit renderiza timeline (Home Screen + Lock Screen)
```

---

## 📐 Reglas y convenciones de código

- **Indentación**: 2 espacios.
- **Código en inglés**, **UI en español** (botones, alertas, notificaciones).
- Servicios como `struct` estáticos: `NotificationScheduler`, `BackupManager`.
- Estado compartido: `@Observable @MainActor`.
- Configuración simple: `@AppStorage`.
- Acceso a datos en vistas: `@Query`.
- Inserción/eliminación: `modelContext`.
- No hay dependencias de terceros; solo frameworks nativos de Apple.
- Archivos nuevos dentro de `CerezoQuotes/CerezoQuotes/` se auto-incluyen (grupo sincronizado de Xcode). El archivo `BackupMenuView.swift` está en la raíz y requiere referencia manual en el `.pbxproj`.

---

## ⚠️ Puntos de atención (gotchas)

1. **Notificaciones locales pendientes**: el límite de iOS es 64. El programa usa hasta 60 diarias + 1 recordatorio (`quote-reminder`). No excedas este límite al agregar nuevas notificaciones.
2. **App Group**: los widgets leen de `group.Argie.CerezoQuotes`. Si cambias las claves de `WidgetDataStore`, deben coincidir con `WidgetDataSource`.
3. **Frase del día**: se calcula desde `baseDate` + `plannedQuoteIDs` almacenados en `UserDefaults`. No depende de notificaciones pendientes entregadas.
4. **Sin deep-link activo**: al tocar una notificación, la app solo abre `ContentView`. No hay navegación automática al detalle de la cita.
5. **SwiftData en frío**: `@Query` carga asíncronamente; al iniciar la app, `quotes` puede estar vacío en el primer render.
6. **Actor isolation**: `MainActor` por defecto. Los delegates de `UNUserNotificationCenter` son `nonisolated async`; usa `await MainActor.run { }` si necesitas tocar UI desde ellos.
7. **Deprecaciones**: `Text "+"` está deprecado en iOS 26.0 (warnings en `FormattedQuoteText.swift`). Considera migrar a `AttributedString` en el futuro.

---

## 🧭 Cómo agregar funcionalidad común

### Agregar una nueva vista modal desde el toolbar

1. Crea `@State private var isShowingX = false`.
2. Agrega un `Button` que ponga `isShowingX = true` en el `ToolbarItemGroup`.
3. Agrega `.sheet(isPresented: $isShowingX) { NuevaVista() }` en el `NavigationStack`.

### Agregar una nueva funcionalidad de notificación

1. Define el contenido en `NotificationScheduler`.
2. Agrega persistencia en `NotificationSettingsKeys` si es necesario.
3. Agrega UI en `SettingsView`.
4. Reprograma en `reschedule()` / `ContentView.rescheduleNotifications()`.

### Agregar un nuevo atributo al modelo `Quote`

1. Agrega la propiedad en `Quote.swift` (`@Model final class`).
2. Actualiza el `init()` con valor por defecto.
3. Actualiza `AddQuoteView` si el usuario debe editarlo.
4. Actualiza `BackupManager` si se importa/exporta.
5. SwiftData maneja la migración automática al agregar columnas.

### Agregar un nuevo widget

1. Crea la vista del widget dentro de `CerezoQuotesWidget/`.
2. Regístralo en `CerezoQuotesWidgetBundle.swift`.
3. Asegúrate de que lea desde `WidgetDataSource` (App Group).
4. Si necesita botón de acción, crea un `AppIntent` similar a `RefreshWidgetIntent`.

---

## 🧪 Testing y calidad

- **No hay tests unitarios ni de UI** actualmente (área pendiente/deuda técnica).
- Los previews (`#Preview`) están definidos en la mayoría de las vistas; úsalos para verificar visualmente sin ejecutar la app completa.
- Xcode muestra warnings de deprecación por `Text "+"` en `FormattedQuoteText.swift` (líneas 125, 127, 129).

---

## 📞 ¿A quién preguntar?

- El proyecto fue creado por **Argie Rincón**. Para dudas de arquitectura, permisos de firma o acceso al equipo de desarrollo, contacta directamente.


# 3. DEFENSA TÉCNICA

---

## 🎤 Pitch de elevador (resumen para la entrevista)

> **"CerezoQuotes es una app nativa de iOS construida 100 % con frameworks de Apple (SwiftUI, SwiftData, UserNotifications, WidgetKit) que permite a los usuarios guardar sus propias frases inspiradoras y recibirlas como notificaciones diarias programables, con widgets en pantalla de inicio y de bloqueo. Todo funciona localmente, sin servidor, sin dependencias de terceros y sin suscripción."**

---

## 📌 Qué es, qué hace y para qué sirve (resumen defensible)

| Pregunta | Respuesta técnica |
|----------|-------------------|
| **¿Qué es?** | Una aplicación móvil nativa para iPhone y iPad, desarrollada en Swift 5.0+ y SwiftUI, con despliegue objetivo iOS 26.5. |
| **¿Qué hace?** | Permite crear, listar, buscar, editar (detalle) y eliminar frases (citas) con autor opcional. Programa hasta 60 notificaciones diarias locales sin repetir frases dentro de un ciclo, más un recordatorio final. Incluye importación/exportación de `.txt`, widgets de Home Screen (con botón de refresco vía AppIntents) y Lock Screen, y sincronización de la "frase del día" entre app y widgets mediante App Group. |
| **¿Para qué sirve?** | Como herramienta personal de inspiración diaria: el usuario acumula sus propias frases y recibe una cada día en el horario que elija, accesible desde la app o desde los widgets del sistema, con los datos permaneciendo localmente en el dispositivo. |

---

## 🏆 Decisiones técnicas que defendría en una entrevista

### 1. Stack 100 % nativo de Apple (cero dependencias de terceros)
- **Por qué**: SwiftUI + SwiftData + UserNotifications + WidgetKit + AppIntents. No hay librerías externas (no Alamofire, no Realm, no Firebase).
- **Ventaja**: menor superficie de ataque, actualizaciones alineadas con el ciclo de iOS, menor tiempo de compilación, y cumplimiento estricto de privacidad de Apple (los datos no salen del dispositivo).
- **Trade-off**: menor ecosistema de librerías de terceros y mayor verbosidad en algunas tareas (p. ej. parsing de Markdown casero en lugar de usar una librería externa).

### 2. Persistencia local con SwiftData (`@Model`)
- **Por qué**: SwiftData es la capa de persistencia moderna de Apple, integrada nativamente con SwiftUI mediante `@Query` y `modelContext`.
- **Ventaja**: consultas declarativas en vistas, migración automática de esquema al agregar columnas, y bajo código boilerplate comparado con Core Data.
- **Trade-off**: disponible solo en iOS 17+; `@Query` carga de forma asíncrona, por lo que en arranque en frío la lista puede estar vacía el primer render (documentado como limitación conocida).

### 3. Notificaciones locales con ciclo de vida controlado (`NotificationScheduler`)
- **Por qué**: `UNUserNotificationCenter` permite programar notificaciones sin servidor, respetando la privacidad del usuario.
- **Ventaja**: algoritmo de reparto de frases que garantiza no repetir dentro de un ciclo, nunca dos días seguidos iguales, y orden distinto por ciclo (`plannedQuoteIDs`). Respeta el límite de iOS de 64 notificaciones pendientes (usa ≤ 61).
- **Trade-off**: el contenido de la notificación es estático al programarse; no se puede modificar después. No hay deep-link activo al detalle desde la notificación (decisión de diseño para evitar arranques en frío inesperados).

### 4. Widgets con comunicación vía App Group
- **Por qué**: WidgetKit lee de `UserDefaults(suiteName: "group.Argie.CerezoQuotes")`, compartido entre la app y la extensión del widget.
- **Ventaja**: los widgets muestran la misma "frase del día" que la app, sin red ni backend. Incluye botón de refresco (`RefreshWidgetIntent`, `AppIntent`) que fuerza `reloadTimelines`.
- **Trade-off**: la app debe escribir explícitamente al App Group al reabastecer (`syncWidgetData`); existe un acoplamiento de claves entre `WidgetDataStore` y `WidgetDataSource` que debe mantenerse sincronizado.

### 5. Parser de formato Markdown/WhatsApp casero y recursivo (`FormattedQuoteText`)
- **Por qué**: soporte para `*negrita*`, `_cursiva_`, anidado (`_con *negrita*_`) y escapado (`\*`, `\_`).
- **Ventaja**: control total sobre el renderizado, sin dependencias externas, y versión `quotePlainText` para notificaciones (sin marcadores).
- **Trade-off**: código más complejo de mantener y warnings de deprecación por `Text "+"` en iOS 26.0 (candidato a migrar a `AttributedString`).

---

## 🛠️ Problemas técnicos resueltos (buenos temas de entrevista)

1. **Límite de 64 notificaciones pendientes de iOS**: el programador usa 60 diarias + 1 recordatorio = 61, dejando margen. Incluye lógica de cancelación y reprogramación al cambiar ajustes.
2. **Sincronización app ↔ widget sin red**: uso de App Group + `WidgetDataStore` para espejar `baseDate`, `plannedQuoteIDs` y lista de frases, para que widget y app muestren la misma cita del día.
3. **No repetir frases dentro de un ciclo**: algoritmo de "pool barajado" que rebaraja al agotarse y verifica que el primer elemento del nuevo ciclo no repita el último del anterior.
4. **Actor isolation estricto (`MainActor`)**: todo el código de UI y SwiftData aislado al hilo principal; delegates de `UNUserNotificationCenter` implementados como `nonisolated async` con `await MainActor.run` para cruces seguros.
5. **Backup/export de datos**: `BackupManager` parsea `.txt` con viñetas, separador ` — ` y limpieza de caracteres de reemplazo (`\u{FFFC}`); `FileDocument` adapta el formato para `fileExporter`.

---

## 🧠 Competencias que demuestra este proyecto (por qué contratar a quien lo construyó)

- **Desarrollo nativo de iOS**: dominio de Swift, SwiftUI, SwiftData, UserNotifications, WidgetKit y AppIntents.
- **Arquitectura de capas**: separación clara entre datos, UI y servicios de negocio (structs estáticos + `@Observable`).
- **Concurrencia moderna de Swift**: `MainActor`, `async/await`, `nonisolated`, `Task`.
- **Persistencia local**: modelado con `@Model`, `@Query`, `modelContext`, migraciones automáticas de SwiftData.
- **Extensiones de sistema**: widgets de Home Screen y Lock Screen, App Groups, AppIntents.
- **Calidad y mantenibilidad**: convenciones de código documentadas, previews en vistas, manejo de estados vacíos (`ContentUnavailableView`), alertas de error, y deuda técnica identificada explícitamente.

---

## ⚠️ Áreas de mejora (autocrítica, valorada en entrevistas)

- **No hay tests** (ni unitarios ni de UI): oportunidad de agregar `XCTest` y pruebas de snapshot.
- **Localización incompleta**: strings de UI hardcodeados en español; no hay `.stringsdict` ni `NSLocalizedString`.
- **Deprecaciones**: `Text "+"` obsoleto en iOS 26.0; migración a `AttributedString` pendiente.
- **Duplicación menor**: `SettingsView` y `BackupMenuView` comparten lógica de importar/exportar; `ContentView` tiene encabezado duplicado.

---


# 4. DECISIONES TÉCNICAS

---

## 🎯 Cómo hablar de este proyecto en una entrevista técnica

A continuación, las decisiones técnicas clave que se tomaron al construir **CerezoQuotes**, con el porqué, evidencia en el código y qué decir en la entrevista.

---

### 1. Decisión técnica: Persistencia local con SwiftData (`@Model`)

**Qué se hizo:** Se modeló la entidad `Quote` como una clase `@Model final class` con propiedades `id: UUID`, `text: String`, `createdAt: Date`, `author: String?`. Las vistas leen los datos con `@Query` y escriben con `modelContext.insert` / `modelContext.delete`.

**Por qué:** SwiftData es la capa de persistencia moderna de Apple, integrada nativamente con SwiftUI. Elimina el boilerplate de Core Data, ofrece migración automática de esquema al agregar columnas, y mantiene los datos localmente en el dispositivo sin servidor ni dependencias de terceros.

**Evidencia en el código:**
- `CerezoQuotes/Quote.swift:11-23` define el modelo `@Model`.
- `CerezoQuotes/ContentView.swift:13` usa `@Query(sort: \Quote.createdAt)`.
- `CerezoQuotes/AddQuoteView.swift:51-55` usa `modelContext.insert(newQuote)`.
- `CerezoQuotes/CerezoQuotesApp.swift:41` configura `.modelContainer(for: Quote.self)`.

**Qué decir en la entrevista:**
"Elegí SwiftData para la persistencia local porque está integrado nativamente con SwiftUI. Con `@Query` las vistas se suscriben a cambios automáticamente y con `modelContext` escribo sin boilerplate. Además, si en el futuro agrego un campo al modelo, SwiftData maneja la migración automática."

**Límite honesto (muestra madurez):**
"SwiftData requiere iOS 17+, lo cual limita el despliegue a versiones recientes. Además, `@Query` carga de forma asíncrona, por lo que en arranque en frío la lista puede aparecer vacía el primer render hasta que los datos se cargan."

---

### 2. Decisión técnica: Programación de notificaciones diarias con algoritmo de no repetición (`NotificationScheduler`)

**Qué se hizo:** `NotificationScheduler.scheduleDailyQuotes(quotes:)` genera hasta 60 notificaciones locales (una por día) más un recordatorio en el día N+1, usando `UNCalendarNotificationTrigger` no repetitivo. El algoritmo `plannedQuoteIDs(count:phraseCount:)` crea un pool barajado de índices que garantiza no repetir frases dentro de un ciclo, nunca dos días seguidos iguales, y orden distinto por ciclo. Los IDs planificados y la fecha base se guardan en `UserDefaults.standard`.

**Por qué:** El límite de iOS es 64 notificaciones locales pendientes. Al usar 60 diarias + 1 recordatorio me quedo dentro del límite con margen. El algoritmo de pool barajado evita que el usuario reciba la misma frase dos días seguidos, mejorando la experiencia sin necesidad de un servidor que seleccione la cita del día.

**Evidencia en el código:**
- `CerezoQuotes/NotificationScheduler.swift:76-139` implementa `scheduleDailyQuotes(quotes:)`.
- `CerezoQuotes/NotificationScheduler.swift:267-308` implementa `plannedQuoteIDs(count:phraseCount:)`.
- `CerezoQuotes/NotificationScheduler.swift:179-186` guarda `baseDate` y `plannedQuoteIDsJSON` en `UserDefaults`.
- `CerezoQuotes/NotificationScheduler.swift:208-237` calcula `todayQuote` desde el schedule almacenado.

**Qué decir en la entrevista:**
"Implementé un programador de notificaciones locales que genera hasta 60 citas diarias sin repetir dentro de un ciclo. El algoritmo baraja los índices de las frases y rebaraja al agotar el ciclo, verificando que el primer elemento del nuevo ciclo no repita el último del anterior. Todo queda dentro del límite de 64 notificaciones pendientes de iOS."

**Límite honesto (muestra madurez):**
"El contenido de la notificación es estático al programarse; no se puede cambiar después del scheduling. Además, si el usuario borra una frase que ya fue programada, el ID planificado quedaría huérfano hasta el próximo reabastecimiento."

---

### 3. Decisión técnica: Comunicación app ↔ widget vía App Group (`WidgetDataStore` / `WidgetDataSource`)

**Qué se hizo:** La app escribe el schedule (`enabled`, `baseDate`, `plannedQuoteIDs`) y la lista de frases en `UserDefaults(suiteName: "group.Argie.CerezoQuotes")` mediante `WidgetDataStore.writeSchedule` y `WidgetDataStore.saveQuotes`. El widget lee desde el mismo App Group mediante `WidgetDataSource.todayQuote()` para mostrar la misma "frase del día" que la app.

**Por qué:** Los widgets de WidgetKit no tienen acceso directo al modelo SwiftData de la app. El App Group es el mecanismo nativo de Apple para compartir datos entre una app y sus extensiones. Esto permite que el widget muestre la frase del día sin servidor, sin red y sin depender de notificaciones pendientes entregadas.

**Evidencia en el código:**
- `CerezoQuotes/WidgetDataStore.swift:58-71` escribe schedule y quotes al App Group.
- `CerezoQuotesWidget/WidgetDataSource.swift:44-74` lee la frase del día desde el App Group.
- `CerezoQuotes/NotificationScheduler.swift:243-261` sincroniza datos al widget sin reprogramar notificaciones (`syncWidgetData`).
- `CerezoQuotesWidgetExtension.entitlements:5-8` declara el App Group `group.Argie.CerezoQuotes`.

**Qué decir en la entrevista:**
"Usé un App Group para que la app y el widget compartan la frase del día. La app escribe en `UserDefaults` del grupo y el widget lee desde ahí, así ambos muestran la misma cita sin necesidad de backend ni sincronización en la nube."

**Límite honesto (muestra madurez):**
"Existe un acoplamiento de claves entre `WidgetDataStore` (app) y `WidgetDataSource` (widget). Si cambio una clave en un lado, debo actualizarla en el otro o el widget dejará de mostrar datos. También, la app solo escribe al grupo al reabastecer; si el usuario agrega frases sin reabastecer, el widget puede mostrar información desactualizada hasta el siguiente ciclo."

---

### 4. Decisión técnica: Parser recursivo de formato Markdown/WhatsApp (`FormattedQuoteText`)

**Qué se hizo:** `FormattedQuoteText.swift` implementa un parser recursivo que interpreta `*texto*` → negrita, `_texto_` → cursiva, anidado (`_con *negrita*_`), escapado (`\*`, `\_`), y rechaza marcadores con espacios en los bordes. Devuelve un `Text` de SwiftUI listo para renderizar, y una versión `quotePlainText` sin marcadores para notificaciones.

**Por qué:** Quería permitir formato en las citas sin usar librerías externas. Un parser casero da control total sobre el renderizado, mantiene el paquete ligero (cero dependencias de terceros) y permite separar la versión con formato (UI) de la versión plana (notificaciones).

**Evidencia en el código:**
- `CerezoQuotes/FormattedQuoteText.swift:46-101` define `quoteStyledSegments()` con lógica recursiva.
- `CerezoQuotes/FormattedQuoteText.swift:114-134` renderiza los segmentos a `Text`.
- `CerezoQuotes/FormattedQuoteText.swift:25-27` expone `quotePlainText`.
- `CerezoQuotesWidget/WidgetQuoteParser.swift:23-105` tiene una copia ligera del parser para el widget.

**Qué decir en la entrevista:**
"Creé un parser recursivo para formato estilo WhatsApp/Markdown (`*negrita*`, `_cursiva_`, anidado y escapado) sin dependencias externas. Genera un `Text` de SwiftUI para la interfaz y una versión de texto plano para las notificaciones, evitando que los marcadores aparezcan en el cuerpo de la notificación."

**Límite honesto (muestra madurez):**
"El parser usa concatenación de `Text` con `+`, que está deprecada en iOS 26.0 y genera warnings. En el futuro migraría a `AttributedString`. Además, el widget tiene una copia ligera del parser (`WidgetQuoteParser`), lo que duplica lógica; idealmente se compartiría en un paquete local o módulo común."

---

### 5. Decisión técnica: Actor isolation estricto (`MainActor`) con delegates `nonisolated async`

**Qué se hizo:** El proyecto configura `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor`, por lo que todo el código de UI y SwiftData corre en el hilo principal por defecto. Los delegates de `UNUserNotificationCenter` (`NotificationDelegate`) se implementan como `nonisolated async`, y se usan `await MainActor.run { }` para cruces seguros al tocar UI desde callbacks del sistema.

**Por qué:** SwiftData y SwiftUI requieren acceso al hilo principal. Al aislar todo a `MainActor` evito carreras de datos y race conditions sin tener que gestionar actores manualmente en cada vista. Los delegates de notificaciones son `nonisolated` porque son llamados por el sistema fuera del contexto de la app, por lo que necesitan el salto explícito a `MainActor`.

**Evidencia en el código:**
- `CerezoQuotes/CerezoQuotesApp.swift:13-26` define `NotificationDelegate` con métodos `nonisolated func`.
- `CerezoQuotes/NotificationScheduler.swift:33,47,75,143,207,242` marca métodos como `@MainActor`.
- `CerezoQuotes/constitution.md:27` documenta `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor`.

**Qué decir en la entrevista:**
"Configuré el proyecto con `MainActor` como actor de aislamiento por defecto, así SwiftUI y SwiftData siempre corren en el hilo principal sin configuración extra. Los delegates de `UNUserNotificationCenter` son `nonisolated async` porque el sistema los llama desde fuera del actor, y uso `await MainActor.run` para actualizar estado de forma segura cuando es necesario."

**Límite honesto (muestra madurez):**
"El aislamiento estricto a `MainActor` puede limitar el paralelismo en operaciones pesadas. Si en el futuro agrego procesamiento de datos intensivo (por ejemplo, parsing de archivos grandes de importación), tendría que mover esa lógica a un actor secundario o a `Task.detached` para no bloquear la UI."

---

### 6. Decisión técnica: Sin deep-link desde notificaciones (apertura directo a `ContentView`)

**Qué se hizo:** En `CerezoQuotesApp.swift`, el método `didReceive` del delegate de notificaciones está vacío intencionalmente. Al tocar una notificación, la app solo abre `ContentView` (página principal). No hay navegación automática al detalle de la cita.

**Por qué:** Evitar que un arranque en frío desde una notificación muestre pantallas inesperadas o minimice el flujo de inicio. Simplifica el manejo de estado y elimina la necesidad de gestionar `NotificationNavState` o `resolvePendingQuote`.

**Evidencia en el código:**
- `CerezoQuotes/CerezoQuotesApp.swift:20-25` tiene `didReceive` vacío con comentario explicativo.
- `CerezoQuotes/constitution.md:219-221` documenta la eliminación del deep-link al detalle.

**Qué decir en la entrevista:**
"Decidí intencionalmente no implementar deep-link desde las notificaciones. Al tocar una cita, la app abre la pantalla principal directamente. Esto evita problemas de arranque en frío y simplifica el flujo de navegación, priorizando una experiencia predecible sobre llevar al usuario directo al detalle de la cita."

**Límite honesto (muestra madurez):**
"El usuario debe buscar manualmente la cita en la lista tras abrir la app desde una notificación. Si el proyecto crece, agregaría un `NavigationPath` o estado de notificación pendiente para navegar al detalle automáticamente cuando sea seguro hacerlo."


# 5. PREGUNTAS TÉCNICAS

---

## 🎤 Preguntas técnicas probables y cómo responderlas

---

### 1. ¿Cómo se persisten las frases en la app?

**Respuesta recomendada:**
Se usa SwiftData con el modelo `Quote` anotado como `@Model final class`. Las propiedades son `id: UUID`, `text: String`, `createdAt: Date` y `author: String?`. Las vistas leen los datos con `@Query(sort: \Quote.createdAt)` y escriben con `modelContext.insert` / `modelContext.delete`. El contenedor se configura en `CerezoQuotesApp.swift` con `.modelContainer(for: Quote.self)`.

**Evidencia:**
- `CerezoQuotes/Quote.swift:11-23` — definición del modelo `@Model`.
- `CerezoQuotes/ContentView.swift:13` — `@Query(sort: \Quote.createdAt)`.
- `CerezoQuotes/AddQuoteView.swift:51-55` — `modelContext.insert(newQuote)`.
- `CerezoQuotes/CerezoQuotesApp.swift:41` — `.modelContainer(for: Quote.self)`.

**Límite honesto que puedes mencionar:**
"SwiftData requiere iOS 17+, lo cual limita el despliegue a versiones recientes de iOS. Además, `@Query` carga de forma asíncrona, por lo que en arranque en frío la lista puede aparecer vacía el primer render."

**Mejora que podrías proponer:**
"Si necesitáramos soportar iOS 16 o versiones anteriores, migraría a Core Data o a una capa de persistencia propia con `FileManager` y `Codable`."

---

### 2. ¿Cómo funcionan las notificaciones diarias y cómo evitas que se repitan frases?

**Respuesta recomendada:**
`NotificationScheduler.scheduleDailyQuotes(quotes:)` genera hasta 60 notificaciones locales (una por día) más un recordatorio en el día N+1, usando `UNCalendarNotificationTrigger` no repetitivo. El algoritmo `plannedQuoteIDs(count:phraseCount:)` crea un pool barajado de índices que garantiza no repetir frases dentro de un ciclo, nunca dos días seguidos iguales, y orden distinto por ciclo. Los IDs planificados y la fecha base se guardan en `UserDefaults.standard`.

**Evidencia:**
- `CerezoQuotes/NotificationScheduler.swift:76-139` — `scheduleDailyQuotes(quotes:)`.
- `CerezoQuotes/NotificationScheduler.swift:267-308` — `plannedQuoteIDs(count:phraseCount:)`.
- `CerezoQuotes/NotificationScheduler.swift:179-186` — guardado de `baseDate` y `plannedQuoteIDsJSON` en `UserDefaults`.

**Límite honesto que puedes mencionar:**
"El límite de iOS es 64 notificaciones pendientes. Uso 60 diarias + 1 recordatorio (61 total) para quedarme dentro del límite con margen. Si el usuario tiene más de 60 días configurados, habría que reducir el número de días o implementar paginación de notificaciones."

**Mejora que podrías proponer:**
"Podría agregar un mecanismo de reabastecimiento automático en background para que las notificaciones se reprogramen antes de agotarse, sin requerir que el usuario abra la app."

---

### 3. ¿Cómo se comunica la app con los widgets?

**Respuesta recomendada:**
La app escribe el schedule (`enabled`, `baseDate`, `plannedQuoteIDs`) y la lista de frases en `UserDefaults(suiteName: "group.Argie.CerezoQuotes")` mediante `WidgetDataStore`. El widget lee desde el mismo App Group mediante `WidgetDataSource.todayQuote()` para mostrar la misma "frase del día" que la app.

**Evidencia:**
- `CerezoQuotes/WidgetDataStore.swift:58-71` — escritura al App Group.
- `CerezoQuotesWidget/WidgetDataSource.swift:44-74` — lectura desde el App Group.
- `CerezoQuotesWidgetExtension.entitlements:5-8` — declaración del App Group `group.Argie.CerezoQuotes`.

**Límite honesto que puedes mencionar:**
"Existe un acoplamiento de claves entre `WidgetDataStore` (app) y `WidgetDataSource` (widget). Si cambio una clave en un lado, debo actualizarla en el otro o el widget dejará de mostrar datos. También, la app solo escribe al grupo al reabastecer, por lo que el widget puede mostrar información desactualizada hasta el siguiente ciclo."

**Mejora que podrías proponer:**
"Podría centralizar las claves del App Group en un archivo de constantes compartido entre ambos targets para evitar errores de escritura/lectura."

---

### 4. ¿Cómo manejas el formato de las citas (negrita, cursiva)?

**Respuesta recomendada:**
`FormattedQuoteText.swift` implementa un parser recursivo que interpreta `*texto*` → negrita, `_texto_` → cursiva, anidado (`_con *negrita*_`), escapado (`\*`, `\_`), y rechaza marcadores con espacios en los bordes. Devuelve un `Text` de SwiftUI para la interfaz y una versión `quotePlainText` sin marcadores para notificaciones.

**Evidencia:**
- `CerezoQuotes/FormattedQuoteText.swift:46-101` — `quoteStyledSegments()` con lógica recursiva.
- `CerezoQuotes/FormattedQuoteText.swift:114-134` — renderizado de segmentos a `Text`.
- `CerezoQuotes/FormattedQuoteText.swift:25-27` — `quotePlainText`.

**Límite honesto que puedes mencionar:**
"El parser usa concatenación de `Text` con `+`, que está deprecada en iOS 26.0 y genera warnings. Además, el widget tiene una copia ligera del parser en `WidgetQuoteParser.swift`, duplicando lógica."

**Mejora que podrías proponer:**
"Migraría el parser a `AttributedString` para eliminar las deprecaciones, y compartiría el parser entre la app y el widget en un paquete local o módulo común para evitar duplicación."

---

### 5. ¿Por qué no hay deep-link desde las notificaciones al detalle de la cita?

**Respuesta recomendada:**
Decidí intencionalmente no implementar deep-link. En `CerezoQuotesApp.swift`, el método `didReceive` del delegate de notificaciones está vacío. Al tocar una notificación, la app solo abre `ContentView` (página principal). Esto evita problemas de arranque en frío y simplifica el flujo de navegación.

**Evidencia:**
- `CerezoQuotes/CerezoQuotesApp.swift:20-25` — `didReceive` vacío con comentario explicativo.
- `CerezoQuotes/constitution.md:219-221` — documentación de la eliminación del deep-link.

**Límite honesto que puedes mencionar:**
"El usuario debe buscar manualmente la cita en la lista tras abrir la app desde una notificación. No hay forma directa de navegar al detalle de la cita que generó la notificación."

**Mejora que podrías proponer:**
"Agregaría un `NavigationPath` o un estado de notificación pendiente que permita navegar al detalle automáticamente cuando sea seguro hacerlo, tras verificar que la cita aún existe en la base de datos."

---

### 6. ¿Cómo gestionas la concurrencia y el aislamiento de actores?

**Respuesta recomendada:**
El proyecto configura `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor`, por lo que todo el código de UI y SwiftData corre en el hilo principal por defecto. Los delegates de `UNUserNotificationCenter` (`NotificationDelegate`) se implementan como `nonisolated async`, y se usan `await MainActor.run { }` para cruces seguros al tocar UI desde callbacks del sistema.

**Evidencia:**
- `CerezoQuotes/CerezoQuotesApp.swift:13-26` — `NotificationDelegate` con métodos `nonisolated func`.
- `CerezoQuotes/NotificationScheduler.swift:33,47,75,143,207,242` — métodos marcados como `@MainActor`.

**Límite honesto que puedes mencionar:**
"El aislamiento estricto a `MainActor` puede limitar el paralelismo en operaciones pesadas. Si agregara procesamiento intensivo (por ejemplo, parsing de archivos grandes de importación), tendría que mover esa lógica a un actor secundario o a `Task.detached` para no bloquear la UI."

**Mejora que podrías proponer:**
"Implementaría un actor dedicado para operaciones de I/O y parsing, dejando `MainActor` exclusivamente para actualizaciones de UI."

---

### 7. ¿Qué harías si necesitaras agregar un nuevo atributo al modelo `Quote` (por ejemplo, `categoria`)?

**Respuesta recomendada:**
1. Agrega la propiedad en `Quote.swift` (`@Model final class`).
2. Actualiza el `init()` con valor por defecto.
3. Actualiza `AddQuoteView` si el usuario debe editarlo.
4. Actualiza `BackupManager` si se importa/exporta.
5. SwiftData maneja la migración automáticamente al agregar columnas.

**Evidencia:**
- `CerezoQuotes/Quote.swift:11-23` — modelo actual.
- `CerezoQuotes/AddQuoteView.swift:11-58` — formulario de creación.
- `CerezoQuotes/BackupManager.swift:14-64` — lógica de import/export.

**Límite honesto que puedes mencionar:**
"SwiftData maneja la migración automática para agregar columnas, pero si necesitara transformar datos existentes (por ejemplo, migrar un autor de `String?` a una entidad separada), tendría que implementar migración manual con `ModelConfiguration`."

**Mejora que podrías proponer:**
"Crearía un sistema de versionado de esquema explícito con `ModelConfiguration` y pruebas de migración para asegurar que los datos existentes no se corrompan al actualizar el modelo."

---

### 8. ¿Qué pruebas hay en el proyecto y qué faltaría agregar?

**Respuesta recomendada:**
Actualmente no hay tests unitarios ni de UI (área pendiente/documentada como deuda técnica). Los previews (`#Preview`) están definidos en la mayoría de las vistas para verificar visualmente sin ejecutar la app completa.

**Evidencia:**
- `CerezoQuotes/constitution.md:318` — "No hay tests unitarios ni de UI."
- La mayoría de los archivos `.swift` incluyen bloques `#Preview` al final.

**Límite honesto que puedes mencionar:**
"Sin tests automatizados, cualquier cambio en el algoritmo de notificaciones o en el parser de formato podría introducir regresiones silenciosas que solo se detectarían al probar manualmente."

**Mejora que podrías proponer:**
"Agregaría tests unitarios para `NotificationScheduler.plannedQuoteIDs`, `BackupManager.importQuotesFromText` y `FormattedQuoteText`, además de pruebas de UI para los flujos críticos (agregar cita, programar notificación, exportar/importar)."

---

### 9. ¿Por qué no usaste dependencias de terceros?

**Respuesta recomendada:**
El proyecto usa exclusivamente frameworks nativos de Apple (SwiftUI, SwiftData, UserNotifications, WidgetKit, AppIntents). No hay dependencias de terceros (no Alamofire, no Realm, no Firebase, etc.).

**Evidencia:**
- `CerezoQuotes/constitution.md:278` — "No se usan terceras dependencias: solo frameworks nativos de Apple."
- Revisando los `import` de todos los archivos `.swift`, solo aparecen frameworks de Apple.

**Límite honesto que puedes mencionar:**
"Al no usar librerías externas, tuve que implementar yo mismo funcionalidades como el parser Markdown/WhatsApp y la gestión de notificaciones, lo que aumenta el código de mantenimiento pero reduce la superficie de ataque y los problemas de compatibilidad."

**Mejora que podrías proponer:**
"Si el proyecto creciera y necesitara funcionalidades complejas (por ejemplo, sincronización en la nube, analíticas, o crash reporting), evaluaría integrar SDKs oficiales de Apple (CloudKit, Firebase) manteniendo la capa de datos abstraída."

---

### 10. ¿Cómo manejas la importación y exportación de frases?

**Respuesta recomendada:**
`BackupManager` parsea archivos `.txt` con viñetas (`•`, `-`, `*`), separador ` — ` entre frase y autor, y limpia caracteres de reemplazo (`\u{FFFC}`). `FileDocument` adapta el formato para `fileExporter`. `BackupMenuView` presenta el menú de importar/exportar en el toolbar.

**Evidencia:**
- `CerezoQuotes/BackupManager.swift:14-64` — `importQuotesFromText` y `exportQuotesToText`.
- `CerezoQuotes/FileDocument.swift:13-34` — adaptador `FileDocument`.
- `CerezoQuotes/BackupMenuView.swift:12-84` — menú de importar/exportar.

**Límite honesto que puedes mencionar:**
"El formato de exportación es propietario (cabecera 'Frase del día', viñetas `•\t`, separador ` — `). Si el usuario edita el archivo manualmente y rompe el formato, la importación podría fallar o importar datos incorrectos."

**Mejora que podrías proponer:**
"Migraría el formato de exportación a JSON para mayor robustez, validación de esquema y mejor manejo de metadatos (fechas, categorías, etc.)."


# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

---

## 👤 Mi rol en el proyecto

Fui el **creador y único desarrollador** de **CerezoQuotes**. Asumí todo el ciclo de vida del producto, desde la definición del propósito hasta la entrega técnica:

| Área | Responsabilidad |
|------|-----------------|
| **Producto y propósito** | Definición del alcance: app personal de frases diarias con notificaciones programadas, sin servidor y sin suscripción. |
| **Arquitectura** | Diseño basado en SwiftUI + SwiftData, con lógica de negocio en servicios estáticos (`NotificationScheduler`, `BackupManager`) y estado compartido en `@Observable @MainActor`. |
| **Datos** | Modelo `Quote` con SwiftData (`@Model`), consultas con `@Query`, inserción/eliminación con `modelContext`. |
| **UI** | Todas las vistas: `ContentView`, `QuoteListView`, `AddQuoteView`, `QuoteDetailView`, `SettingsView`, `BackupMenuView`, diseño visual (degradados, tarjetas, comillas, colores `quoteBurgundy`). |
| **Notificaciones** | `NotificationScheduler`: programación de hasta 60 notificaciones diarias + recordatorio, algoritmo de no repetición, prueba inmediata, frase del día, reprogramación ante cambios de ajuste. |
| **Widgets** | Target `CerezoQuotesWidget`: widget de Home Screen (Medium + Large con botón de refresco vía `AppIntent`) y widget de Lock Screen (`accessoryRectangular`). |
| **Comunicación app ↔ widget** | App Group `group.Argie.CerezoQuotes` con `WidgetDataStore` / `WidgetDataSource` para espejar schedule y frases sin servidor. |
| **Backup / Export** | `BackupManager` (importar/exportar `.txt`), `FileDocument` (adaptador `FileDocument`), menú de respaldo en toolbar. |
| **Formato de texto** | Parser recursivo Markdown/WhatsApp (`FormattedQuoteText`) con `*negrita*`, `_cursiva_`, anidado y escapado, más versión `quotePlainText` para notificaciones. |
| **Configuración Xcode** | Entitlements, `Info.plist`, `UIBackgroundModes`, firma automática (equipo `QD3WDYZ7Z4`), deployment target iOS 26.5. |
| **Documentación** | `constitution.md` y este archivo de onboarding. |

En resumen: **arquitecto, desarrollador full-stack (frontend + datos + notificaciones + widgets), diseñador visual y responsable de documentación** del proyecto.

---

## 🎓 Aprendizajes clave

### 1. Ecosistema nativo de Apple es suficiente para un producto completo
Construir la app con **cero dependencias de terceros** (solo SwiftUI, SwiftData, UserNotifications, WidgetKit, AppIntents) me enseñó que los frameworks nativos de Apple son maduros y capaces de cubrir necesidades reales de producto: persistencia, notificaciones locales, widgets y compartición de datos entre targets. El costo es escribir más código "a mano" (p. ej. el parser Markdown), pero la ventaja es menor superficie de ataque, actualizaciones alineadas con iOS y cumplimiento estricto de privacidad.

### 2. SwiftData es potente pero tiene curvas de aprendizaje
Usar `@Model` con `@Query` y `modelContext` simplifica mucho el boilerplate comparado con Core Data, pero aprendí que:
- `@Query` carga de forma asíncrona, por lo que en arranque en frío la lista puede estar vacía el primer render.
- La migración automática funciona para agregar columnas, pero cambios más profundos requieren atención.
- El aislamiento a `MainActor` es casi obligatorio para evitar carreras de datos con SwiftUI.

### 3. Las notificaciones locales tienen límites duros que hay respetar
El límite de **64 notificaciones pendientes** de iOS es real. Diseñar un algoritmo que programa hasta 60 diarias + 1 recordatorio sin repetir frases dentro de un ciclo me obligó a pensar en pools barajados, reintentos de pool y validaciones de "no repetir dos días seguidos". También aprendí que el contenido de la notificación es estático al programarse: no se puede modificar después.

### 4. App Group es el puente correcto para widgets, pero requiere disciplina
Compartir datos entre la app y los widgets vía `UserDefaults(suiteName:)` funciona bien, pero crea un **acoplamiento de claves** (`WidgetDataStore` en la app vs `WidgetDataSource` en el widget). Aprendí que cualquier cambio en una clave debe reflejarse en ambos targets, y que la app debe escribir explícitamente al grupo al reabastecer; si no, el widget muestra datos desactualizados.

### 5. MainActor no es gratuito
Configurar `SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor` simplifica mucho el código de UI, pero los delegates de `UNUserNotificationCenter` son `nonisolated async`, lo que obliga a usar `await MainActor.run { }` para cruces seguros. Aprendí a identificar qué código debe estar aislado y cuál no, y que operaciones pesadas (parsing de archivos grandes) deberían moverse fuera de `MainActor` para no bloquear la UI.

### 6. Un parser recursivo casero da control total, pero cuesta mantenerlo
Implementar el parser de `*negrita*` / `_cursiva_` con anidado y escapado sin librerías externas me dio control total sobre el renderizado, pero también generó código complejo y warnings de deprecación por `Text "+"` en iOS 26.0. Aprendí que, si el proyecto crece, convendría migrar a `AttributedString` y compartir el parser entre la app y el widget en un módulo común para evitar duplicación (`WidgetQuoteParser` es una copia ligera).

### 7. Documentar decisiones técnicas y límites honestos es tan importante como el código
Escribir `constitution.md` y este archivo de onboarding me obligó a ser consciente de las deuda técnica (falta de tests, localización incompleta, duplicación entre `SettingsView` y `BackupMenuView`, encabezado duplicado en `ContentView`). Aprendió que ser honesto sobre los límites del proyecto demuestra madurez técnica y facilita la incorporación de nuevos integrantes.

### 8. Los widgets son targets independientes con su propio ciclo de vida
Crear `CerezoQuotesWidget` como target separado me enseñó que los widgets no tienen acceso directo al modelo de la app, que el App Group es el canal oficial, y que el botón de refresco (`AppIntent`) ejecuta su lógica en el proceso de la app. También aprendí que el widget de Lock Screen (`accessoryRectangular`) no admite interactividad, solo es informativo.

---

**Conclusión:** Construir CerezoQuotes como desarrollador único me permitió ejercer control total sobre cada capa del producto y comprender profundamente cómo interactúan SwiftUI, SwiftData, UserNotifications, WidgetKit y App Groups en un ecosistema 100 % nativo de Apple.

---

*Última actualización: septiembre 2026.*