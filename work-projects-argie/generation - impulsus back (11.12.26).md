# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

## a. ¿Qué es? ¿Qué hace? ¿Para qué sirve este proyecto?

**Impulsus** es el backend de un planificador de tareas (task manager / tablero kanban ligero). Está construido con **Spring Boot 3.5**, **Java 21**, bajo una **arquitectura hexagonal (puertos y adaptadores)**, con **JPA + Spring Data** sobre **MySQL 8.0**, y un **frontend estático** que se comunica con la API a través de **CORS**.

### Qué hace (funcionalidad)

Ofrece una API REST bajo el prefijo `/api` que permite:

| Recurso | Operaciones |
|---|---|
| **Tareas** (`/api/tasks`) | Listar (con filtro opcional por estado), obtener detalle, crear, actualizar completa (incluye reasignar/quitar responsable), eliminar |
| **Comentarios** (`/api/tasks/{id}/comments`) | Agregar, editar, eliminar |
| **Usuarios/equipo** (`/api/users`) | Listar usuarios (para sidebar y selector de responsable) |
| **Categorías** (`/api/categories`) | Listar 8 categorías fijas |
| **Estados** (`/api/statuses`) | Listar 6 estados de tarea |
| **Métricas** (`/api/metrics`) | Conteo de tareas por estado |

Cada tarea tiene: título, descripción, fecha de vencimiento (`dd/MM/yyyy`), estado, categoría, tags (JSON), responsable asignado (nombre + avatar), fecha de creación/actualización y lista de comentarios.

### Para qué sirve

Sirve como el motor de persistencia y lógica de negocio de una aplicación de gestión de tareas donde un equipo puede:
- Crear y organizar tareas con fechas, categorías y etiquetas.
- Asignar responsables a cada tarea.
- Mover tareas entre estados (kanban).
- Comentar en cada tarjeta.
- Ver métricas agregadas por estado.
- Mantener los datos persistidos en MySQL (sobreviven reinicios del backend).

---

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

**La falta de una herramienta ligera, autogestionable y sin barreras de entrada para organizar el trabajo de equipos pequeños.**

En el día a día de equipos de desarrollo, bootcamps, squads académicos o pequeños grupos de trabajo surge una necesidad recurrente: tener un lugar centralizado donde registrar qué debe hacerse, quién es el responsable, en qué estado está cada tarea y permitir discusión puntual por tarea (comentarios), sin depender de herramientas pesadas, de pago o con autenticación compleja.

Impulsus cubre ese vacío ofreciendo:
- Un **tablero kanban funcional** (lista de tareas por estado).
- **Asignación de responsables** visible en cada tarjeta.
- **Comentarios por tarea** para trazabilidad.
- **Métricas** simples para seguimiento de avance.
- **Persistencia real** en MySQL (no se pierde nada al reiniciar).

### ¿Es un problema real en el mercado?

**Sí.** La gestión de tareas y proyectos es uno de los problemas más extendidos en el mercado del software y el trabajo colaborativo:

1. **Herramientas existentes son complejas y costosas**: Jira, Trello, Asana, Monday, ClickUp, etc., tienen curvas de aprendizaje pronunciadas, planes de pago por usuario y requieren registro de cuentas.
2. **Equipos pequeños y bootcamps académicos** necesitan algo inmediato, sin autenticación, sin tarjeta de crédito y desplegable localmente o en un contenedor.
3. **Falta de alternativas ligeras autohospedables** con API REST lista para conectar un frontend propio.

Impulsus nace como respuesta a esa necesidad: un backend listo para conectar a cualquier frontend estático, desplegable con Docker/Podman + MySQL, sin licencias y sin autenticación (esta última planeada para fases futuras). Es una solución real, tangible y de bajo costo para la organización de tareas de equipos reducidos.

---

## c. Estructura, arquitectura y entorno de ejecución

### Estructura del proyecto (`src/main/java/com/impulsus`)

```
com.impulsus
├── ImpulsusApplication.java              # Clase principal Spring Boot
├── domain                                # Capa de dominio (pura, sin Spring ni JPA)
│   ├── model/
│   │   ├── Task.java                     # Entidad de negocio de tarea
│   │   ├── User.java                     # Entidad de negocio de usuario
│   │   ├── Comment.java                  # Entidad de negocio de comentario
│   │   ├── TaskStatus.java               # Enum de estados (6 valores)
│   │   ├── Category.java                 # Categoría de tarea
│   │   └── Role.java                     # Rol de usuario
│   └── exception/
│       ├── TaskNotFoundException.java
│       ├── UserNotFoundException.java
│       └── CommentNotFoundException.java
├── application                           # Capa de aplicación (casos de uso y puertos)
│   ├── service/
│   │   ├── TaskService.java
│   │   ├── CommentService.java
│   │   └── UserService.java
│   ├── port/in/                          # Puertos de entrada (casos de uso)
│   │   ├── TaskUseCase.java
│   │   ├── CommentUseCase.java
│   │   └── UserUseCase.java
│   └── port/out/                         # Puertos de salida (repositorios)
│       ├── TaskRepositoryPort.java
│       ├── UserRepositoryPort.java
│       └── CommentRepositoryPort.java
├── infrastructure                        # Capa de infraestructura (adaptadores)
│   ├── web/
│   │   ├── TaskController.java
│   │   ├── CommentController.java
│   │   ├── UserController.java
│   │   ├── CategoryController.java
│   │   ├── StatusController.java
│   │   └── MetricsController.java
│   │   ├── dto/                          # Objetos de transferencia (camelCase)
│   │   ├── GlobalExceptionHandler.java   # Manejo centralizado de errores
│   │   ├── WebConfig.java                # Configuración CORS
│   │   ├── StatusCatalog.java            # Catálogo de estados
│   │   ├── CategoryCatalog.java          # Catálogo de categorías
│   │   └── DueDateFormatter.java         # Formato de fecha dd/MM/yyyy
│   └── persistence/                      # Adaptadores de persistencia JPA
│       ├── TaskEntity.java
│   |   ├── UserEntity.java
│   │   ├── CommentEntity.java
│   │   ├── SpringDataTaskRepository.java
│   │   ├── SpringDataUserRepository.java
│   │   ├── SpringDataCommentRepository.java
│   │   ├── TaskPersistenceAdapter.java
│   │   ├── UserPersistenceAdapter.java
│   │   └── CommentPersistenceAdapter.java
└── resources/
    ├── application.properties            # Configuración Spring Boot
    ├── schema.sql                        # Esquema MySQL (usuarios, tareas, comentarios)
    └── data.sql                          # Datos semilla (usuario Argie Rincon, ADMIN)
```

### Arquitectura: Hexagonal (Puertos y Adaptadores)

El proyecto sigue **arquitectura hexagonal**, donde el **dominio no depende de Spring ni de JPA**:

