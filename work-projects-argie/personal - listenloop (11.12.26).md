# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

## 1. ¿Qué es ListenLoop?

**ListenLoop** es una aplicación nativa para **iPhone (iOS)** desarrollada en **Swift** con **SwiftUI**. Su propósito es funcionar como una herramienta de **edición y repetición de segmentos de audio**, permitiendo al usuario importar archivos de sonido (MP3, MPEG-4 Audio y WAV), seleccionar porciones específicas de esos archivos mediante una onda de forma interactiva, y reproducir esos segmentos en bucle con velocidad ajustable.

El proyecto fue creado por **Argie Rincón** (fecha de inicio: 21/07/26) y está estructurado como un proyecto de Xcode (`.xcodeproj`) con un único target para iOS.

ListenLoop está pensada para usuarios que necesitan aislar partes concretas de un archivo de audio y repetirlas una cantidad determinada de veces (o infinitamente), ya sea para estudiar, practicar un instrumento, transcribir, ensayar o revisar fragmentos de grabación sin tener que rebobinar manualmente una y otra vez.

---

## 2. ¿Qué hace y para qué sirve?

ListenLoop permite al usuario:

1. **Importar archivos de audio** desde la app Archivos o mediante uso compartido (File Importer). Soporta MP3, MPEG-4 Audio y WAV.
2. **Listar los audios guardados** en la pantalla principal (`ContentView`), mostrando nombre, fecha de añadido y duración de cada uno.
3. **Seleccionar un audio** y abrir su vista de detalle (`AudioDetailView`), donde se muestra:
   - Una **onda de audio interactiva** (`InteractiveWaveformView`) con barras que representan la amplitud del sonido a lo largo del tiempo.
   - Dos **deslizadores (handles)** para marcar el inicio y el fin del segmento activo (rango de selección).
   - Un **playhead** (aguja) que indica la posición actual de reproducción y puede arrastrarse para buscar un punto concreto.
4. **Probar la selección activa**: reproducir únicamente el tramo marcado entre el inicio y el fin del segmento, en bucle infinito.
5. **Reproducir el audio completo** desde el principio hasta el final.
6. **Agregar el segmento actual** a una lista de segmentos creados.
7. **Reproducir los segmentos como una playlist**: navegar entre segmento anterior, siguiente o reiniciar la playlist desde el primero.
8. **Configurar repetición por segmento**: cada segmento puede repetirse 3, 5, 10, 15, 20, 30, 40 veces o de forma infinita (∞).
9. **Ajustar la velocidad de reproducción**: 0.25x, 0.5x, 0.75x o 1x (normal).
10. **Eliminar audios guardados** o segmentos individuales.
11. **Reproducir en segundo plano y desde la pantalla de bloqueo**: controles remotos (play, pausa, siguiente, anterior) gracias a `MPRemoteCommandCenter` y `UIBackgroundModes = audio`.
12. **Persistir datos**: los audios importados se copian a la carpeta Documents del sandbox; los segmentos, la lista de audios y las muestras de onda se guardan en `UserDefaults` para recuperar la sesión al reiniciar la app.

---

## 3. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### ¿Qué problema resuelve?

ListenLoop resuelve la **falta de herramientas sencillas y nativas para aislar y repetir segmentos específicos de un archivo de audio en iOS**, específicamente:

- **Rebobinar manualmente es tedioso**: los reproductores de música estándar no están diseñados para marcar un inicio y un fin precisos dentro de una pista y repetir solo ese tramo. El usuario tiene que buscar el punto de inicio, recordar dónde termina, y pulsar play/pausa repetidamente.
- **No hay control de segmento por repetición**: no existe en iOS una app ligera que permita decir "repite este fragmento exactamente 10 veces" o "repite este segmento infinitamente" sin programación compleja.
- **Onda de forma ausente**: la mayoría de reproductores no muestran una onda de audio visual que permita seleccionar el tramo con precisión milimétrica mediante arrastrar dos handles.
- **Velocidad de reproducción limitada**: no todos los reproductores permiten ralentizar el audio (0.25x, 0.5x, 0.75x) para analizar un fragmento con detenimiento.
- **Persistencia del segmento**: al cerrar una app de audio común, la selección se pierde. ListenLoop recuerda los audios importados y los segmentos creados para cada archivo.

### ¿Es un problema real en el mercado?

**Sí.** Es un problema real y vigente para varios perfiles de usuario:

- **Músicos y estudiantes de instrumento**: necesitan repetir un pasaje difícil de una canción o grabación para practicarlo una y otra vez a velocidad reducida.
- **Traductores y transcritores**: requieren aislar fragmentos cortos de entrevistas o grabaciones y escucharlos en bucle para escribir con precisión.
- **Estudiantes de idiomas**: repiten frases o segmentos de audio para mejorar pronunciación y comprensión auditiva.
- **Profesores y educadores**: seleccionan fragmentos de clase o conferencias para repasar puntos clave.
- **Podcasters y editores de audio**: necesitan localizar y escuchar segmentos específicos durante la edición.

Aunque existen reproductores de audio y algunas apps de bucle (loopers) en el App Store, pocas combinan en una sola experiencia nativa de Apple: **importación de archivos + onda de forma interactiva + selección por handles + repetición configurable por segmento + velocidad variable + persistencia en UserDefaults + controles de bloqueo**. ListenLoop cubre ese nicho con una aplicación ligera, sin suscripciones y centrada exclusivamente en el bucle de segmentos.

---

## 4. Estructura, arquitectura y entorno de ejecución

### 4.1 Estructura de directorios

```
ListenLoop/
├── ListenLoop.xcodeproj/          # Proyecto de Xcode (target iOS)
│   ├── project.pbxproj
│   └── project.xcworkspace/
├── ListenLoop/                    # Código fuente de la app
│   ├── ListenLoopApp.swift        # Punto de entrada (@main)
│   ├── ContentView.swift          # Vista principal: lista de audios + importación
│   ├── AudioListView.swift        # Vista alternativa de lista (modal)
│   ├── AudioDetailView.swift      # Vista de detalle: onda, segmento, playlist
│   ├── AudioWaveformManager.swift # Manager central: AVPlayer, onda, segmentos, persistencia
│   ├── SavedAudio.swift           # Modelo de datos de audio guardado
│   ├── Info.plist                 # Configuración iOS (background audio, file sharing)
│   └── Assets.xcassets/           # Recursos visuales (ícono, colores)
```