1. **Domain** (`com.impulsus.domain`): Contiene el modelo de negocio puro (`Task`, `User`, `Comment`, `TaskStatus`, `Category`) y excepciones de dominio. No tiene dependencias de Spring ni de JPA. Aquí viven las reglas de negocio y validaciones (título no en blanco, descripción no en blanco, estado no nulo, etc.).

2. **Application** (`com.impulsus.application`): Define los **puertos de entrada** (interfaces de casos de uso: `TaskUseCase`, `CommentUseCase`, `UserUseCase`) y los **puertos de salida** (interfaces de repositorios: `TaskRepositoryPort`, etc.). Contiene los servicios de aplicación (`@Service`, `@Transactional`) que orquestan los casos de uso.

3. **Infrastructure** (`com.impulsus.infrastructure`): Contiene los adaptadores:
   - **Web**: Controladores REST (`@RestController`), DTOs, manejo global de errores, configuración CORS, catálogos de estados/categorías y formateador de fechas.
   - **Persistencia**: Entidades JPA, repositorios Spring Data y adaptadores que traducen entre entidades JPA y el modelo de dominio (`TaskPersistenceAdapter`, `UserPersistenceAdapter`, `CommentPersistenceAdapter`).

**Flujo de datos:**
```
Frontend (fetch, CORS)
    ↓ HTTP GET/POST/PUT/DELETE
Backend Controller (@RestController, /api/*)
    ↓ Service (@Service, @Transactional)
    ↓ Repository Port (interfaz de salida)
    ↓ Persistence Adapter (JPA + Spring Data)
    ↓ SQL
MySQL (InnoDB)
    ↑ resultado vuelve por el mismo camino
Respuesta JSON (camelCase) → Frontend
```

### Entorno de ejecución

| Componente | Versión / Detalle |
|---|---|
| Lenguaje | Java 21 |
| Framework | Spring Boot 3.5.16 |
| Gestor de dependencias | Maven 3.x (`pom.xml`) |
| Base de datos | MySQL 8.0 (Docker o Podman) |
| Puerto del backend | `8080` (`server.port=8080`) |
| Puerto del frontend | `5500` (Python `http.server`) o `3000` (`npx serv`) |
| Inicialización BD | `schema.sql` + `data.sql` al arrancar (`spring.sql.init.mode=always`) |
| Usuario semilla | `Argie Rincon` (rol ADMIN, email `argie@impulsus.com`) |
| CORS | Habilitado para `http://127.0.0.1:5500`, `http://localhost:5500` y `http://localhost:3000` |

### Variables de entorno (`.env`)

Se debe copiar `.env.example` a `.env` en la carpeta del backend y ajustar las credenciales:

```
DB_NAME=impulsus
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_ROOT_PASSWORD=tu_password_root
DB_PORT=3306
DB_URL=jdbc:mysql://localhost:3306/impulsus?createDatabaseIfNotExist=true
```

### Cómo levantar el entorno

1. **MySQL** (Docker o Podman):
   ```bash
   docker run -d --name impulsus-mysql \
     -e MYSQL_ROOT_PASSWORD=${DB_ROOT_PASSWORD} \
     -e MYSQL_DATABASE=${DB_NAME} \
     -e MYSQL_USER=${DB_USER} \
     -e MYSQL_PASSWORD=${DB_PASSWORD} \
     -p 3306:3306 \
     mysql:8.0
   ```

2. **Backend** (desde `impulsus-backend/`):
   ```bash
   mvn spring-boot:run   # API en http://localhost:8080
   ```

3. **Frontend** (desde `impulsus-frontend/src/`):
   ```bash
   python3 -m http.server 5500 --bind 127.0.0.1
   # Abrir http://127.0.0.1:5500/
   ```

### Pruebas

```bash
mvn test          # Pruebas con H2 (no requieren MySQL)
mvn -Dtest=MySqlPersistenceTest test  # Prueba contra MySQL real (Testcontainers, requiere Docker/Podman)
```

### Pendiente a propósito

Autenticación, JWT, roles y OAuth2 están planeados para fases posteriores. Actualmente el backend opera sin autenticación.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

Bienvenido/a al equipo de **Impulsus**. Esta guía resume lo más importante que debés saber para empezar a contribuir al backend del planificador de tareas.

---

## 1. Contexto rápido: ¿qué estamos construyendo?

Impulsus es el **backend de un planificador de tareas (tablero kanban ligero)**. Sirve una API REST bajo `/api` que un frontend estático consume a través de CORS. El stack es:

- **Java 21** + **Spring Boot 3.5.16**
- **Maven** como gestor de dependencias
- **MySQL 8.0** como base de datos (Docker o Podman)
- **Arquitectura hexagonal (puertos y adaptadores)**: el dominio no depende de Spring ni de JPA

La API expone recursos para tareas, comentarios, usuarios, categorías, estados y métricas.

---

## 2. Estructura del código (dónde tocar qué)

Todo vive bajo `src/main/java/com/impulsus`:

| Paquete | Qué contiene | Cuándo tocarlo |
|---|---|---|
| `domain/model` | `Task`, `User`, `Comment`, `TaskStatus`, `Category`, `Role` | Cuando cambie el modelo de negocio o las reglas de validación |
| `domain/exception` | Excepciones de dominio (`TaskNotFoundException`, etc.) | Cuando necesites lanzar un error de negocio |
| `application/port/in` | Casos de uso (`TaskUseCase`, `CommentUseCase`, `UserUseCase`) | Cuando definas una nueva operación de negocio |
| `application/port/out` | Puertos de salida (`TaskRepositoryPort`, etc.) | Cuando agregues una nueva operación de persistencia |
| `application/service` | Implementación de servicios (`TaskService`, etc.) | Cuando implementes la lógica de los casos de uso |
| `infrastructure/web` | Controladores REST, DTOs, `GlobalExceptionHandler`, `WebConfig` (CORS), catálogos, formateador de fechas | Cuando agregues/modifiques endpoints, DTOs o reglas CORS |
| `infrastructure/persistence` | Entidades JPA, repositorios Spring Data, adaptadores de persistencia | Cuando cambies el esquema o mapeo a BD |
| `resources/schema.sql` | Esquema SQL (`users`, `tasks`, `task_comments`) | Cuando modifiques tablas o columnas |
| `resources/data.sql` | Datos semilla (usuario `Argie Rincon`, ADMIN) | Cuando agregues usuarios de prueba iniciales |

**Regla de oro:** el paquete `domain` **no importa nada de Spring ni de JPA**. Los adaptadores de infraestructura traducen entre entidades JPA y el modelo de dominio.

---

## 3. Cómo levantar el entorno de desarrollo

### Paso 0: Requisitos
- Java 21+
- Maven 3.x
- Docker o Podman con MySQL 8.0
- Python 3 (para servir el frontend estático) o Node.js con `npx serv`