### 4.2 Arquitectura

El proyecto sigue una arquitectura basada en **SwiftUI + estado centralizado (ObservableObject)** con separación clara de responsabilidades:

| Capa | Responsabilidad | Archivos clave |
|------|----------------|----------------|
| **Presentación** | Vistas declarativas SwiftUI, navegación, controles de usuario | `ContentView.swift`, `AudioDetailView.swift`, `AudioListView.swift` |
| **Estado central** | Publica estado reactivo (`@Published`) y expone la sesión de audio | `AudioWaveformManager.swift` (`@MainActor`, `ObservableObject`) |
| **Modelos de datos** | Structs que representan audios guardados y segmentos | `SavedAudio.swift`, `AudioSegment` (dentro de `AudioWaveformManager.swift`) |
| **Reproducción de audio** | Motor de reproducción con `AVPlayer`, bucle de segmento, velocidad | `AudioWaveformManager.swift` (métodos `togglePreviewSelection`, `togglePlayPauseMainAudio`, `playSegment`, `playPlaylist`, etc.) |
| **Onda de forma** | Muestreo de audio, renderizado interactivo, arrastrado de handles | `AudioWaveformManager.swift` (`processAudioSamples`), `InteractiveWaveformView`, `HandleView` |
| **Persistencia** | Guardado en `UserDefaults` y carpeta Documents del sandbox | `AudioWaveformManager.swift` (`saveSegments`, `loadSegments`, `saveAudiosToUserDefaults`, `copyToDocumentsDirectory`) |
| **Controles remotos** | Reproducción desde pantalla de bloqueo y centro de control | `AudioWaveformManager.swift` (`setupRemoteCommandCenter`) |

**Patrones de diseño identificados:**

- **ObservableObject / @Published**: `AudioWaveformManager` publica cambios de estado (`samples`, `duration`, `isPlaying`, `currentTime`, `segments`, `savedAudios`, etc.) que las vistas reaccionan automáticamente.
- **@MainActor**: el manager está anotado con `@MainActor` para garantizar que todas las actualizaciones de estado y UI ocurran en el hilo principal.
- **Singleton implícito**: el manager se instancia como `@StateObject` en `ContentView` y se pasa como `@EnvironmentObject` a `AudioDetailView`, funcionando como fuente única de verdad durante el ciclo de vida de la vista.
- **Máquina de estados de reproducción**: el manager gestiona tres modos de reproducción mutuamente excluyentes (`Vista Previa` / segmento seleccionado, `Audio Principal` / archivo completo, `Segmento N` / playlist) mediante la propiedad `currentPlayingTitle` y el rango activo `activeLoopRange`.
- **Observador periódico de tiempo**: `AVPlayer.addPeriodicTimeObserver` con intervalo de 0.05s para actualizar `currentTime` y detectar el fin de un segmento para ejecutar el bucle (loop).
- **Inyección de dependencias vía Environment**: `.environmentObject(audioManager)` permite que `AudioDetailView` acceda al manager sin pasarlo por inicializador.
- **Desactivación del gesto de volver atrás**: `disableSwipeToBack()` mediante `UIViewControllerRepresentable` para evitar que el usuario salga de la vista de detalle mientras hay una reproducción activa.

### 4.3 Entorno de ejecución

- **Lenguaje**: Swift 5.x
- **Framework de UI**: SwiftUI (declarativo)
- **Frameworks de sistema**:
  - `AVFoundation` (`AVPlayer`, `AVPlayerItem`, `AVAudioFile`, `AVAudioPCMBuffer`, `AVAudioSession`) — reproducción, lectura de audio, sesión de audio, duración.
  - `SwiftUI` — interfaz de usuario declarativa.
  - `Combine` — (importado, disponible para reacciones).
  - `MediaPlayer` (`MPRemoteCommandCenter`, `MPNowPlayingInfoCenter`) — controles remotos y pantalla de bloqueo.
  - `UniformTypeIdentifiers` — identificación de tipos de archivo (`.mp3`, `.mpeg4Audio`, `.wav`).
  - `Foundation` — `FileManager`, `UserDefaults`, `JSONEncoder`/`JSONDecoder`, `Date`, `URL`.
- **Sistema operativo objetivo**: iOS
- **Entorno de desarrollo**: Xcode (`.xcodeproj`), macOS
- **Ejecución en segundo plano**:
  - `UIBackgroundModes = audio` (declared in `Info.plist`) — permite que el audio sena reproduciendo cuando la app está en segundo plano o la pantalla está apagada.
- **Compartición de archivos**:
  - `UIFileSharingEnabled = true` (declared in `Info.plist`) — permite ver y copiar los archivos de audio desde iTunes/Finder al conectar el dispositivo.
- **Persistencia**:
  - `UserDefaults` para: lista de audios guardados (`SavedAudiosListKey`), segmentos por archivo (`ListenLoop_Segments_<fileName>`), última sesión (`ListenLoop_LastAudioFileName`), y caché de muestras de onda (`ListenLoop_Samples_<fileName>`).
  - Carpeta `Documents` del sandbox para almacenar copias físicas de los archivos de audio importados.
- **Ciclo de vida**: `@main` en `ListenLoopApp.swift` con `WindowGroup` y `NavigationStack`. Navegación mediante `NavigationLink` y `navigationDestination` usando `SavedAudio` como tipo de destino.
- **Diseño visual**: modo claro/oscuro adaptativo (`Color(uiColor: .secondarySystemBackground)`), acento azul (`Color.accentColor`, `Color.blue`), tipografía monospaced para tiempos, redondeado en botones y tarjetas (`RoundedRectangle(cornerRadius:)`).
- **Dispositivo objetivo**: iPhone (iOS). Requiere dispositivo físico o simulador para pruebas; los controles remotos y la reproducción en segundo plano se validan mejor en hardware real.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

## 1. Contexto general del proyecto

**ListenLoop** es una app nativa para **iPhone (iOS)** escrita en **Swift** con **SwiftUI**. Funciona como una herramienta de aislamiento y repetición de segmentos de audio: el usuario importa archivos (MP3, M4A, WAV), selecciona un tramo mediante una onda interactiva con dos handles, y reproduce ese segmento en bucle con velocidad ajustable y repetición configurable.

Antes de tocar código, el nuevo integrante debe entender:

- Hay **un único target** en el `.xcodeproj`: `ListenLoop` (iOS). No hay target de watchOS ni macOS.
- El estado central de toda la app lo maneja **`AudioWaveformManager`**, una clase anotada con `@MainActor` y `ObservableObject`. Se instancia como `@StateObject` en `ContentView` y se inyecta a las vistas hijas mediante `.environmentObject`.
- La navegación usa `NavigationStack` + `navigationDestination` con `SavedAudio` como tipo de destino.
- Los datos se persisten en **`UserDefaults`** (lista de audios, segmentos por archivo, última sesión, caché de muestras de onda) y los archivos de audio se copian físicamente a la carpeta **`Documents`** del sandbox.

---

## 2. Arquitectura y capas que debe conocer

| Capa | Qué hace | Dónde mirar |
|------|----------|-------------|
| **Presentación** | Vistas SwiftUI, navegación, controles de usuario | `ContentView.swift`, `AudioDetailView.swift`, `AudioListView.swift` |
| **Estado central** | Publica estado reactivo (`@Published`) y expone la sesión de audio | `AudioWaveformManager.swift` |
| **Modelos de datos** | Structs de audios guardados y segmentos | `SavedAudio.swift`, `AudioSegment` (dentro de `AudioWaveformManager.swift`) |
| **Reproducción de audio** | Motor con `AVPlayer`, bucle de segmento, velocidad, sesión de audio | `AudioWaveformManager.swift` |
| **Onda de forma** | Muestreo de audio, renderizado interactivo, arrastrado de handles | `AudioWaveformManager.swift` (`processAudioSamples`), `InteractiveWaveformView`, `HandleView` |
| **Persistencia** | Guardado en `UserDefaults` y carpeta Documents | `AudioWaveformManager.swift` |
| **Controles remotos** | Reproducción desde pantalla de bloqueo y centro de control | `AudioWaveformManager.swift` (`setupRemoteCommandCenter`) |

### Patrones clave a dominar

1. **`@MainActor` + `ObservableObject`**: `AudioWaveformManager` vive en el hilo principal. Nunca modifiques sus propiedades `@Published` desde un `Task.detached` sin hacer el salto a `MainActor`.
2. **`@StateObject` / `@EnvironmentObject`**: el manager se crea una vez en `ContentView` y se comparte por el entorno. No instancies `AudioWaveformManager()` directamente en otras vistas.
3. **Máquina de estados de reproducción**: el manager gestiona tres modos mutuamente excluyentes (`Vista Previa`, `Audio Principal`, `Segmento N`) a través de `currentPlayingTitle` y `activeLoopRange`. Entender esto es crítico antes de cambiar cualquier método de reproducción (`togglePreviewSelection`, `togglePlayPauseMainAudio`, `playSegment`, `playPlaylist`, `stopAudio`).
4. **Observador periódico de tiempo**: `AVPlayer.addPeriodicTimeObserver` cada 0.05s actualiza `currentTime` y detecta el fin del segmento para ejecutar el loop.
5. **Persistencia con claves fijas**: las claves de `UserDefaults` son hardcodeadas (`SavedAudiosListKey`, `ListenLoop_Segments_<fileName>`, etc.). Si las cambias, romperás la recuperación de sesiones guardadas.
6. **Desactivación del gesto de volver atrás**: `disableSwipeToBack()` evita salir de la vista de detalle mientras suena. No lo elimines sin probar el comportamiento de reproducción al navegar.

---

## 3. Flujo de ejecución típico

1. El usuario abre la app y ve `ContentView` con la lista de audios guardados (o vista vacía si no hay ninguno).
2. Pulsa `+` para importar un archivo (`fileImporter`). El audio se copia a `Documents` y se registra en `savedAudios`.
3. Selecciona un audio → `AudioDetailView` carga el archivo (`loadAudio(from:)`), extrae muestras de onda (`processAudioSamples`), muestra la onda interactiva y restaura los segmentos guardados de ese archivo.
4. Arrastra los handles para definir `segmentStart` y `segmentEnd`.
5. Pulsa "Probar" para reproducir solo ese tramo en bucle, o "Completo" para todo el archivo, o "Agregar" para guardar el segmento en la lista.
6. Los segmentos se reproducen como playlist (anterior / siguiente / reiniciar) con repetición configurable (3x, 5x, …, ∞) y velocidad variable (0.25x–1x).
7. Al cerrar la app, todo queda persistido en `UserDefaults` para recuperar la sesión al reiniciar.

---

## 4. Áreas de mayor complejidad (atención especial)

Si el nuevo integrante va a modificar estas zonas, debe leer el código con cuidado y hacer pruebas en dispositivo real:

- **`AudioWaveformManager.swift`**: clase central con `@MainActor`. Concentra reproducción (`AVPlayer`), onda (`samples`), segmentos, persistencia (`UserDefaults`) y controles remotos (`MPRemoteCommandCenter`). Cambios aquí pueden romper la reproducción o la persistencia.
- **`InteractiveWaveformView`** (dentro de `AudioDetailView.swift`): renderiza la onda con `GeometryReader`, gestiona gestos de arrastre de los dos handles y el playhead. La conversión entre coordenadas de pantalla y tiempos de audio es sensible.
- **Máquina de estados de reproducción**: asegurarse de que `activeLoopRange`, `currentPlayingTitle` y `isPlaying` se mantengan consistentes al cambiar de modo (preview ↔ completo ↔ playlist).
- **Persistencia y sandbox**: `copyToDocumentsDirectory` y las claves de `UserDefaults`. Probar en simulador y dispositivo real para verificar que los archivos se copian y se recuperan correctamente.
- **Controles remotos y segundo plano**: `UIBackgroundModes = audio` en `Info.plist` y `MPRemoteCommandCenter`. Solo se validan bien en dispositivo físico.

---

## 5. Requisitos de entorno y configuración

- **Xcode** en macOS.
- **Dispositivo físico o simulador** iPhone. Los controles de pantalla de bloqueo y la reproducción en segundo plano se prueban mejor en hardware real.
- **Certificados y provisioning**: target iOS con firmado válido.
- **Info.plist**: revisar `UIBackgroundModes = audio` y `UIFileSharingEnabled = true` antes de correr en dispositivo.
- **Permisos de archivo**: el `File Importer` requiere que el usuario conceda acceso al archivo seleccionado (`startAccessingSecurityScopedResource`).