### Paso 1: Variables de entorno
Copia `.env.example` a `.env` en la carpeta `impulsus-backend/` y ajusta las credenciales:

```
DB_NAME=impulsus
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_ROOT_PASSWORD=tu_password_root
DB_PORT=3306
DB_URL=jdbc:mysql://localhost:3306/impulsus?createDatabaseIfNotExist=true
```

### Paso 2: Levantar MySQL
```bash
# Docker
docker run -d --name impulsus-mysql \
  -e MYSQL_ROOT_PASSWORD=${DB_ROOT_PASSWORD} \
  -e MYSQL_DATABASE=${DB_NAME} \
  -e MYSQL_USER=${DB_USER} \
  -e MYSQL_PASSWORD=${DB_PASSWORD} \
  -p 3306:3306 \
  mysql:8.0

# O Podman (si ya existe el contenedor del bootcamp)
podman start bc-generation-col
```

### Paso 3: Levantar el backend
```bash
cd impulsus-backend
mvn spring-boot:run   # API en http://localhost:8080
```

### Paso 4: Levantar el frontend
Desde `impulsus-frontend/src/`:
```bash
python3 -m http.server 5500 --bind 127.0.0.1
# Abrir http://127.0.0.1:5500/
```

El backend tiene CORS habilitado para `http://127.0.0.1:5500`, `http://localhost:5500` y `http://localhost:3000`.

---

## 4. Endpoints principales (base `/api`)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/tasks?status=` | Listar tareas, filtrado opcional por estado |
| GET | `/api/tasks/{id}` | Detalle de una tarea |
| POST | `/api/tasks` | Crear tarea |
| PUT | `/api/tasks/{id}` | Actualizar tarea completa (incluye reasignar responsable) |
| DELETE | `/api/tasks/{id}` | Eliminar tarea |
| POST | `/api/tasks/{id}/comments` | Agregar comentario |
| PUT | `/api/tasks/{id}/comments/{commentId}` | Editar comentario |
| DELETE | `/api/tasks/{id}/comments/{commentId}` | Eliminar comentario |
| GET | `/api/users` | Listar usuarios (sidebar y selector de responsable) |
| GET | `/api/categories` | 8 categorías fijas |
| GET | `/api/statuses` | 6 estados de tarea |
| GET | `/api/metrics` | Conteo de tareas por estado |

---

## 5. Cómo agregar una nueva funcionalidad (flujo típico)

1. **Define el caso de uso** en `application/port/in/*UseCase.java`.
2. **Define el puerto de salida** en `application/port/out/*RepositoryPort.java` si necesitás nueva persistencia.
3. **Implementa el servicio** en `application/service/*Service.java` con `@Service` y `@Transactional`.
4. **Crea/modifica el controlador** en `infrastructure/web/*Controller.java` con `@RestController` y mapeos `/api/...`.
5. **Crea los DTOs** en `infrastructure/web/dto/` (nombres en camelCase, respuesta JSON).
6. **Si hay cambios en BD**, actualiza `schema.sql` y, si corresponde, `data.sql`.
7. **Si hay nuevas entidades JPA**, créalas en `infrastructure/persistence/` y su repositorio Spring Data.
8. **Crea el adaptador de persistencia** que traduce entre entidad JPA y dominio.
9. **Agrega pruebas** en `src/test/java/com/impulsus/` (siguiendo el patrón de `*ApiTest.java`).
10. **Valida CORS** en `WebConfig.java` si el frontend cambia de origen/puerto.

---

## 6. Convenciones importantes

- **Fechas:** el formato de entrada/salida es `dd/MM/yyyy` (`DueDateFormatter`).
- **Validaciones de tareas:** `title` (9-150 caracteres), `description` (16-1000), `userId` requerido, comentario `text` no vacío y máximo 2000 caracteres.
- **Estados:** 6 valores en `TaskStatus` (`pending`, `in-progress`, `in-review`, `blocked`, `paused`, `done`).
- **DTOs:** usar `record` en Java con nombres camelCase para la respuesta JSON.
- **Manejo de errores:** `GlobalExceptionHandler` captura excepciones de dominio y devuelve `ErrorResponse`.
- **Sin autenticación todavía:** actualmente no hay JWT ni login. Está planeado para fases posteriores.

---

## 7. Cómo correr las pruebas

```bash
# Pruebas unitarias/integración con H2 (no necesitan MySQL)
mvn test

# Prueba de persistencia contra MySQL real (Testcontainers; requiere Docker/Podman)
mvn -Dtest=MySqlPersistenceTest test
```

---

## 8. Qué falta / roadmap próximo

- Autenticación, JWT, roles y OAuth2 (fases posteriores).
- Actualmente el backend opera sin login; cualquier request llega directamente.

---

## 9. Contacto y referencias

- Revisá `README.md` y `run-back-podman.md` para detalles operativos.
- El usuario semilla es `Argie Rincon` (rol ADMIN, `argie@impulsus.com`), cargado por `data.sql`.
- En caso de duda sobre arquitectura, la regla clave es: **dominio puro sin Spring; infraestructura traduce**.

---

# 3. DEFENSA TÉCNICA

Si tenés que defender este proyecto en una entrevista técnica de trabajo, acá tenés los argumentos clave organizados por ejes.

---

## 3.1. Pitch de ascensor (qué es, qué hace, para qué sirve en 30 segundos)

> **Impulsus es el backend de un planificador de tareas (tablero kanban ligero) construido con Java 21 y Spring Boot 3.5, bajo arquitectura hexagonal. Expone una API REST que permite crear, listar, actualizar y eliminar tareas, asignar responsables, agregar comentarios y consultar métricas por estado. Los datos persisten en MySQL 8.0 y un frontend estático se comunica mediante CORS. Está diseñado para equipos pequeños que necesitan una herramienta de gestión de tareas autogestionable, sin licencias, sin autenticación compleja y desplegable localmente con Docker o Podman.**

---

## 3.2. Qué hace (funcionalidad técnica)

- **Gestión completa de tareas:** CRUD de tareas con título, descripción, fecha de vencimiento (`dd/MM/yyyy`), estado, categoría, tags (JSON) y responsable asignado (nombre + avatar).
- **Tablero kanban:** listado de tareas filtrado por estado (`pending`, `in-progress`, `in-review`, `blocked`, `paused`, `done`).
- **Asignación de responsables:** cada tarea puede tener un usuario asignado, reasignarse o quitarse el responsable.
- **Comentarios por tarea:** agregar, editar y eliminar comentarios vinculados a una tarea.
- **Catálogos:** 8 categorías fijas y 6 estados de tarea disponibles por endpoint.
- **Métricas:** conteo de tareas agrupado por estado para dashboard.
- **Persistencia real:** esquema SQL (`users`, `tasks`, `task_comments`) ejecutado al arranque, con datos semilla (`Argie Rincon`, ADMIN).