---

## 6. Recomendaciones de trabajo para el nuevo integrante

- **No crear instancias de `AudioWaveformManager`**: siempre usa el `@EnvironmentObject` inyectado desde `ContentView`.
- **Respeta el `@MainActor`**: actualiza estado publicado solo desde el hilo principal.
- **No cambies las claves de `UserDefaults`** sin coordinar con el resto del equipo, ya que afecta la persistencia de sesiones existentes.
- **Prueba en dispositivo real** para validar reproducción en segundo plano, pantalla de bloqueo y copia de archivos a `Documents`.
- **Si agregas una nueva vista**, usa `NavigationLink(value: audio)` + `navigationDestination(for: SavedAudio.self)` para mantener la consistencia de navegación.
- **Actualiza la documentación** si cambias el flujo de reproducción, la arquitectura o las claves de persistencia.

---

# 3. DEFENSA TÉCNICA

## 3.1 ¿Qué es este proyecto? (Pitch de ascensor)

ListenLoop es una aplicación nativa para **iPhone (iOS)** desarrollada en **Swift** con **SwiftUI** que funciona como una **herramienta de aislamiento y repetición de segmentos de audio**. Permite al usuario importar archivos de sonido (MP3, M4A, WAV), seleccionar un tramo preciso mediante una onda de forma interactiva con dos deslizadores (handles), y reproducir ese segmento en bucle con velocidad ajustable y número de repeticiones configurable —ideal para músicos, estudiantes de idiomas, traductores y cualquier persona que necesite escuchar una parte concreta de un audio una y otra vez sin rebobinar manualmente.

---

## 3.2 ¿Qué hace técnicamente?

Desde el punto de vista de ingeniería, el proyecto implementa:

- **Reproducción de audio con AVFoundation**: motor basado en `AVPlayer` y `AVPlayerItem` que soporta tres modos de reproducción mutuamente excluyentes (vista previa de segmento, audio completo y playlist de segmentos), control de velocidad (0.25x–1x) y observador periódico de tiempo cada 0.05s para sincronizar la UI y detectar el fin de un segmento para ejecutar el bucle.
- **Onda de forma interactiva**: muestreo de audio (`AVAudioFile` + `AVAudioPCMBuffer`) que genera hasta 100 barras de amplitud, renderizado con `GeometryReader` en SwiftUI, y gestos de arrastre para mover dos handles (inicio y fin del segmento) y un playhead buscador de posición.
- **Estado centralizado y reactivo**: `AudioWaveformManager` es una clase `@MainActor` y `ObservableObject` que publica cambios de estado (`samples`, `duration`, `isPlaying`, `currentTime`, `segments`, `savedAudios`) y se inyecta a las vistas mediante `.environmentObject`, evitando el *prop drilling*.
- **Máquina de estados de reproducción**: gestión de modos (`Vista Previa`, `Audio Principal`, `Segmento N`) a través de `currentPlayingTitle` y `activeLoopRange`, con lógica de bucle infinito o con número limitado de repeticiones por segmento.
- **Playlist de segmentos**: navegación entre segmentos (anterior / siguiente / reiniciar) con repetición configurable (3x, 5x, 10x, 15x, 20x, 30x, 40x o ∞) y velocidad de reproducción ajustable.
- **Persistencia local**: los audios importados se copian a la carpeta `Documents` del sandbox; la lista de audios, los segmentos por archivo, la última sesión y la caché de muestras de onda se guardan en `UserDefaults` mediante `JSONEncoder`/`JSONDecoder`.
- **Controles remotos y segundo plano**: integración con `MPRemoteCommandCenter` y `MPNowPlayingInfoCenter` para reproducir/pausar/navegar desde la pantalla de bloqueo y el centro de control, con `UIBackgroundModes = audio` en `Info.plist` para que el audio continúe en segundo plano.
- **Compartición de archivos**: `UIFileSharingEnabled = true` permite acceder a los archivos de audio desde iTunes/Finder al conectar el dispositivo.
- **Navegación SwiftUI**: `NavigationStack` con `navigationDestination(for: SavedAudio.self)` y `disableSwipeToBack()` para evitar salir de la vista de detalle mientras hay reproducción activa.

---

## 3.3 ¿Para qué sirve y cuál es su valor diferencial?

ListenLoop sirve para que un usuario pueda **aislar un fragmento concreto de un archivo de audio y repetirlo en bucle** con control total sobre el punto de inicio, el punto de fin, la velocidad y el número de repeticiones, sin depender de un reproductor de música genérico que no está diseñado para este caso de uso.

**Argumentos para defenderlo en una entrevista técnica:**

1. **Resuelve un problema real y concreto.** No es una app genérica de reproducción; está enfocada exclusivamente en el bucle de segmentos, un necesidad real de músicos, estudiantes de idiomas, transcritores, podcasters y educadores que deben escuchar una parte corta de un audio una y otra vez.

2. **Demuestra dominio del ecosistema de Apple.** El proyecto integra `AVFoundation` (`AVPlayer`, `AVAudioFile`, `AVAudioSession`), `SwiftUI`, `MediaPlayer` (`MPRemoteCommandCenter`, `MPNowPlayingInfoCenter`), `UniformTypeIdentifiers`, `UserDefaults`, `FileManager` con sandbox y recursos de seguridad scoped, y manejo de ciclo de vida en segundo plano (`UIBackgroundModes = audio`).

3. **Arquitectura clara y mantenible.** Separación de responsabilidades entre vistas, estado central (`AudioWaveformManager`), modelos (`SavedAudio`, `AudioSegment`) y persistencia. Uso de `@MainActor` y `ObservableObject` para garantizar consistencia de estado en el hilo principal.

4. **Interfaz optimizada para la tarea.** Onda de forma visual con handles deslizables para selección precisa, playhead buscador, controles de repetición por segmento, velocidad variable y navegación de playlist —todo pensado para uso repetitivo y enfocado.

5. **Persistencia sin base de datos externa.** Todo se guarda localmente en `UserDefaults` y `Documents` del sandbox, lo que hace la app ligera, sin dependencias de red ni servicios de terceros, y funcional de forma offline.

6. **Experiencia completa de dispositivo.** Reproducción en segundo plano, controles de pantalla de bloqueo, desactivación del gesto de volver atrás durante la reproducción, y recuperación de sesión al reiniciar la app.

---

## 3.4 Resumen para la entrevista (talking points)

> "ListenLoop es una app nativa para iPhone construida en Swift y SwiftUI que permite importar archivos de audio (MP3, M4A, WAV), seleccionar un tramo preciso mediante una onda de forma interactiva con dos handles, y reproducir ese segmento en bucle con velocidad ajustable y repetición configurable. Su núcleo es `AudioWaveformManager`, una clase `@MainActor` y `ObservableObject` que centraliza el motor de reproducción con `AVPlayer`, el muestreo de la onda, la máquina de estados de reproducción (vista previa, audio completo, playlist de segmentos), la persistencia en `UserDefaults` y `Documents`, y los controles remotos de pantalla de bloqueo mediante `MPRemoteCommandCenter`. El proyecto demuestra manejo de APIs avanzadas de Apple (`AVFoundation`, `MediaPlayer`, `UniformTypeIdentifiers`), arquitectura reactiva con SwiftUI y estado centralizado, y una experiencia de usuario enfocada en un caso de uso real: el bucle de segmentos de audio para ensayo, estudio y transcripción."

---

# 4. DECISIONES TÉCNICAS

## 4.1 Decisión técnica: Estado centralizado con AudioWaveformManager (@MainActor + ObservableObject)

**Qué se hizo:** Creé una única clase `AudioWaveformManager` anotada con `@MainActor` y `ObservableObject` que concentra todo el estado de la app: muestras de onda (`samples`), duración, estado de reproducción (`isPlaying`), tiempo actual (`currentTime`), segmento activo (`segmentStart`, `segmentEnd`), lista de segmentos (`segments`) y lista de audios guardados (`savedAudios`). Se instancia como `@StateObject` en `ContentView` y se inyecta a `AudioDetailView` mediante `.environmentObject(audioManager)`.

**Por qué:** Evitar pasar el manager por inicializador a través de toda la jerarquía de vistas (prop drilling) y garantizar que cualquier vista reaccione automáticamente a los cambios publicados (`@Published`). Al ser `@MainActor`, todas las actualizaciones de estado y UI ocurren en el hilo principal, lo que previene race conditions con `AVPlayer`.

**Evidencia en el código:**
- `ListenLoop/AudioWaveformManager.swift:38` → `@MainActor class AudioWaveformManager: ObservableObject`
- `ListenLoop/ContentView.swift:10` → `@StateObject private var audioManager = AudioWaveformManager()`
- `ListenLoop/AudioDetailView.swift:10` → `@EnvironmentObject private var audioManager: AudioWaveformManager`

**Qué decir en la entrevista:** "Decidí centralizar todo el estado en un solo `ObservableObject` anotado con `@MainActor` para que cualquier vista acceda al mismo estado de audio sin tener que propagarlo por inicializadores. Si el usuario reproduce, pausa o cambia de segmento, todas las vistas reaccionan automáticamente gracias a `@Published`."

**Límite honesto:** "El estado centralizado acopla fuertemente las vistas al manager. Si el proyecto creciera mucho, evaluaría separar el estado en contenedores por dominio (por ejemplo, un `AudioPlayerManager` separado de un `WaveformManager`) para facilitar pruebas unitarias y reducir el acopamiento."

---

## 4.2 Decisión técnica: Máquina de estados de reproducción (currentPlayingTitle + activeLoopRange)

**Qué se hace:** El manager gestiona tres modos de reproducción mutuamente excluyentes mediante `currentPlayingTitle` ("Vista Previa", "Audio Principal", "Segmento N") y `activeLoopRange` (rango de inicio/fin del segmento activo). Cada método de reproducción (`togglePreviewSelection`, `togglePlayPauseMainAudio`, `playSegment`, `playPlaylist`, `stopAudio`) limpia el modo anterior antes de activar el nuevo.

**Por qué:** El usuario puede estar en modo "probar segmento", luego cambiar a "audio completo" y luego a "playlist de segmentos". Sin una máquina de estados explícita, los modos se solaparían y el audio se comportaría de forma impredecible (por ejemplo, sonando dos cosas a la vez o no respetando el rango de bucle).

**Evidencia en el código:**
- `ListenLoop/AudioWaveformManager.swift:217-218` → `activeLoopRange = (segmentStart, segmentEnd)` y `currentPlayingTitle = "Vista Previa"`
- `ListenLoop/AudioWaveformManager.swift:257-258` → `activeLoopRange = nil` y `currentPlayingTitle = "Audio Principal"`
- `ListenLoop/AudioWaveformManager.swift:304` → `currentPlayingTitle = "Segmento \(segment.number)"`
- `ListenLoop/AudioWaveformManager.swift:316-318` → `stopAudio()` limpia `activeLoopRange`, `isPlaylistMode` y `currentSegmentIndex`

**Qué decir en la entrevista:** "Implementé una máquina de estados ligera para manejar tres modos de reproducción mutuamente excluyentes. Antes de activar un modo, limpio el anterior (rango de bucle, índice de playlist, título activo) para evitar colisiones entre la vista previa de un segmento y la reproducción del audio completo o la playlist."

**Límite honesto:** "Actualmente los modos están implícitos en strings (`currentPlayingTitle`). Si añadiera más modos (por ejemplo, reproducción aleatoria o modo ecualizador), migraría a un `enum` explícito para hacer los estados más seguros en tiempo de compilación."

---

## 4.3 Decisión técnica: Observador periódico de tiempo con AVPlayer (ticker de 0.05s)

**Qué se hizo:** Utilicé `AVPlayer.addPeriodicTimeObserver(forInterval: CMTime(seconds: 0.05, preferredTimescale: 600), queue: .main)` para actualizar `currentTime` 20 veces por segundo y detectar cuándo el reproductor alcanza el final del rango activo (`loopRange.end`) para ejecutar el bucle (loop) del segmento.

**Por qué:** Necesitaba que la UI reflejara la posición actual de reproducción con fluidez (playhead moviéndose suavemente) y que el bucle del segmento se activara justo al finalizar el rango, sin depender de callbacks de finalización de `AVPlayer` que no son precisos para rangos intermedios.