---

## 3.3. Para qué sirve (valor de negocio)

Sirve como el motor de persistencia y lógica de negocio de una aplicación de gestión de equipos pequeños. Resuelve la necesidad de tener un lugar centralizado para:
- Saber qué hay que hacer, quién lo hace y en qué estado está cada tarea.
- Discutir puntualmente cada tarjeta mediante comentarios.
- Ver avance agregado por estado (métricas).
- Mantener los datos aunque se reinicie el backend (persistencia en MySQL).

Es útil para bootcamps, squads académicos, equipos de desarrollo pequeños o cualquier grupo que quiera un kanban propio sin depender de herramientas de pago (Jira, Trello, Asana, Monday) ni de autenticación compleja.

---

## 3.4. Stack tecnológico y por qué se eligió

| Capa | Tecnología | Justificación |
|---|---|---|
| Lenguaje | Java 21 | LTS moderna, records, pattern matching, mejor rendimiento y mantenibilidad |
| Framework | Spring Boot 3.5.16 | Estándar de la industria para APIs REST en Java, ecosistema maduro |
| Persistencia | JPA + Spring Data + MySQL 8.0 | Mapeo objeto-relacional, consultas simples, base de datos relacional robusta y gratuita |
| Arquitectura | Hexagonal (puertos y adaptadores) | Desacopla el dominio de frameworks; facilita pruebas, cambios de BD o de web sin tocar lógica de negocio |
| Pruebas | JUnit, H2, Testcontainers | Pruebas rápidas con H2 e integración real contra MySQL mediante contenedores |
| Frontend | Estático (Python `http.server` o `npx serv`) | Desacoplado del backend; se comunica por API REST + CORS |
| Contenedores | Docker / Podman | Despliegue sencillo y reproducible de MySQL y backend |

---

## 3.5. Decisiones de arquitectura que se pueden destacar en la entrevista

### Arquitectura hexagonal (puertos y adaptadores)

El proyecto separa claramente tres capas:

1. **Domain** (`com.impulsus.domain`): modelo de negocio puro (`Task`, `User`, `Comment`, `TaskStatus`, `Category`). **No depende de Spring ni de JPA.** Aquí viven las reglas de negocio y validaciones.
2. **Application** (`com.impulsus.application`): puertos de entrada (casos de uso) y de salida (repositorios), más servicios orquestadores (`@Service`, `@Transactional`).
3. **Infrastructure** (`com.impulsus.infrastructure`): adaptadores web (controladores, DTOs, CORS, manejo de errores) y de persistencia (entidades JPA, repositorios Spring Data, adaptadores que traducen entre entidad JPA y dominio).

**Ventaja:** el núcleo de negocio es independiente de frameworks. Si mañana se quiere cambiar MySQL por PostgreSQL, o exponer la API por GraphQL, solo se toca el adaptador de infraestructura, no el dominio.

### Flujo de datos

```
Frontend → Controller (@RestController, /api) → Service (@Service, @Transactional)
→ Repository Port → Persistence Adapter (JPA + Spring Data) → SQL → MySQL
```

Las respuestas van en JSON con nombres camelCase a través de DTOs (`record` de Java).

---

## 3.6. Trade-offs y qué se hizo a propósito (puntos para demostrar madurez técnica)

1. **Sin autenticación todavía:** no hay JWT, OAuth2 ni login. Está planeado para fases posteriores. Esto simplifica el onboarding y el uso local, pero es una limitación de seguridad que hay que declarar.
2. **Validaciones en el dominio:** las reglas de negocio (título 9-150 chars, descripción 16-1000, comentario no vacío, etc.) están en el modelo de dominio, no solo en la capa web. Esto las hace reutilizables y probables sin levantar Spring.
3. **`spring.sql.init` en lugar de Flyway:** se usa inicialización SQL directa (`schema.sql` + `data.sql`) para simplicidad en entornos de desarrollo y bootcamp. Flyway está en el `pom.xml` pero deshabilitado (`spring.flyway.enabled=false`).
4. **DTOs con `record`:** inmutables, concisos y ideales para transferir datos entre capas.
5. **Manejo centralizado de errores:** `GlobalExceptionHandler` captura excepciones de dominio y devuelve `ErrorResponse` consistente.
6. **CORS acotado:** solo se permiten los orígenes del frontend local (`5500`, `3000`), no wildcard `*`.

---

## 3.7. Pruebas y calidad

- **`mvn test`:** pruebas unitarias/de integración con H2 (rápidas, no necesitan MySQL).
- **`MySqlPersistenceTest`:** prueba de persistencia contra MySQL real usando Testcontainers; se salta si no hay Docker/Podman disponible.
- **Cobertura por capa:** `TaskApiTest`, `CommentApiTest`, `UserApiTest`, `CategoryApiTest`, `StatusApiTest`, `MetricsApiTest` y clase de soporte `ApiTestSupport`.

---

## 3.8. Resumen para la entrevista (talking points)

Si te preguntan "cuéntame de este proyecto", podés responder:

1. **Qué es:** backend de un planificador de tareas / kanban ligero con Java 21, Spring Boot 3.5 y MySQL 8.0.
2. **Qué hace:** API REST `/api` para tareas, comentarios, usuarios, categorías, estados y métricas, con frontend desacoplado por CORS.
3. **Para qué sirve:** organizar equipos pequeños sin herramientas de pago, con persistencia real y sin autenticación compleja.
4. **Arquitectura:** hexagonal, dominio puro sin Spring, adaptadores de infraestructura traducen entre JPA y dominio.
5. **Decisiones clave:** validaciones en dominio, DTOs `record`, manejo global de errores, CORS acotado, pruebas con H2 + Testcontainers.
6. **Qué falta:** autenticación JWT/OAuth2 (roadmap).

Esto demuestra que entendés no solo cómo escribir código, sino también **por qué se tomaron esas decisiones**, cuáles son los trade-offs y hacia dónde evoluciona el producto.

---

# 4. DECISIONES TÉCNICAS

A continuación, las decisiones técnicas clave que se tomaron al construir Impulsus, con el qué, el porqué, la evidencia en el código, qué decir en la entrevista y un límite honesto que demuestra madurez.

---

## 1. Decisión técnica: Arquitectura hexagonal (dominio puro sin Spring ni JPA)

**Qué se hizo:** El paquete `com.impulsus.domain` contiene el modelo de negocio (`Task`, `User`, `Comment`, `TaskStatus`, `Category`) y excepciones de dominio. No importa ninguna dependencia de Spring ni de JPA. Los adaptadores de infraestructura (`TaskPersistenceAdapter`, controladores, DTOs) traducen entre entidades JPA y el modelo de dominio.