**Evidencia en el código:**
- `ListenLoop/AudioWaveformManager.swift:389` → `timeObserverToken = player?.addPeriodicTimeObserver(forInterval: interval, queue: .main) { ... }`
- `ListenLoop/AudioWaveformManager.swift:395-423` → Lógica de bucle: si `current >= loopRange.end`, se vuelve a `loopRange.start` y se incrementa `currentLoopCount` según `selectedRepeatOption`.

**Qué decir en la entrevista:** "Elegí un observador periódico de 0.05s en el hilo principal para actualizar la posición del playhead y detectar el fin del segmento. Esto permite que el bucle sea preciso y que la UI se vea fluida sin saltos visuales."

**Límite honesto:** "El ticker corre continuamente aunque la reproducción esté pausada (solo no actualiza `currentTime`). Para ahorrar energía, podría cancelar el observador cuando no hay fase activa y recrearlo al iniciar, aunque eso añade complejidad de ciclo de vida."

---

## 4.4 Decisión técnica: Persistencia con UserDefaults + copia de archivos a Documents del sandbox

**Qué se hizo:** Los archivos de audio importados se copian a la carpeta `Documents` del sandbox mediante `copyToDocumentsDirectory` (usando `startAccessingSecurityScopedResource` para acceder al archivo seleccionado). Los metadatos (lista de audios, segmentos por archivo, última sesión, caché de muestras de onda) se guardan en `UserDefaults` mediante `JSONEncoder`/`JSONDecoder` con claves fijas (`SavedAudiosListKey`, `ListenLoop_Segments_<fileName>`, etc.).

**Por qué:** `URL` de archivos seleccionados desde el File Importer son temporales y expiran. Copiarlos a `Documents` garantiza que permanezcan accesibles entre lanzamientos de la app. `UserDefaults` es suficiente para metadatos ligeros sin necesidad de una base de datos externa como Core Data o SQLite.

**Evidencia en el código:**
- `ListenLoop/AudioWaveformManager.swift:117` → `url.startAccessingSecurityScopedResource()` y `defer { url.stopAccessingSecurityScopedResource() }`
- `ListenLoop/AudioWaveformManager.swift:606-620` → `copyToDocumentsDirectory(fileURL:)`
- `ListenLoop/AudioWaveformManager.swift:760-771` → `saveAudiosToUserDefaults()` y `loadSavedAudiosList()`
- `ListenLoop/AudioWaveformManager.swift:550-566` → `saveSegments()` y `loadSegments(for:)`

**Qué decir en la entrevista:** "Decidí copiar los archivos importados a la carpeta Documents del sandbox porque las URLs del File Importer son temporales. Para los metadatos usé UserDefaults con Codable, lo que evita añadir una dependencia de base de datos para un volumen de datos pequeño."

**Límite honesto:** "UserDefaults no es adecuado para grandes volúmenes de datos ni para consultas complejas. Si el usuario importara cientos de audios con miles de segmentos cada uno, migraría a Core Data o SwiftData para mejorar el rendimiento y la integridad de los datos."

---

## 4.5 Decisión técnica: Desactivación del gesto de volver atrás (disableSwipeToBack)

**Qué se hace:** Implementé `disableSwipeToBack()` mediante un `UIViewControllerRepresentable` que accede al `interactivePopGestureRecognizer` del `UINavigationController` y lo desactiva mientras el usuario está en la vista de detalle (`AudioDetailView`).

**Por qué:** Si el usuario hace el gesto de "deslizar para volver atrás" mientras hay una reproducción activa, saldría de la vista de detalle y se detendría la reproducción de forma abrupta, rompiendo la experiencia. Desactivar el gesto evita que salga accidentalmente mientras escucha un segmento en bucle.

**Evidencia en el código:**
- `ListenLoop/AudioDetailView.swift:205` → `.disableSwipeToBack()`
- `ListenLoop/AudioDetailView.swift:482-499` → `extension View { func disableSwipeToBack() -> some View }` y `InteractivePopGestureDisabler`

**Qué decir en la entrevista:** "Desactivé el gesto de volver atrás en la vista de detalle para evitar que el usuario salga accidentalmente mientras hay una reproducción activa. Es un detalle de UX pequeño pero importante para una app centrada en la repetición de audio."

**Límite honesto:** "Esta solución accede al controlador de navegación subyacente de UIKit desde SwiftUI, lo que acopla la vista a la implementación de navegación de iOS. Si Apple cambia el comportamiento de `interactivePopGestureRecognizer` en futuras versiones de iOS, podría necesitar ajuste."

---

## 4.6 Decisión técnica: Onda de forma interactiva con GeometryReader y muestreo de audio

**Qué se hace:** La vista `InteractiveWaveformView` renderiza hasta 100 barras de amplitud obtenidas de `processAudioSamples` (que lee el archivo con `AVAudioFile` y `AVAudioPCMBuffer` y calcula el valor máximo por barra). Usa `GeometryReader` para posicionar dos handles (inicio y fin del segmento) y un playhead, convirtiendo coordenadas de pantalla a tiempos de audio mediante proporción del ancho.

**Por qué:** El usuario necesita seleccionar un tramo preciso del audio visualmente. Mostrar la onda permite ver dónde hay sonido y dónde hay silencio, y los handles permiten arrastrar para ajustar el inicio y el fin del segmento con precisión.

**Evidencia en el código:**
- `ListenLoop/AudioWaveformManager.swift:575-603` → `processAudioSamples(from:desiredBarCount:)`
- `ListenLoop/AudioDetailView.swift:367-460` → `InteractiveWaveformView` con `GeometryReader`, handles y gestos de arrastre

**Qué decir en la entrevista:** "Implementé una onda de forma interactiva que muestre el audio en 100 barras y permita al usuario arrastrar dos handles para definir el inicio y fin del segmento. La conversión entre coordenadas de pantalla y tiempos de audio se hace mediante proporción del ancho de la vista."

**Límite honesto:** "El muestreo con 100 barras es una aproximación. Para archivos de audio muy largos, la precisión por barra disminuye. En el futuro podría aumentar `desiredBarCount` dinámicamente según la duración del archivo o usar un formato de onda precalculado más denso."

---

# 5. PREGUNTAS TÉCNICAS

## 1. ¿Cómo se sincroniza el estado de reproducción entre las vistas de la app?

**Respuesta recomendada:**
Todo el estado de reproducción vive en una sola instancia de `AudioWaveformManager`, una clase `@MainActor` y `ObservableObject`. Se crea como `@StateObject` en `ContentView` y se inyecta a `AudioDetailView` mediante `.environmentObject(audioManager)`. Cualquier cambio publicado (`@Published`) en el manager (por ejemplo, `isPlaying`, `currentTime`, `segments`, `savedAudios`) se refleja automáticamente en todas las vistas que lo consumen, sin necesidad de pasar el manager por inicializador.

**Evidencia:**
- `ListenLoop/ContentView.swift:10` → `@StateObject private var audioManager = AudioWaveformManager()`
- `ListenLoop/AudioDetailView.swift:10` → `@EnvironmentObject private var audioManager: AudioWaveformManager`
- `ListenLoop/AudioWaveformManager.swift:38` → `@MainActor class AudioWaveformManager: ObservableObject`

**Límite honesto que puedes mencionar:**
"El estado centralizado acopla fuertemente las vistas al manager. Si el proyecto creciera, evaluaría separar el estado en contenedores por dominio (por ejemplo, un `AudioPlayerManager` separado de un `WaveformManager`) para facilitar pruebas unitarias y reducir el acopamiento."

---

## 2. ¿Cómo funciona el bucle (loop) de un segmento de audio?

**Respuesta recomendada:**
Utilizo un observador periódico de `AVPlayer` cada 0.05s (`addPeriodicTimeObserver`) que actualiza `currentTime` en el hilo principal. Cuando `currentTime` alcanza `loopRange.end` (el fin del segmento activo), el reproductor salta de vuelta a `loopRange.start` y se incrementa `currentLoopCount`. Según `selectedRepeatOption` (`.count(n)` o `.infinite`), se repite el segmento el número de veces configurado o de forma infinita. Antes de activar un modo de reproducción, se limpia el modo anterior (`activeLoopRange`, `currentPlayingTitle`, `isPlaylistMode`) para evitar colisiones entre vista previa, audio completo y playlist.

**Evidencia:**
- `ListenLoop/AudioWaveformManager.swift:389` → `timeObserverToken = player?.addPeriodicTimeObserver(forInterval: interval, queue: .main) { ... }`
- `ListenLoop/AudioWaveformManager.swift:395-423` → Lógica de bucle: si `current >= loopRange.end`, se vuelve a `loopRange.start` y se gestiona `currentLoopCount` según `selectedRepeatOption`.
- `ListenLoop/AudioWaveformManager.swift:217-218`, `257-258`, `304` → Gestión de `activeLoopRange` y `currentPlayingTitle` por modo de reproducción.

**Límite honesto que puedes mencionar:**
"El ticker corre continuamente aunque la reproducción esté pausada (solo no actualiza `currentTime`). Para ahorrar energía, podría cancelar el observador cuando no hay fase activa y recrearlo al iniciar, aunque eso añade complejidad de ciclo de vida."

---

## 3. ¿Cómo se persisten los audios y segmentos entre lanzamientos de la app?

**Respuesta recomendada:**
Los archivos de audio importados se copian físicamente a la carpeta `Documents` del sandbox mediante `copyToDocumentsDirectory`, usando `startAccessingSecurityScopedResource` para acceder al archivo seleccionado desde el File Importer. Los metadatos (lista de audios guardados, segmentos por archivo, última sesión y caché de muestras de onda) se persisten en `UserDefaults` mediante `JSONEncoder`/`JSONDecoder` con claves fijas (`SavedAudiosListKey`, `ListenLoop_Segments_<fileName>`, etc.). Al iniciar la app, `loadLastSession()` y `loadSavedAudiosList()` recuperan el estado previo.

**Evidencia:**
- `ListenLoop/AudioWaveformManager.swift:117` → `url.startAccessingSecurityScopedResource()` y `defer { url.stopAccessingSecurityScopedResource() }`
- `ListenLoop/AudioWaveformManager.swift:606-620` → `copyToDocumentsDirectory(fileURL:)`
- `ListenLoop/AudioWaveformManager.swift:760-771` → `saveAudiosToUserDefaults()` y `loadSavedAudiosList()`
- `ListenLoop/AudioWaveformManager.swift:550-566` → `saveSegments()` y `loadSegments(for:)`

**Mejora que podrías proponer:**
"UserDefaults no es adecuado para grandes volúmenes de datos ni para consultas complejas. Si el usuario importara cientos de audios con miles de segmentos cada uno, migraría a Core Data o SwiftData para mejorar el rendimiento y la integridad de los datos."

---

## 4. ¿Cómo se maneja la reproducción en segundo plano y desde la pantalla de bloqueo?

**Respuesta recomendada:**
Declaro `UIBackgroundModes = audio` en `Info.plist` para que el audio continúe sonando cuando la app está en segundo plano o la pantalla está apagada. Además, configuro `MPRemoteCommandCenter` para manejar comandos de play, pausa, siguiente pista y anterior pista desde la pantalla de bloqueo y el centro de control, y uso `MPNowPlayingInfoCenter` para publicar metadatos de reproducción (título, artista, tiempo transcurrido, duración, velocidad de reproducción). También declaro `UIFileSharingEnabled = true` para acceder a los archivos de audio desde iTunes/Finder al conectar el dispositivo.

**Evidencia:**
- `ListenLoop/Info.plist:5-8` → `UIBackgroundModes = audio`
- `ListenLoop/Info.plist:9-10` → `UIFileSharingEnabled = true`
- `ListenLoop/AudioWaveformManager.swift:436-492` → `setupRemoteCommandCenter()` con `playCommand`, `pauseCommand`, `togglePlayPauseCommand`, `nextTrackCommand`, `previousTrackCommand`
- `ListenLoop/AudioWaveformManager.swift:494-508` → `updateNowPlayingInfo(title:startTime:duration:)`

**Límite honesto que puedes mencionar:**
"Los controles remotos y la reproducción en segundo plano se validan mejor en dispositivo físico, ya que en simulador no siempre se comportan igual. Además, si el usuario niega permisos o el sistema mata la app por falta de memoria, la sesión de audio puede interrumpirse."

---

## 5. ¿Por qué desactivaste el gesto de volver atrás en la vista de detalle?