**Por qué:** Desacoplar el núcleo de negocio de los frameworks. Así se puede probar la lógica de dominio sin levantar el contexto de Spring, y si mañana se cambia la base de datos o se expone otra API (GraphQL, CLI), solo se toca el adaptador de infraestructura, no el dominio.

**Evidencia en el código:**
- `src/main/java/com/impulsus/domain/model/Task.java`: validaciones y reglas de negocio puras, sin imports de Spring.
- `src/main/java/com/impulsus/infrastructure/persistence/TaskPersistenceAdapter.java`: traduce entre `TaskEntity` (JPA) y `Task` (dominio).

**Qué decir en la entrevista:**
"Apliqué arquitectura hexagonal para que el dominio sea independiente de frameworks. Las reglas de negocio viven en clases Java puras sin Spring, y los adaptadores de infraestructura se encargan de traducir hacia JPA y hacia la web. Eso hace el código más testeable y más fácil de mantener si cambiamos tecnología de persistencia."

**Límite honesto:**
"Esta capa extra de adaptadores añade un poco de código boilerplate (mapear entidad ↔ dominio en cada operación). Para un proyecto muy pequeño podría ser overkill, pero a medida que crece la lógica de negocio compensa por el desacoplamiento."

---

## 2. Decisión técnica: Validaciones de negocio en el dominio, no solo en la capa web

**Qué se hizo:** Las validaciones de `Task` (título 9-150 caracteres, descripción 16-1000) y de `Comment` (texto no vacío, máximo 2000 caracteres) están implementadas dentro de las clases de dominio mediante `IllegalArgumentException`.

**Por qué:** Las reglas de negocio quedan centralizadas y reutilizables. No dependen de anotaciones de Jakarta Validation en el controlador, así se aplican igual aunque la entrada venga de una API REST, un test unitario o un futuro CLI.

**Evidencia en el código:**
- `src/main/java/com/impulsus/domain/model/Task.java:28-33`: valida `title` y `description` no en blanco.
- `src/main/java/com/impulsus/domain/model/Comment.java:18-20`: valida `text` no en blanco.

**Qué decir en la entrevista:**
"Puse las validaciones en el dominio para que las reglas de negocio no vivan solo en el controlador. Así, si el mismo dato entra por la API o por un test, se valida igual y no se duplica lógica."

**Límite honesto:**
"Si necesitamos mensajes de error internacionalizados o distintos según el contexto (API web vs CLI), este enfoque simple se queda corto y habría que migrar a un objeto de resultado de validación más rico."

---

## 3. Decisión técnica: DTOs inmutables con Java records

**Qué se hizo:** Los objetos de transferencia en `infrastructure/web/dto/` son `record` de Java (por ejemplo `TaskResponse`, `CreateTaskRequest`, `CommentResponse`) con nombres en camelCase para la respuesta JSON.

**Por qué:** Los records son concisos, inmutables y ideales para llevar datos entre capas sin lógica de negocio. Reducen boilerplate comparado con clases tradicionales con getters/setters.

**Evidencia en el código:**
- `src/main/java/com/impulsus/infrastructure/web/dto/TaskResponse.java`: record con campos camelCase.
- `src/main/java/com/impulsus/infrastructure/web/dto/CreateTaskRequest.java`: record usado en `@RequestBody`.

**Qué decir en la entrevista:**
"Usé Java records para los DTO porque son inmutables y verbosos. Sirven solo para transferir datos entre la capa web y el dominio, sin lógica de negocio dentro."

**Límite honesto:**
"Los records no permiten campos mutables ni herencia. Si en el futuro necesito DTOs con lógica de mutación o jerarquías, tendría que volver a clases tradicionales."

---

## 4. Decisión técnica: Manejo centralizado de errores con GlobalExceptionHandler

**Qué se hizo:** Una clase `GlobalExceptionHandler` captura excepciones de dominio (`TaskNotFoundException`, `UserNotFoundException`, `CommentNotFoundException`) y devuelve `ErrorResponse` con código HTTP y mensaje consistente.

**Por qué:** Evita repetir bloques `try/catch` en cada controlador y garantiza que el cliente reciba siempre el mismo formato de error JSON.

**Evidencia en el código:**
- `src/main/java/com/impulsus/infrastructure/web/GlobalExceptionHandler.java`: `@RestControllerAdvice` que mapea excepciones a respuestas de error.

**Qué decir en la entrevista:**
"Centralicé el manejo de errores en un `@RestControllerAdvice` para que todos los controladores devuelvan errores con el mismo formato y sin duplicar lógica de `ResponseEntity.status(...)` en cada método."

**Límite honesto:**
"Si el proyecto crece y necesita distintos formatos de error según el cliente (web vs móvil vs API pública), este manejador único se quedaría corto y habría que segmentar por tipo de cliente."

---

## 5. Decisión técnica: Inicialización de BD con schema.sql + data.sql en lugar de Flyway

**Qué se hizo:** El backend ejecuta `schema.sql` y `data.sql` al arrancar (`spring.sql.init.mode=always`) para crear tablas e insertar el usuario semilla `Argie Rincon`. Flyway está en el `pom.xml` pero deshabilitado (`spring.flyway.enabled=false`).

**Por qué:** Simplicidad y rapidez en entornos de desarrollo y bootcamp. No hace falta configurar migraciones versionadas para un proyecto en etapa temprana con esquema estable.

**Evidencia en el código:**
- `src/main/resources/schema.sql`: crea tablas `users`, `tasks`, `task_comments`.
- `src/main/resources/data.sql`: inserta usuario semilla.
- `src/main/resources/application.properties:16-18`: habilita `spring.sql.init`.

**Qué decir en la entrevista:**
"Elegí inicializar la base de datos con scripts SQL directos al arranque porque es más simple que configurar Flyway en esta etapa temprana. Si el proyecto madura y necesita migraciones versionadas, se activa Flyway sin tocar el dominio."

**Límite honesto:**
"Este enfoque no gestiona migraciones automáticas en producción si el esquema cambia. Para un entorno real con múltiples despliegues, habría que activar Flyway o Liquibase para versionar los cambios de esquema."

---

## 6. Decisión técnica: CORS acotado a orígenes específicos (no wildcard)

**Qué se hizo:** `WebConfig.java` configura CORS solo para `http://127.0.0.1:5500`, `http://localhost:5500` y `http://localhost:3000`.

**Por qué:** Principio de menor privilegio. Solo el frontend local puede consumir la API, reduciendo la superficie de ataque en desarrollo.

**Evidencia en el código:**
- `src/main/java/com/impulsus/infrastructure/web/WebConfig.java`: registro de CORS con `allowedOrigins` explícitos.

**Qué decir en la entrevista:**
"Configuré CORS con orígenes explícitos en lugar de permitir cualquier origen (*). Así solo el frontend local puede llamar al backend, lo cual es más seguro en desarrollo."