**Respuesta recomendada:**
Implementé `disableSwipeToBack()` mediante un `UIViewControllerRepresentable` que accede al `interactivePopGestureRecognizer` del `UINavigationController` y lo desactiva mientras el usuario está en `AudioDetailView`. Esto evita que el usuario salga accidentalmente de la vista de detalle mediante el gesto de deslizar para atrás mientras hay una reproducción activa, lo que detendría el audio de forma abrupta y rompería la experiencia de bucle.

**Evidencia:**
- `ListenLoop/AudioDetailView.swift:205` → `.disableSwipeToBack()`
- `ListenLoop/AudioDetailView.swift:482-499` → `extension View { func disableSwipeToBack() -> some View }` y `InteractivePopGestureDisabler`

**Límite honesto que puedes mencionar:**
"Esta solución accede al controlador de navegación subyacente de UIKit desde SwiftUI, lo que acopla la vista a la implementación de navegación de iOS. Si Apple cambia el comportamiento de `interactivePopGestureRecognizer` en futuras versiones de iOS, podría necesitar ajuste."

---

## 6. ¿Cómo se renderiza la onda de forma y cuál es su limitación?

**Respuesta recomendada:**
La vista `InteractiveWaveformView` renderiza hasta 100 barras de amplitud obtenidas de `processAudioSamples`, que lee el archivo con `AVAudioFile` y `AVAudioPCMBuffer` y calcula el valor máximo absoluto por barra. Usa `GeometryReader` para posicionar dos handles (inicio y fin del segmento) y un playhead buscador, convirtiendo coordenadas de pantalla a tiempos de audio mediante proporción del ancho de la vista. Los handles son arrastrables mediante `DragGesture` y actualizan `segmentStart` y `segmentEnd` en tiempo real.

**Evidencia:**
- `ListenLoop/AudioWaveformManager.swift:575-603` → `processAudioSamples(from:desiredBarCount:)`
- `ListenLoop/AudioDetailView.swift:367-460` → `InteractiveWaveformView` con `GeometryReader`, handles y gestos de arrastre

**Límite honesto que puedes mencionar:**
"El muestreo con 100 barras es una aproximación. Para archivos de audio muy largos, la precisión por barra disminuye. En el futuro podría aumentar `desiredBarCount` dinámicamente según la duración del archivo o usar un formato de onda precalculado más denso."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol en el proyecto

En **ListenLoop** fui el **único desarrollador** del proyecto, responsable de todo el ciclo de vida de la aplicación:

- **Diseño y arquitectura**: Definí la estructura de la app en SwiftUI, la separación de capas (presentación, estado central, modelos, persistencia) y la elección de `AVFoundation` como motor de reproducción.
- **Desarrollo de la UI**: Construí las vistas principales (`ContentView`, `AudioDetailView`, `AudioListView`) y componentes interactivos (`InteractiveWaveformView`, `HandleView`) con SwiftUI, navegación mediante `NavigationStack` y `.environmentObject`.
- **Motor de audio**: Implementé la clase `AudioWaveformManager` (`@MainActor`, `ObservableObject`) que gestiona `AVPlayer`, el observador periódico de tiempo, la máquina de estados de reproducción (vista previa, audio completo, playlist de segmentos), el muestreo de la onda de forma y los controles remotos (`MPRemoteCommandCenter`).
- **Persistencia y sandbox**: Configure el copiado de archivos importados a la carpeta `Documents` del sandbox y la persistencia de metadatos en `UserDefaults` mediante `JSONEncoder`/`JSONDecoder`.
- **Configuración de proyecto**: Ajusté `Info.plist` (`UIBackgroundModes = audio`, `UIFileSharingEnabled = true`), el target de Xcode y los activos visuales (`Assets.xcassets`).
- **Pruebas y validación**: Verifiqué el funcionamiento en simulador y dispositivo real, prestando especial atención a la reproducción en segundo plano, la pantalla de bloqueo y la recuperación de sesiones al reiniciar la app.

## Aprendizajes clave

### 1. Estado centralizado y `@MainActor`
Aprendí que centralizar el estado en un solo `ObservableObject` anotado con `@MainActor` simplifica mucho la reactividad de SwiftUI, pero acopla las vistas al manager. Para proyectos más grandes, separaría el estado en contenedores por dominio para facilitar pruebas unitarias.

### 2. Manejo de audio con AVFoundation
Comprendí que `AVPlayer` no ofrece callbacks precisos para rangos intermedios de bucle, por lo que un observador periódico (0.05s) es necesario para sincronizar la UI y detectar el fin de un segmento. También aprendí la diferencia entre `AVAudioFile` (para lectura de muestras) y `AVPlayer` (para reproducción).

### 3. Persistencia en el sandbox de iOS
Descubrí que las URLs obtenidas del `File Importer` son temporales y expiran, por lo que es obligatorio copiar los archivos a la carpeta `Documents` del sandbox usando `startAccessingSecurityScopedResource`. Para metadatos ligeros, `UserDefaults` con `Codable` es suficiente y evita añadir una base de datos externa.

### 4. Experiencia de usuario en audio
Aprendí detalles de UX críticos para una app de audio: desactivar el gesto de volver atrás durante la reproducción (`disableSwipeToBack`), habilitar controles remotos de pantalla de bloqueo (`MPRemoteCommandCenter`) y declarar `UIBackgroundModes = audio` para que el sonido no se detenga en segundo plano.

### 5. Onda de forma interactiva
Comprendí que renderizar una onda de forma precisa requiere muestreo del archivo de audio (`AVAudioPCMBuffer`) y conversión entre coordenadas de pantalla y tiempos de audio mediante proporción. Con 100 barras hay una aproximación aceptable, pero para archivos muy largos la precisión por barra disminuye.

### 6. Navegación en SwiftUI
Aprendí a usar `NavigationStack` con `navigationDestination(for: SavedAudio.self)` para navegar tipado, y a inyectar dependencias mediante `.environmentObject` para evitar el *prop drilling* a través de la jerarquía de vistas.

### 7. Validación en dispositivo real
Confirmé que funcionalidades como la reproducción en segundo plano, la pantalla de bloqueo y el acceso a archivos del sandbox solo se validan correctamente en hardware físico; el simulador no reproduce fielmente estos comportamientos.

---