**Límite honesto:**
"Si el frontend se despliega en varios dominios o subdominios, esta lista se vuelve difícil de mantener. En ese caso se podría usar un patrón de origen dinámico o una whitelist configurable por variable de entorno."

---

## 7. Decisión técnica: Catálogos de estados y categorías separados de los controladores

**Qué se hizo:** `StatusCatalog` y `CategoryCatalog` convierten claves de cadena (`pending`, `in-progress`, etc.) a enums/objetos, y los controladores los usan en lugar de hardcodear valores.

**Por qué:** Centraliza los valores válidos de estados y categorías. Si se añade un estado nuevo, solo se actualiza el catálogo, no cada controlador.

**Evidencia en el código:**
- `src/main/java/com/impulsus/infrastructure/web/StatusCatalog.java`
- `src/main/java/com/impulsus/infrastructure/web/CategoryCatalog.java`

**Qué decir en la entrevista:**
"Creé catálogos para estados y categorías para no hardcodear valores en los controladores. Si el negocio añade un nuevo estado, solo toca el catálogo."

**Límite honesto:**
"Mientras los catálogos estén en memoria como clases Java, cambiar sus valores requiere recompilación. Si el negocio necesita cambiar estados sin desplegar, habría que moverlos a base de datos o archivo de configuración."

---

## 8. Decisión técnica: Sin autenticación/JWT por ahora (planteado a propósito)

**Qué se hizo:** El backend opera sin login, sin JWT y sin roles. Está documentado como pendiente para fases posteriores.

**Por qué:** Simplifica el onboarding, el desarrollo local y el uso por parte de equipos pequeños que no necesitan autenticación compleja todavía. Se evita la complejidad de gestionar tokens, expiración y refresh tokens en una versión inicial.

**Evidencia en el código:**
- `src/main/resources/application.properties`: no hay configuración de Spring Security.
- `README.md` y `ONBOARDING.md`: sección "Pendiente a propósito".

**Qué decir en la entrevista:**
"Decidí no incluir autenticación en esta versión porque el foco es que equipos pequeños puedan usar el kanban sin barreras de entrada. JWT y OAuth2 están planeados para fases posteriores, cuando el producto necesite control de acceso por usuario."

**Límite honesto:**
"Sin autenticación, cualquier persona con acceso a la red puede crear, editar o eliminar tareas. Para producción real es un riesgo de seguridad que debe mitigarse con JWT, roles y OAuth2 antes de exponer el servicio."

---

## 9. Resumen rápido para la entrevista

Si te piden que expliques las decisiones técnicas del proyecto, podés decir:

1. **Arquitectura hexagonal** para que el dominio no dependa de Spring ni de JPA y sea testeable de forma aislada.
2. **Validaciones en el dominio** para centralizar reglas de negocio y no duplicarlas en el controlador.
3. **DTOs con records** para transferir datos de forma inmutable y concisa entre capas.
4. **Manejo centralizado de errores** con `@RestControllerAdvice` para respuestas de error consistentes.
5. **Inicialización SQL directa** (`schema.sql` + `data.sql`) por simplicidad en esta etapa, con opción de activar Flyway después.
6. **CORS acotado** a orígenes específicos por principio de menor privilegio.
7. **Catálogos de estados y categorías** para evitar valores hardcodeados en los controladores.
8. **Sin autenticación todavía**, por simplicidad inicial, con JWT/OAuth2 en el roadmap.

Cada decisión tiene un trade-off asumido y un camino de evolución si el proyecto crece. Eso demuestra que no solo escribí código, sino que tomé decisiones conscientes con sus pros y sus contras.

---

# 5. PREGUNTAS TÉCNICAS

A continuación, preguntas técnicas que te podrían hacer en una entrevista sobre Impulsus, con la respuesta recomendada, la evidencia en el código, un límite honesto y mejoras proponibles.

---

## 1. ¿Cómo está organizada la arquitectura del backend y por qué elegiste ese modelo?

**Respuesta recomendada:**
Usé arquitectura hexagonal (puertos y adaptadores). El dominio (`com.impulsus.domain`) es puro Java, sin Spring ni JPA, y contiene el modelo de negocio (`Task`, `User`, `Comment`) y sus reglas de validación. La capa de aplicación define los puertos de entrada (casos de uso) y de salida (repositorios). La infraestructura (`com.impulsus.infrastructure`) contiene los adaptadores: controladores REST, DTOs, entidades JPA, repositorios Spring Data y adaptadores que traducen entre entidad JPA y dominio. El motivo es desacoplar el núcleo de negocio de los frameworks, para que sea testeable sin levantar el contexto de Spring y sea fácil cambiar la base de datos o la API sin tocar el dominio.

**Evidencia:**
- `src/main/java/com/impulsus/domain/model/Task.java`: reglas de negocio puras, sin imports de Spring.
- `src/main/java/com/impulsus/application/port/in/TaskUseCase.java`: puerto de entrada (caso de uso).
- `src/main/java/com/impulsus/application/port/out/TaskRepositoryPort.java`: puerto de salida.
- `src/main/java/com/impulsus/infrastructure/persistence/TaskPersistenceAdapter.java`: adaptador que traduce `TaskEntity` ↔ `Task`.

**Límite honesto que puedes mencionar:**
"Esta capa extra de adaptadores añade boilerplate (mapear entidad ↔ dominio en cada operación). Para un proyecto muy pequeño podría ser overkill, pero compensa a medida que crece la lógica de negocio."

**Mejora que podrías proponer:**
"Si el proyecto crece mucho, podría agregar un módulo separado físicamente para el dominio, para hacer imposible que dependa de Spring por error."

---

## 2. ¿Cómo manejas las validaciones de negocio y dónde viven?

**Respuesta recomendada:**
Las validaciones de negocio viven en el dominio, no solo en la capa web. Por ejemplo, `Task` valida que `title` no esté en blanco y que `description` no esté en blanco; `Comment` valida que `text` no esté en blanco y tenga máximo 2000 caracteres. Se lanzan `IllegalArgumentException` desde el constructor o métodos del dominio. Así las reglas se aplican igual si la entrada viene de la API REST, de un test unitario o de un futuro CLI, sin duplicar lógica en el controlador.

**Evidencia:**
- `src/main/java/com/impulsus/domain/model/Task.java:28-33`: valida `title` y `description` no en blanco.
- `src/main/java/com/impulsus/domain/model/Comment.java:18-20`: valida `text` no en blanco.

**Límite honesto que puedes mencionar:**
"Si necesitamos mensajes de error internacionalizados o distintos según el contexto (API web vs CLI), este enfoque con excepciones se queda corto y habría que migrar a un objeto de resultado de validación más rico."

**Mejora que podrías proponer:**
"Crear un `ValidationResult` o usar `jakarta.validation` en el dominio con un validador independiente de Spring, para devolver mensajes estructurados al cliente."

---

## 3. ¿Cómo se manejan los errores en la API y qué formato devuelven?

**Respuesta recomendada:**
Uso `GlobalExceptionHandler` anotado con `@RestControllerAdvice` para capturar excepciones de dominio (`TaskNotFoundException`, `UserNotFoundException`, `CommentNotFoundException`) y devolver siempre `ErrorResponse` con código HTTP y mensaje consistente. Así evito repetir bloques `try/catch` en cada controlador y garantizo que el cliente reciba siempre el mismo formato de error JSON.

**Evidencia:**
- `src/main/java/com/impulsus/infrastructure/web/GlobalExceptionHandler.java`: `@RestControllerAdvice` que mapea excepciones a respuestas de error.
- `src/main/java/com/impulsus/infrastructure/web/dto/ErrorResponse.java`: DTO de respuesta de error.

**Límite honesto que puedes mencionar:**
"Si el proyecto crece y necesita distintos formatos de error según el cliente (web vs móvil vs API pública), este manejador único se quedaría corto y habría que segmentar por tipo de cliente."

**Mejora que podrías proponer:**
"Agregar identificadores de error (`errorCode`) y rastreo (`traceId`) en `ErrorResponse` para facilitar el debugging en producción."

---

## 4. ¿Cómo inicializas la base de datos y por qué no usas Flyway en producción?

**Respuesta recomendada:**
El backend ejecuta `schema.sql` y `data.sql` al arrancar (`spring.sql.init.mode=always`) para crear tablas (`users`, `tasks`, `task_comments`) e insertar el usuario semilla `Argie Rincon` (ADMIN). Flyway está en el `pom.xml` pero deshabilitado (`spring.flyway.enabled=false`). Elegí esta opción por simplicidad en desarrollo y bootcamp, con esquema estable en etapa temprana. Si el proyecto madura y necesita migraciones versionadas, se activa Flyway sin tocar el dominio.

**Evidencia:**
- `src/main/resources/schema.sql`: crea las tablas y claves foráneas.
- `src/main/resources/data.sql`: inserta usuario semilla.
- `src/main/resources/application.properties:16-18`: `spring.sql.init.enabled=true`, `spring.sql.init.mode=always`.

**Límite honesto que puedes mencionar:**
"Este enfoque no gestiona migraciones automáticas en producción si el esquema cambia. Para un entorno real con múltiples despliegues, habría que activar Flyway o Liquibase para versionar los cambios de esquema."

**Mejora que podrías proponer:**
"Activar Flyway con migraciones versionadas (`V1__init.sql`, `V2__add_column.sql`) para entornos de staging y producción."

---

## 5. ¿Cómo está configurado CORS y por qué no permites cualquier origen?

**Respuesta recomendada:**
`WebConfig.java` configura CORS solo para los orígenes del frontend local: `http://127.0.0.1:5500`, `http://localhost:5500` y `http://localhost:3000`. No uso wildcard `*` para seguir el principio de menor privilegio: solo el frontend local puede consumir la API, reduciendo la superficie de ataque en desarrollo.

**Evidencia:**
- `src/main/java/com/impulsus/infrastructure/web/WebConfig.java`: registro de CORS con `allowedOrigins` explícitos.

**Límite honesto que puedes mencionar:**
"Si el frontend se despliega en varios dominios o subdominios, esta lista se vuelve difícil de mantener. En ese caso se podría usar una whitelist configurable por variable de entorno o un patrón de origen dinámico validado."

**Mejora que podrías proponer:**
"Leer los orígenes permitidos de una variable de entorno (`ALLOWED_ORIGINS`) y separarlos por coma, para no hardcodear URLs en el código."

---

## 6. ¿Cómo se representa el formato de fecha y por qué elegiste `dd/MM/yyyy`?

**Respuesta recomendada:**
El formato de fecha de entrada y salida es `dd/MM/yyyy`, gestionado por `DueDateFormatter`. Al crear o actualizar una tarea, el controlador convierte el string recibido a `LocalDate` mediante este formateador antes de pasarlo al caso de uso. Al devolver la respuesta, el DTO expone la fecha en el mismo formato. Así el frontend y el backend tienen un contrato de fecha claro y consistente.

**Evidencia:**
- `src/main/java/com/impulsus/infrastructure/web/DueDateFormatter.java`: `parse` y `format` con `DateTimeFormatter.ofPattern("dd/MM/yyyy")`.
- `src/main/java/com/impulsus/infrastructure/web/TaskController.java:39-42`: usa `DueDateFormatter.format(request.dueDate())`.

**Límite honesto que puedes mencionar:**
"Este formato es amigable para usuarios hispanohablantes, pero no es ISO 8601. Si el frontend crece o se integra con otros sistemas, podría ser más estándar usar `yyyy-MM-dd` o ISO 8601 completo con zona horaria."

**Mejora que podrías proponer:**
"Soportar ambos formatos o migrar a ISO 8601 (`yyyy-MM-dd`) para alinearse con estándares web y evitar ambigüedades de zona horaria."

---

## 7. ¿Cómo se asigna y reasigna el responsable de una tarea?

**Respuesta recomendada:**
Cada tarea tiene un `userId` (FK a `users`), un `assigneeName` y un `assigneeSrc` (avatar). Al crear una tarea, el responsable puede ir vacío. Al actualizar, se puede cambiar el `userId` y se reasigna el nombre y avatar del nuevo usuario desde la tabla `users`. El adaptador de persistencia (`TaskPersistenceAdapter`) consulta al usuario para poblar `assigneeName` y `assigneeSrc` en el dominio.

**Evidencia:**
- `src/main/java/com/impulsus/domain/model/Task.java:62-67`: `reassignTo(Long userId, String assigneeName, String assigneeSrc)`.
- `src/main/java/com/impulsus/infrastructure/persistence/TaskPersistenceAdapter.java:67-83`: `toDomain` consulta `userRepository` para obtener nombre y avatar.

**Límite honesto que puedes mencionar:**
"Si se necesita historial de reasignaciones (quién fue responsable antes), el modelo actual solo guarda el responsable actual y no tendría trazabilidad de cambios pasados."

**Mejora que podrías proponer:**
"Agregar una tabla de historial de asignaciones (`task_assignment_history`) para auditar cambios de responsable a lo largo del tiempo."

---

## 8. ¿Qué pruebas tiene el proyecto y cómo las corres?

**Respuesta recomendada:**
Tengo pruebas unitarias y de integración con H2 (rápidas, no necesitan MySQL) que corren con `mvn test`. También tengo `MySqlPersistenceTest` contra MySQL real usando Testcontainers, que se salta si no hay Docker/Podman disponible y se ejecuta con `mvn -Dtest=MySqlPersistenceTest test`. Hay pruebas por capa: `TaskApiTest`, `CommentApiTest`, `UserApiTest`, `CategoryApiTest`, `StatusApiTest`, `MetricsApiTest`, más la clase de soporte `ApiTestSupport`.

**Evidencia:**
- `src/test/java/com/impulsus/TaskApiTest.java`, `CommentApiTest.java`, `UserApiTest.java`, etc.
- `src/test/java/com/impulsus/MySqlPersistenceTest.java`: Testcontainers con MySQL.
- `src/test/resources/application.properties`: configuración de H2 para pruebas.

**Límite honesto que puedes mencionar:**
"Las pruebas con H2 son rápidas pero no validan comportamiento específico de MySQL (tipos JSON, por ejemplo). La prueba contra MySQL real requiere Docker/Podman, lo que puede ser una barrera en entornos sin contenedores."

**Mejora que podrías proponer:**
"Agregar pruebas de contrato (consumer-driven contracts) entre el frontend y el backend para asegurar que los DTOs no rompan la integración."

---

## 9. ¿Qué falta por implementar y cuál es el roadmap próximo?

**Respuesta recomendada:**
Lo más importante que falta es autenticación: JWT, roles y OAuth2. Actualmente el backend opera sin login, cualquier request llega directamente. Está planeado para fases posteriores. También falta paginación en listados, pruebas de carga y despliegue automatizado (CI/CD).

**Evidencia:**
- `README.md` y `ONBOARDING.md`: sección "Pendiente a propósito".
- `src/main/resources/application.properties`: no hay configuración de Spring Security.

**Límite honesto que puedes mencionar:**
"Sin autenticación, cualquier persona con acceso a la red puede crear, editar o eliminar tareas. Para producción real es un riesgo de seguridad que debe mitigarse antes de exponer el servicio."

**Mejora que podrías proponer:**
"Integrar Spring Security con JWT y roles (ADMIN, USER), y proteger los endpoints según el rol del usuario autenticado."

---

## 10. Resumen rápido: qué responder si te preguntan "cuéntame de este proyecto"

> "Impulsus es el backend de un planificador de tareas (kanban ligero) con Java 21, Spring Boot 3.5 y MySQL 8.0. Usé arquitectura hexagonal para que el dominio sea independiente de frameworks, validaciones en el dominio, DTOs inmutables con records, manejo centralizado de errores y CORS acotado. Los datos persisten en MySQL con scripts SQL al arranque. Tiene pruebas con H2 y Testcontainers. Falta autenticación JWT, que está en el roadmap."

---

Fin del documento de onboarding.

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol en el proyecto

Fui el desarrollador responsable del backend de **Impulsus**, un planificador de tareas (kanban ligero). Mis responsabilidades abarcaron:

- **Diseño y arquitectura:** Definí la arquitectura hexagonal (puertos y adaptadores) para separar el dominio de los frameworks (Spring, JPA), asegurando que la lógica de negocio fuera independiente y testeable.
- **Capa de dominio:** Modelé las entidades de negocio (`Task`, `User`, `Comment`, `TaskStatus`, `Category`) y sus reglas de validación (título 9-150 caracteres, descripción 16-1000, comentario no vacío, estados válidos, etc.).
- **Capa de aplicación:** Implementé los casos de uso (`TaskUseCase`, `CommentUseCase`, `UserUseCase`) y los servicios de aplicación con `@Service` y `@Transactional`.
- **Capa de infraestructura:** Creé los controladores REST (`TaskController`, `CommentController`, `UserController`, etc.), los DTOs con Java `record`, el `GlobalExceptionHandler` para manejo centralizado de errores, la configuración CORS en `WebConfig`, los catálogos de estados y categorías, y el formateador de fechas `dd/MM/yyyy`.
- **Persistencia:** Diseñé el esquema SQL (`schema.sql`), las entidades JPA, los repositorios Spring Data y los adaptadores de persistencia que traducen entre entidad JPA y dominio.
- **Base de datos y datos semilla:** Configuré `schema.sql` y `data.sql` para inicializar MySQL al arranque, incluyendo el usuario semilla `Argie Rincon` (ADMIN).
- **Pruebas:** Escribí pruebas de API (`TaskApiTest`, `CommentApiTest`, `UserApiTest`, `CategoryApiTest`, `StatusApiTest`, `MetricsApiTest`) con H2 y una prueba de persistencia contra MySQL real con Testcontainers (`MySqlPersistenceTest`).
- **Documentación:** Escribí la documentación de onboarding, arquitectura y preparación para entrevistas técnicas (`ONBOARDING.md`).

En resumen: fui responsable del backend completo, desde el modelo de dominio hasta los endpoints REST, pasando por la persistencia, pruebas y documentación.

---

## Aprendizajes clave

### 1. Arquitectura hexagonal vale la pena
Separar el dominio de Spring y JPA me permitió probar la lógica de negocio sin levantar el contexto de Spring, y hacer cambios en la infraestructura sin tocar el dominio. Aprendí que el desacoplamiento inicial cuesta más código boilerplate, pero paga cuando el proyecto crece o necesitas cambiar tecnología.

### 2. Las validaciones pertenecen al dominio
Poner las reglas de negocio en clases puras de Java (sin anotaciones de Spring) las hace reutilizables y testeables de forma aislada. Si la misma validación necesita aplicarse desde un test, un CLI o la API, se aplica igual sin duplicar lógica.

### 3. Los DTOs inmutables con `record` reducen ruido
Usar Java `record` para transferir datos entre capas eliminó getters/setters innecesarios y dejó claro que esos objetos solo transportan información, sin lógica de negocio.

### 4. El manejo centralizado de errores evita repetición
Un `@RestControllerAdvice` (`GlobalExceptionHandler`) garantiza que todos los errores tengan el mismo formato JSON y evita repetir `try/catch` en cada controlador.

### 5. CORS no es opcional, es configuración de seguridad
Configurar orígenes explícitos en lugar de wildcard `*` es una buena práctica desde el desarrollo, aunque parezca un detalle menor. Aprendí a pensar en la superficie de ataque incluso en entornos locales.

### 6. Testcontainers vale el esfuerzo
Probar contra MySQL real con Testcontainers encontró problemas que H2 no detectaba (por ejemplo, comportamiento de tipos JSON y fechas). Aprendí que las pruebas rápidas con H2 son buenas para desarrollo, pero las pruebas de integración contra la BD real son necesarias antes de desplegar.

### 7. Documentar decisiones es parte del código
Escribir por qué se tomó cada decisión (arquitectura, validaciones, CORS, sin autenticación) ayuda a defender el proyecto en entrevistas y a que futuros integrantes entiendan el contexto sin tener que adivinar.

### 8. Reconocer lo que falta demuestra madurez
Admitir que el proyecto aún no tiene autenticación JWT, paginación ni CI/CD, y tener un roadmap claro, es más profesional que fingir que el producto está completo.

---