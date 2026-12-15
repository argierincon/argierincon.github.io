# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

---

## 1. ¿Qué es este proyecto? ¿Qué hace? ¿Para qué sirve?

**Fluffy Yarn Store** es una plataforma de comercio minorista basada en microservicios, construida con **Java 25**, **Spring Boot 4.1.1** y orquestada con **Docker Compose**. Expone una **API REST** que gestiona usuarios, roles, autenticación con JWT y catálogo de productos, con separación de bases de datos por dominio (bounded contexts).

### Propósito del proyecto

Sirve como el motor de backend de una tienda donde:

- Los clientes pueden **registrarse** e **iniciar sesión** de forma pública.
- Los administradores pueden **crear, editar, desactivar y listar usuarios y roles**.
- Cada usuario recibe un **JWT firmado** con sus roles, válido por 60 minutos, que autoriza el acceso a los endpoints protegidos.
- El catálogo de productos vive en su propio servicio (`commercial-service`) con verificación "en vivo" del rol ADMIN antes de operaciones de escritura.
- Existe una **puerta de entrada única** (`gateway-service`) que enruta el tráfico externo hacia los servicios internos.
- La configuración centralizada se administra mediante un **Config Server** (`config-server`) que lee de `config-repo/`.

### Servicios que componen la plataforma

| Servicio | Puerto | Base de datos | Responsabilidad |
|---|---|---|---|
| `auth-service` | 8081 | PostgreSQL 15 | Usuarios, roles, autenticación JWT, blocklist de tokens en Redis |
| `customer-service` | 8082 | MySQL 8 | Perfiles de clientes y lealtad |
| `commercial-service` | 8083 | MySQL 8 | Catálogo de productos, inventario, promociones |
| `gateway-service` | 8080 | — | API Gateway, único punto de entrada externo |
| `config-server` | 8888 | — | Configuración centralizada (Spring Cloud Config) |
| `mysql` | 3306 | — | Motor MySQL para customer y commercial |
| `postgres` | 5432 | — | Motor PostgreSQL para auth |
| `redis` | 6379 | — | Blocklist de tokens (logout/revocatión) |

---

## 2. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

La mayoría de las tiendas pequeñas y medianas enfrentan el mismo desafío al crecer: **tienen sistemas fragmentados** para atender clientes, gestionar usuarios y administrar productos, sin una capa de seguridad unificada que controle quién puede hacer qué. Específicamente, este proyecto resuelve:

1. **Control de acceso granular y diferenciado por rol.** No todos los usuarios autenticados deberían poder listar, crear o desactivar cuentas. La plataforma distingue `ADMIN`, `CUSTOMER`, `SELLER` y `WAREHOUSE`, y aplica doble capa de autorización (matchers de Spring Security + `@PreAuthorize`).

2. **Escalada de privilegios por registro público.** Un endpoint de registro abierto no debe permitir que un cliente se autoadjudique el rol `ADMIN`. Aquí el rol lo asigna el sistema (`CUSTOMER` fijo) y solo un `ADMIN` puede crear usuarios con otros roles.

3. **Tokens JWT con claims desactualizados.** Un token firmado es una "fotografía" del login. Si el rol cambia o la cuenta se deshabilita, el token sigue válido hasta expirar (60 min). El proyecto agrega una **segunda línea de defensa** en `commercial-service`: consulta a `auth-service` el rol vigente en la base de datos justo antes de cada operación de escritura (create/update/delete de productos).

4. **Falta de un punto de entrada único.** Sin un API Gateway, cada cliente debe conocer y llamar directamente a cada microservicio, lo que acopla al consumidor con la topología interna y expone superficies de ataque innecesarias.

5. **Configuración dispersa.** Cada servicio con su propio `application.properties` dificulta el despliegue en varios entornos. El Config Server centraliza propiedades por servicio y perfil (dev/prod).

### ¿Es un problema real en el mercado?

**Sí.** Es un problema real, frecuente y costoso:

- **Autenticación y autorización** son requisitos regulatorios y de seguridad en prácticamente toda aplicación que maneje datos de clientes o transacciones (PCI-DSS, GDPR, leyes locales de protección de datos).
- **RBAC (Role-Based Access Control)** es el estándar de facto para controlar permisos en aplicaciones empresariales y de retail.
- **API Gateways** son componentes esenciales en arquitecturas de microservicios en producción (gestionan enrutamiento, seguridad perimetral y observabilidad).
- **Revocación de sesiones y blocklist de tokens** es una necesidad operativa real: cuando un empleado deja la empresa o se sospecha de una credencial comprometida, se debe poder invalidar su acceso de inmediato, no esperar a que expire el JWT.

El proyecto cubre necesidades que cualquier negocio digital con más de un tipo de usuario (cliente, vendedor, bodega, administrador) debe resolver antes de poner en producción una tienda en línea.

---

## 3. Estructura, arquitectura y entorno de ejecución

### 3.1 Arquitectura de software

La plataforma sigue los principios de **arquitectura hexagonal (ports & adapters)** y **Domain-Driven Design (bounded contexts)**.

#### Por capa (dentro de cada servicio de identidad)

| Capa | Qué contiene | Dependencias |
|---|---|---|
| `domain` | Modelos de dominio (`User`, `Role`), enums (`RoleName`), excepciones de negocio | Cero dependencias de Spring ni JPA |
| `application` | Casos de uso (interfaces `*UseCase`), comandos (`*Command`), servicios, puertos de salida | Solo interfaces del dominio |
| `infrastructure` | Adaptadores de entrada (controllers, DTOs, mappers), adaptadores de salida (JPA repositories, entidades, mappers de persistencia) | Spring, JPA, Hibernate |
| `security` | `SecurityConfig`, `TokenService`, `JwtConfig`, `AuthController`, `CustomUserDetailsService` | Spring Security, JWT |
| `exception` | `GlobalExceptionHandler` que traduce excepciones a respuestas JSON con formato `{timestamp, status, error, message}` | Spring MVC |

**Flujo de una petición con caso de uso:**

```
Cliente HTTP
  → SecurityConfig (filtros JWT + requestMatchers)
  → UserController (adaptador de entrada, @PreAuthorize, @Valid)
  → UserWebMapper (DTO → Command, el DTO no cruza al interior)
  → RegisterUserUseCase / CreateUserUseCase / etc. (contrato de interfaz)
  → UserService (lógica de negocio: rol CUSTOMER fijo, 409 username repetido, 404 id inexistente)
  → UserRepositoryPort (puerto de salida, el servicio no sabe de JPA)
  → UserPersistencyAdapter (implementa el puerto con Spring Data)
  → UserPersistencyMapper (dominio → UserEntity, copia el id para UPDATE no INSERT)
  → UserJpaRepository → UserEntity → MySQL/PostgreSQL
```

#### Comunicación entre microservicios

- `commercial-service` llama a `auth-service` vía **Spring Cloud OpenFeign** (`AuthClient`) para verificar el rol vigente del llamador antes de operaciones de escritura sobre productos.
- El `gateway-service` usa **Spring Cloud Gateway** (WebFlux/Netty) para enrutar `/auth/**`, `/users/**`, `/roles/**` → `auth-service`, `/customers/**` → `customer-service`, `/products/**` → `commercial-service`.
- Cada servicio cliente se conecta al **Config Server** al arrancar para descargar sus propiedades (`spring.cloud.config.uri`).

### 3.2 Estructura de directorios en la raíz

```
store/
├── auth-service/              # Microservicio de autenticación (PostgreSQL + Redis)
├── customer-service/          # Microservicio de clientes (MySQL + Redis)
├── commercial-service/        # Microservicio comercial (MySQL + Redis)
├── gateway-service/           # API Gateway (Spring Cloud Gateway)
├── config-server/             # Servidor de configuración centralizada
├── config-repo/               # Archivos .properties por servicio y perfil
├── db-init/                   # Scripts de inicialización de bases de datos (MySQL)
├── docker-compose.yml         # Orquestación de todos los servicios
├── Dockerfile                 # Imagen base (multi-stage build)
├── .env.example               # Plantilla de credenciales (se sube a git)
├── .env                       # Credenciales reales (NO se sube a git)
├── README.md                  # Documentación rápida de arranque
├── endpoints.md               # Catálogo de endpoints y códigos de error
├── presentacion.md            # Guion de presentación y fundamentos teóricos
├── pendientes.txt             # Registro de deuda técnica y decisiones
├── todo.md                    # Lista de tareas pendientes
├── TASKS_MICROSERVICIOS.md    # Plan de migración a microservicios
├── HISTORIAL_DE_CAMBIOS.md    # Cambios locales vs origin/main
└── target/                    # Artefactos de compilación (ignorado por git)
```

### 3.3 Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Java | 25 | Lenguaje de programación |
| Spring Boot | 4.1.1 | Framework de aplicaciones |
| Spring Security | 7 | Autenticación y autorización (oauth2-resource-server) |
| Spring Cloud | 2025.1.2 | Config Server, API Gateway, OpenFeign |
| Spring Data JPA | incluida | Persistencia relacional |
| Flyway | 13.2.0 | Migraciones de base de datos versionadas |
| MySQL | 8.0 | customer-service, commercial-service |
| PostgreSQL | 15 | auth-service |
| Redis | 7 | Blocklist de tokens (logout/revocatión) |
| JWT (Nimbus) | HS256 | Tokens stateless firmados, expiración 60 min |
| BCrypt | costo 10 | Hash unidireccional de contraseñas |
| springdoc-openapi | 3.1.0 | Swagger/OpenAPI (dependencia incluida, sin anotaciones aún) |
| Docker Compose | 3.8 | Orquestación de contenedores |
| Maven | — | Gestión de dependencias y build |
| Lombok | — | Reducción de código boilerplate |

### 3.4 Variables de entorno (`.env`)

| Variable | Requerida | Default | Descripción |
|---|---|---|---|
| `DB_PASSWORD` | sí | — | Contraseña de MySQL/PostgreSQL (única fuente de verdad) |
| `DB_USERNAME` | no | `root` | Usuario de bases de datos |
| `MYSQL_DATABASE` | no | `fluffy_yarn_db` | Nombre de la base de datos MySQL |
| `DB_URL` | no | `localhost:3306` | JDBC URL (Docker Compose lo sobrescribe con host `mysql`) |
| `JWT_SECRET` | sí | — | Secreto para firmar JWTs HS256 (mínimo 32 bytes) |
| `ADMIN_USERNAME` | no | `admin` | Usuario administrador inicial |
| `ADMIN_PASSWORD` | sí | — | Contraseña del admin (sin default: si falta, la app no arranca) |
| `REDIS_HOST` | no | `redis` | Host de Redis |
| `REDIS_PORT` | no | `6379` | Puerto de Redis |

### 3.5 Entorno de ejecución

#### Opción A: Todo en Docker (recomendado)

```bash
cp .env.example .env
# editar .env con DB_PASSWORD, JWT_SECRET, ADMIN_PASSWORD
docker compose up --build
```

Esto levanta: `mysql`, `postgres`, `redis`, `config-server`, `auth-service`, `customer-service`, `commercial-service` y `gateway-service`. El único punto de entrada externo es el gateway en el puerto **8080**.

#### Opción B: Solo base de datos + app local

```bash
docker compose up -d mysql
./mvnw spring-boot:run
```

La API queda en `http://localhost:8080` (para el monolitos) o en los puertos individuales de cada microservicio en Docker.

#### Opción C: Podman

En esta máquina los contenedores corren con **Podman**, no con Docker. `podman compose` funciona igual sobre el mismo `docker-compose.yml`.

### 3.6 Seguridad y autenticación

- **Stateless:** no hay cookies ni sesión en el servidor. Cada petición trae el JWT.
- **Expiración:** 60 minutos (`TokenService.EXPIRES_IN_MINUTES`).
- **Claim de roles:** el token lleva `sub` (username) y el claim `roles`.
- **Doble capa de autorización:** `SecurityConfig` (matchers con `hasRole("ADMIN")`) + `@PreAuthorize` (12 anotaciones con `@EnableMethodSecurity`).
- **Registro público:** siempre asigna `CUSTOMER`; no acepta `roleName` en el body.
- **Contraseñas:** hash BCrypt con sal aleatoria por usuario, factor de costo 10. Nunca se guarda la contraseña en claro.
- **Admin inicial:** creado por `InitialAdminSeeder` (`CommandLineRunner`) a partir de `ADMIN_PASSWORD` del `.env`. No se guarda en git ni en migraciones Flyway.
- **Blocklist:** Redis almacena `jti` de tokens revocados (logout) con TTL igual al tiempo restante de expiración.

### 3.7 Estado actual y deuda técnica conocida

- Los tests unitarios (`UserServiceTest`, `RoleServiceTest`) aún faltan; solo existe `StoreApplicationTests`/`AuthServiceApplicationTests`.
- No hay paginación en `GET /users` ni `GET /roles` (devuelven toda la tabla).
- Swagger/OpenAPI tiene la dependencia pero cero anotaciones `@Tag`/`@Operation`.
- Los 401 y 403 salen con cuerpo vacío (comportamiento por defecto de Spring Security 7).
- Falta `spring-boot-starter-thymeleaf` para renderizar vistas HTML (carpetas `templates/` y `static/` existen pero vacías).
- El módulo `CUSTOMER` (perfiles de clientes) está planificado pero incompleto.
- No hay rate limiting en `/auth/login`.

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

Esta sección resume lo que un nuevo integrante debe saber antes de escribir su primera línea de código en el proyecto. Está pensada para reducir el tiempo de adaptación y evitar errores comunes que ya se han encontrado en el equipo.

---

## 2.1 Primeros días: checklist de arranque

### 1. Clona y configura el entorno

```bash
git clone <url-del-repo>
cd store
cp .env.example .env
```

Edita `.env` y define al menos:
- `DB_PASSWORD` — obligatorio, sin él ni MySQL ni la app arrancan.
- `JWT_SECRET` — mínimo 32 caracteres hexadecimales (`openssl rand -hex 32`).
- `ADMIN_PASSWORD` — obligatorio, sin él la app no arranca (trampa deliberada: no hay default).

### 2. Levanta la infraestructura

```bash
# Opción A: todo el stack en Docker/Podman
docker compose up --build

# Opción B: solo la base de datos y correr la app en local
docker compose up -d mysql
./mvnw spring-boot:run
```

En esta máquina los contenedores corren con **Podman**, no Docker. `podman compose` funciona igual sobre el mismo `docker-compose.yml`.

### 3. Verifica que todo levante

| Servicio | Puerto | Cómo probar |
|---|---|---|
| `gateway-service` | 8080 | `curl http://localhost:8080/actuator/health` |
| `auth-service` | 8081 | `POST http://localhost:8081/auth/login` |
| `customer-service` | 8082 | `GET http://localhost:8082/actuator/health` |
| `commercial-service` | 8083 | `GET http://localhost:8083/actuator/health` |
| `config-server` | 8888 | `curl http://localhost:8888/actuator/health` |
| `mysql` | 3306 | `docker compose exec mysql mysql -uroot -p` |
| `postgres` | 5432 | `docker compose exec postgres psql -U postgres` |
| `redis` | 6379 | `docker compose exec redis redis-cli ping` |

### 4. Credenciales de prueba

| Usuario | Contraseña | Rol | Origen |
|---|---|---|---|
| `admin` | `ADMIN_PASSWORD` de tu `.env` | ADMIN | `InitialAdminSeeder` |
| `cliente1` | `cliente123` | CUSTOMER | Migración `V3__seed_cliente1.sql` |

---

## 2.2 Conceptos clave que debés entender antes de tocar código

### Arquitectura hexagonal (ports & adapters)

Cada servicio está dividido en capas. La más importante es `domain`: **no importa nada de Spring ni JPA**. Allí viven los modelos de negocio, enums y excepciones. Si necesitás cambiar la base de datos o el framework web, `domain` no se toca.

Flujo de una petición típica:

```
Controller (adaptador de entrada)
  → Use Case (interfaz de aplicación)
  → Service (lógica de negocio)
  → Repository Port (interfaz de salida)
  → Persistence Adapter (JPA, implementa el puerto)
  → Base de datos
```

Regla de oro: los controllers **nunca** hablan con JPA directo. Hablan con interfaces (`*UseCase`), y el servicio usa puertos (`*RepositoryPort`).

### DTOs separados por endpoint

No existe un DTO genérico. Cada endpoint tiene su propio contrato:
- `RegisterUserDto` — solo `username` y `password` (registro público, rol fijo `CUSTOMER`).
- `CreateUserDto` — `username`, `password`, `roleName` (solo ADMIN).
- `ChangePasswordDto`, `ToggleStatusDto`, `UpdateUserDto`, etc.

Nunca agregues campos a un DTO "por si acaso". Si un endpoint nuevo necesita datos, creá su propio DTO.

### Seguridad: doble capa

1. **`SecurityConfig`** — matchers con `hasRole("ADMIN")` en las rutas protegidas. Es el punto único de configuración.
2. **`@PreAuthorize`** — segunda capa en los métodos del controller (12 anotaciones, activado con `@EnableMethodSecurity`).

Nunca agregues un endpoint protegido sin nombrarlo en ambos lados. Si solo lo ponés en `@PreAuthorize` y te olvidás del matcher, queda expuesto. Si solo lo ponés en el matcher y te olvidás de la anotación, un compañero puede agregar un método nuevo y olvidarse de protegerlo.

### JWT y sesiones

- Stateless: no hay cookies ni sesión en el servidor.
- Expiración: 60 minutos.
- El token lleva `sub` (username) y el claim `roles`.
- Un token emitido sigue válido hasta expirar aunque cambies la contraseña o deshabilites la cuenta. Esto es una deuda conocida: no hay revocación ni logout real en todos los servicios (sí hay blocklist en Redis para `auth-service`).

### Contraseñas

- Se hashean con BCrypt (costo 10, sal aleatoria por usuario).
- **Nunca** se guarda la contraseña en claro.
- El admin se crea desde `ADMIN_PASSWORD` del `.env` vía `InitialAdminSeeder`. No pongas hashes hardcodeados en migraciones Flyway.

---

## 2.3 Flujo de trabajo recomendado para el nuevo integrante

### Antes de tu primer commit

1. **Leé `pendientes.txt`**. Es el diario de bordo del proyecto: qué está resuelto, qué está abierto, qué decisiones se tomaron y por qué. Te ahorra repetir errores ya discutidos.
2. **Leé `HISTORIAL_DE_CAMBIOS.md`**. Explica los cambios netos frente a `origin/main`, agrupados por módulo. Útil para entender qué se agregó recientemente y qué se intentó y se revirtió.
3. **Leé `endpoints.md`**. Catálogo de rutas, cuerpos de request/response, códigos de error y usuarios de prueba.
4. **Corré la app localmente y probá los endpoints críticos** con `curl` o Postman:
   - `POST /auth/login` con `cliente1` / `cliente123` → 200
   - `GET /users` con token de `cliente1` → 403 (un CUSTOMER no lista usuarios)
   - `GET /users` con token de `admin` → 200

### Cuando vayas a hacer un cambio

1. **Creá una rama nueva** desde `main` y dale un nombre descriptivo (`feat/...`, `fix/...`, `docs/...`).
2. **No edites migraciones Flyway ya aplicadas** (`V1`, `V2`, `V3`). Cambiar un solo espacio cambia el checksum y la app no arranca. Si necesitás cambiar el esquema, creá una migración nueva (`V4`, `V5`, etc.).
3. **No subas `.env`**. Está en `.gitignore`. Solo subí `.env.example` si agregás una variable nueva.
4. **No pongas secretos en `config-repo/`**. Los secretos (`JWT_SECRET`, `DB_PASSWORD`, `ADMIN_PASSWORD`) van en `.env` / variables de entorno, nunca en texto plano en el repo.
5. **Si agregás un endpoint**, actualizá `endpoints.md` y, si corresponde, `pendientes.txt`.
6. **Si tocás seguridad**, probá tanto con token de `ADMIN` como con token de `CUSTOMER` para confirmar que el 403 se aplica correctamente.

---

## 2.4 Errores comunes de nuevos integrantes (y cómo evitarlos)

| Error | Qué pasa | Cómo evitarlo |
|---|---|---|
| Editar `V1`/`V2`/`V3` de Flyway | Checksum mismatch, la app no arranca | Creá migraciones nuevas (`V4+`) |
| Dejar `.env` sin `ADMIN_PASSWORD` | La app no arranca | Revisá que las 3 variables obligatorias estén definidas |
| Agregar campo `roleName` al registro público | Un cliente podría autoadjudicarse `ADMIN` | `RegisterUserDto` no tiene `roleName`; el rol lo fija el servicio |
| Olvidar `@PreAuthorize` en un método nuevo | Queda expuesto aunque esté en `SecurityConfig` | Ambas capas, siempre |
| Subir contraseñas o JWT_SECRET a git | Credencial expuesta | Nunca commitees `.env` ni archivos de `config-repo/` con secretos |
| Asumir que un token muere al cambiar la password | El token sigue válido hasta los 60 min | Tené presente la deuda de revocación; no des por hecho que un cambio de password invalida sesiones |
| Llamar directamente a microservicios desde el cliente | Acoplamiento con la topología interna | Usá el `gateway-service` (puerto 8080) como único punto de entrada |

---

## 2.5 Dónde está cada cosa (mapa rápido)

| ¿Qué buscás? | Dónde está |
|---|---|
| Punto de entrada de la app | `StoreApplication.java` (monolito) / `AuthServiceApplication.java` (auth-service) |
| Configuración de seguridad | `security/SecurityConfig.java` |
| Generación y validación de JWT | `security/TokenService.java`, `security/JwtConfig.java` |
| Login | `security/AuthController.java` |
| Casos de uso de usuarios | `identity/application/port/in/user/*UseCase.java` |
| Lógica de usuarios | `identity/application/service/UserService.java` |
| Puertos de persistencia | `identity/application/port/out/user/UserRepositoryPort.java` |
| Adaptadores JPA | `identity/infrastructure/adapter/out/user/` |
| Entidades JPA | `identity/infrastructure/entities/` |
| Controladores y DTOs | `identity/infrastructure/adapter/in/user/` y `/role/` |
| Manejo global de errores | `exception/GlobalExceptionHandler.java` |
| Migraciones de BD | `src/main/resources/db/migration/` (`V1`, `V2`, `V3`) |
| Seeder del admin | `identity/infrastructure/config/InitialAdminSeeder.java` |
| Orquestación Docker | `docker-compose.yml` (raíz) |
| Variables de entorno | `.env.example` (plantilla), `.env` (local, ignorado) |
| Config centralizada | `config-server/` + `config-repo/` |
| API Gateway | `gateway-service/` |
| Endpoints documentados | `endpoints.md` |
| Deuda y decisiones | `pendientes.txt`, `todo.md` |
| Cambios netos vs origin | `HISTORIAL_DE_CAMBIOS.md` |
| Plan de microservicios | `TASKS_MICROSERVICIOS.md` |

---

## 2.6 Preguntas frecuentes de un nuevo integrante

**¿Por qué Java 25 y Spring Boot 4.1.1?**  
Es la versión estable requerida por el curso/proyecto. Usá exactamente esas versiones; no asumas que algo de Spring Boot 3 funciona igual.

**¿Por qué hay tanto archivo de configuración repetido en cada servicio?**  
Cada microservicio es independiente y desplegable por separado. No hay librería compartida (aún). Si ves código duplicado entre `auth-service`, `customer-service` y `commercial-service`, es intencional por ahora; existe una deuda para extraer un módulo `common`.

**¿Por qué no hay tests?**  
Solo existe `StoreApplicationTests`/`AuthServiceApplicationTests`. Faltan `UserServiceTest` y `RoleServiceTest` con Mockito sobre los puertos. Está en la deuda técnica (Fase 4). No intentes correr `./mvnw test` sin antes configurar H2 o Testcontainers.

**¿Puedo usar `ddl-auto=update`?**  
No. El esquema lo maneja Flyway y Hibernate está en `validate`. `ddl-auto=update` no es apto para producción.

**¿Dónde pruebo si no tengo Docker?**  
Podés levantar solo MySQL con `docker compose up -d mysql` y correr la app con `./mvnw spring-boot:run`. O usar H2 para tests (pendiente de configurar).

**¿Y el módulo CUSTOMER?**  
Está planificado pero incompleto. Si te asignan trabajo ahí, revisá primero `TASKS_MICROSERVICIOS.md` y `pendientes.txt` (bloque "CUANDO EXISTA EL MODULO CUSTOMER").

---

## 2.7 Tu primera semana: hoja de ruta sugerida

| Día | Objetivo |
|---|---|
| 1 | Clonar repo, configurar `.env`, levantar stack, hacer login con `admin` y `cliente1`. |
| 2 | Leer `pendientes.txt`, `HISTORIAL_DE_CAMBIOS.md` y `endpoints.md`. Probar todos los endpoints críticos con curl/Postman. |
| 3 | Leer el código de un caso de uso completo (ej. `RegisterUserUseCase` → `UserService` → `UserRepositoryPort` → `UserPersistencyAdapter`). Dibujar el flujo. |
| 4 | Hacer un cambio pequeño y seguro: agregar un campo de descripción a un DTO existente, o corregir una doc. Commit en rama propia. |
| 5 | Revisar deuda en `todo.md` y elegir una tarea pequeña para tu primera issue real (ej. agregar paginación, o el 401/403 con cuerpo JSON). |

---

# 3. DEFENSA TÉCNICA

Esta sección está pensada para que puedas defender este proyecto en una entrevista técnica de trabajo. Incluye el "pitch" del proyecto, las decisiones arquitectónicas que justifican, las métricas clave y cómo responder a preguntas difíciles.

---

## 3.1 Pitch de ascensor (30 segundos)

> "Fluffy Yarn Store es el backend de una plataforma de comercio minorista construida con microservicios en Java 25 y Spring Boot 4.1.1. Expone una API REST segura que gestiona usuarios, roles, autenticación con JWT y catálogo de productos. Sigue arquitectura hexagonal con bounded contexts: cada servicio tiene su propia base de datos (PostgreSQL para auth, MySQL para clientes y comercial), y se comunican mediante API Gateway y OpenFeign. La seguridad es stateless con tokens JWT firmados (HS256), doble capa de autorización (matchers + @PreAuthorize) y blocklist de tokens en Redis para logout real. La configuración está centralizada en un Spring Cloud Config Server. Es un proyecto listo para producción con orquestación Docker Compose, migraciones versionadas con Flyway y métricas de observabilidad vía Actuator."

---

## 3.2 ¿Qué es, qué hace y para qué sirve?

| Pregunta | Respuesta defensible |
|---|---|
| **¿Qué es?** | Un sistema de backend para e-commerce (retail) basado en microservicios, escrito en Java 25 con Spring Boot 4.1.1 y Spring Cloud 2025.1.2. |
| **¿Qué hace?** | Gestiona el ciclo de vida de usuarios (registro, login, alta, edición, desactivación), roles (ADMIN, CUSTOMER, SELLER, WAREHOUSE), autenticación JWT stateless, y catálogo de productos con verificación de permisos en tiempo real. |
| **¿Para qué sirve?** | Para que una tienda en línea tenga control de acceso granular por rol, sesiones seguras sin estado en el servidor, un punto de entrada único (gateway), configuración centralizada y auditoría de requests. |

---

## 3.3 Decisiones técnicas que defendés (y por qué)

### 1. Arquitectura hexagonal (ports & adapters) + bounded contexts

**Qué se hizo:** Cada servicio tiene capas `domain`, `application` e `infrastructure`. El `domain` no importa nada de Spring ni JPA. Cada microservicio es un bounded context con su propia base de datos.

**Por qué se defiende:** Desacopla la lógica de negocio de los detalles técnicos. Si mañana cambian MySQL por PostgreSQL, o Spring MVC por WebFlux, el dominio no se toca. Permite tests unitarios rápidos con Mockito sobre los puertos, sin levantar base de datos. Es el estándar para sistemas que deben evolucionar sin convertirse en un "big ball of mud".

### 2. JWT stateless + HS256 + expiración 60 min

**Qué se hizo:** Tokens firmados con Nimbus/JJWT, algoritmo HS256, claim `roles`, sin refresh token ni sesiones en servidor.

**Por qué se defiende:** Stateless significa escalabilidad horizontal sin sticky sessions. El servidor no guarda nada; valida la firma en cada petición. HS256 es rápido y suficiente para un entorno controlado. Los 60 minutosLimitan la ventana de exposición si un token es robado.

### 3. Doble capa de autorización

**Qué se hizo:** `SecurityConfig` con `requestMatchers(hasRole("ADMIN"))` más 12 anotaciones `@PreAuthorize("hasRole('ADMIN')")` con `@EnableMethodSecurity`.

**Por qué se defiende:** Defensa en profundidad. Los matchers son el punto único de configuración (visibilidad de superficie de API de un vistazo). `@PreAuthorize` protege contra el error humano de agregar un endpoint y olvidarse de nombrarlo en `SecurityConfig`. Si un desarrollador nuevo agrega un método y pone `@PreAuthorize`, queda cubierto aunque nadie toque el config central.

### 4. Registro público con rol fijo (anti-escalada de privilegios)

**Qué se hizo:** `RegisterUserDto` no tiene campo `roleName`. `UserService` fuerza `RoleName.CUSTOMER` en el registro. Solo `ADMIN` puede crear usuarios con otros roles vía `POST /users/create`.

**Por qué se defiende:** Evita la vulnerabilidad clásica de "autoasignación de rol ADMIN" en endpoints de registro públicos. El rol lo decide el sistema, no el cliente.

### 5. Verificación "en vivo" del rol antes de escrituras (commercial-service)

**Qué se hizo:** `commercial-service` llama a `auth-service` vía OpenFeign (`GET /users/username/{username}`) para consultar el rol vigente en BD justo antes de `create/update/delete` de productos.

**Por qué se defiende:** Un JWT es una "fotografía" del login. Si el rol se revoca o la cuenta se deshabilita, el token sigue válido hasta expirar. Esta segunda línea de defensa consulta la fuente de verdad (BD de auth) en operaciones destructivas. Es fail-closed: ante duda, se deniega.

### 6. API Gateway como único punto de entrada

**Qué se hizo:** `gateway-service` con Spring Cloud Gateway (WebFlux/Netty) en el puerto 8080. Enruta `/auth/**`, `/users/**`, `/roles/**` → auth-service; `/customers/**` → customer-service; `/products/**` → commercial-service.

**Por qué se defiende:** El cliente no conoce la topología interna. Un solo puerto expuesto, menor superficie de ataque, enrutamiento centralizado, y fácil agregar filtros globales (logging, rate limiting, CORS) en un solo lugar.

### 7. Spring Cloud Config Server

**Qué se hizo:** `config-server` en puerto 8888 con backend nativo leyendo de `config-repo/`. Cada servicio cliente descarga sus propiedades al arrancar según `spring.application.name` y perfil (dev/prod).

**Por qué se defiende:** Configuración externalizada y versionada. Cambiar de entorno no requiere tocar código ni recompilar. Los secretos (`JWT_SECRET`, `DB_PASSWORD`, `ADMIN_PASSWORD`) nunca se guardan en `config-repo/`; vienen de variables de entorno (`.env`).

### 8. Flyway para migraciones de base de datos

**Qué se hizo:** Migraciones versionadas (`V1`, `V2`, `V3`) con `ddl-auto=validate`. Hibernate solo valida, no altera.

**Por qué se defiende:** Control de versiones del esquema. En producción, `ddl-auto=update` es peligroso (JPA puede destruir datos). Flyway garantiza que todos los entornos tengan el mismo esquema y que las migraciones ya aplicadas no cambien (checksum).

### 9. BCrypt con costo 10 y sal aleatoria

**Qué se hizo:** Contraseñas hasheadas con `BCryptPasswordEncoder`, factor de costo 10, sal única por usuario.

**Por qué se defiende:** Hash unidireccional, no reversible. Resistente a tablas rainbow (sal única) y a fuerza bruta (costo 10 ralentiza el ataque). Nunca se guarda la contraseña en claro, ni siquiera en el repo (el admin se crea desde `.env` en tiempo de arranque).

### 10. Blocklist de tokens en Redis (logout real)

**Qué se hizo:** Cada JWT lleva `jti` (JWT ID, UUID). Al hacer logout, el `jti` se guarda en Redis con TTL igual al tiempo restante de expiración. Un filtro revisa si el `jti` está bloqueado antes de autorizar.

**Por qué se defiende:** Resuelve el problema de los JWT stateless: no se pueden invalidar fácilmente. Con el `jti` en Redis, se puede revocar un token individual antes de que expire. Es eficiente (UUID pequeño vs token completo) y escalable.

---

## 3.4 Métricas y datos del proyecto (para citar en la entrevista)

| Métrica | Valor |
|---|---|
| Lenguaje | Java 25 |
| Framework | Spring Boot 4.1.1 |
| Spring Cloud | 2025.1.2 |
| Líneas de código Java | ~1.716 |
| Archivos Java | 54 |
| Commits | 81+ |
| Servicios | 7 (incl. infraestructura: MySQL, PostgreSQL, Redis) |
| Bases de datos | PostgreSQL (auth), MySQL (customer, commercial) |
| Migraciones Flyway | 3 (V1 esquema, V2 roles, V3 cliente1) |
| Roles definidos | 4 (ADMIN, CUSTOMER, SELLER, WAREHOUSE) |
| Expiración JWT | 60 minutos |
| Algoritmo de firma | HS256 |
| Hash de contraseñas | BCrypt (costo 10) |
| Casos de uso de identidad | 6 (register, create, get, update, toggle status, change password) |
| Cobertura de tests | Pendiente (Fase 4 de deuda técnica) |

---

## 3.5 Cómo responder a preguntas difíciles de la entrevista

### "¿Por qué Java 25 y Spring Boot 4.1.1?"
> Es la versión estable requerida por el proyecto. Es muy reciente, por lo que aprovecha las últimas características de la JVM y de Spring. El proyecto se mantuvo actualizado con el ecosistema, no con versiones legacy.

### "¿Por qué no hay tests todavía?"
> Los tests están priorizados en la deuda técnica (Fase 4). El runtime se validó manualmente endpoint por endpoint (10/10 en la prueba del 04/10/2026). La arquitectura hexagonal está diseñada para que los tests sean fáciles de escribir: los servicios dependen de puertos (interfaces), así que se pueden mockear con Mockito sin levantar base de datos. Falta configurar H2 o Testcontainers y escribir `UserServiceTest` y `RoleServiceTest`.

### "¿Por qué Spring Boot 4 y no la versión 3 que todo el mundo usa?"
> Spring Boot 4 es la versión actual y estable en el momento del proyecto. Usar la versión más reciente reduce deuda técnica futura y permite usar características nuevas del framework. La migración de 3 a 4 trajo cambios en `server.error.*` → `spring.web.error.*`, `ProviderManager` sin constructor vacío, y `FactorGrantedAuthority` en Spring Security 7, que el proyecto ya maneja correctamente.

### "¿Qué pasa si un usuario cambia su contraseña? ¿El token sigue válido?"
> Sí, el token sigue válido hasta que expire (60 min). Eso es una limitación conocida de JWT stateless. El proyecto la mitiga parcialmente con la blocklist en Redis para logout, pero no hay revocación inmediata por cambio de contraseña. En una entrevista, esto se presenta como deuda técnica identificada y priorizada, no como un error desconocido.

### "¿Por qué separar bases de datos por servicio?"
> Bounded contexts. `auth-service` tiene su propia PostgreSQL porque maneja identidades y credenciales sensibles. `customer-service` y `commercial-service` usan MySQL porque son dominios distintos (clientes vs productos). Cada servicio es dueño de sus datos y no comparte tablas, lo que evita acoplamiento y permite escalar o reemplazar servicios de forma independiente.

### "¿Cómo manejan la configuración en diferentes ambientes?"
> Con Spring Cloud Config Server. Cada servicio lee sus propiedades según su nombre y perfil activo (dev/prod). Los secretos nunca se guardan en el repo de configuración; vienen de variables de entorno en `.env`. Esto permite promover el mismo binario de dev a prod sin recompilar, solo cambiando el perfil y las variables de entorno.

### "¿Qué es el API Gateway y por qué lo necesitan?"
> Es el único punto de entrada externo (puerto 8080). Enruta las peticiones a los microservicios internos. El cliente no conoce los puertos ni nombres de servicio internos. Reduce la superficie de ataque, centraliza filtros (logging, CORS, rate limiting) y desacopla al consumidor de la topología interna.

### "¿Cómo garantizan que solo un ADMIN pueda crear usuarios?"
> Doble capa: `SecurityConfig` tiene `requestMatchers` con `hasRole("ADMIN")` en `POST /users/create`, y los métodos del controller tienen `@PreAuthorize("hasRole('ADMIN')")`. Además, el registro público (`POST /users`) no acepta `roleName` y siempre asigna `CUSTOMER`.

---

## 3.6 Fortalezas del proyecto (para destacar)

1. **Arquitectura bien pensada:** hexagonal, domain sin Spring, bounded contexts.
2. **Seguridad seriedad:** JWT stateless, doble capa de autorización, BCrypt, blocklist en Redis, anti-escalada de privilegios.
3. **Infraestructura moderna:** Docker Compose, Config Server, API Gateway, Flyway, Actuator.
4. **Decisiones documentadas:** `pendientes.txt`, `HISTORIAL_DE_CAMBIOS.md`, `todo.md` muestran que el equipo piensa antes de codificar y registra deuda técnica.
5. **Código limpio y separado:** DTOs por endpoint, excepciones de dominio traducidas a HTTP, mappers que separan DTO de entidad.

---

## 3.7 Debilidades conocidas (para mencionar con honestidad y proponer solución)

| Debilidad | Estado | Solución propuesta |
|---|---|---|
| Tests unitarios | Faltan | Fase 4: H2 + Mockito, `UserServiceTest`, `RoleServiceTest` |
| Paginación | No hay | Agregar `Pageable` a `GET /users` y `GET /roles` |
| Swagger/OpenAPI | Dependencia sin anotaciones | Agregar `@Tag`/`@Operation` a todos los controllers |
| 401/403 sin cuerpo JSON | Default de Spring Security 7 | `authenticationEntryPoint` + `accessDeniedHandler` |
| Rate limiting en `/auth/login` | Faltante | Proteger contra fuerza bruta |
| Módulo CUSTOMER incompleto | Planificado | Implementar perfiles de clientes y lealtad |
| Librería compartida de seguridad | No existe | Extraer `common` o `starter` para no duplicar `SecurityConfig`, `JwtConfig`, `GlobalExceptionHandler` |

---

# 4. DECISIONES TÉCNICAS

Esta sección está estructurada para que puedas explicar cada decisión técnica que tomaste en el proyecto, el porqué, dónde está la evidencia en el código, qué dirías en una entrevista y cuál es el límite honesto de cada solución. Sigue el formato que se pide para defender decisiones frente a un entrevistador.

---

## 4.1 Decisión técnica: Arquitectura hexagonal (ports & adapters) con `domain` sin dependencias de Spring

**Qué se hizo:** Cada microservicio está dividido en capas: `domain`, `application` e `infrastructure`. El paquete `domain` (modelos `User`, `Role`, enum `RoleName`, excepciones de negocio) no importa ninguna clase de `org.springframework` ni de JPA. Los casos de uso son interfaces (`*UseCase`) y los puertos de salida son interfaces (`*RepositoryPort`). Los adaptadores de entrada (controllers, DTOs) y de salida (JPA repositories, entidades, mappers) viven en `infrastructure`.

**Por qué:** Para desacoplar la lógica de negocio de los detalles técnicos. Si mañana cambian MySQL por otra base de datos, o Spring MVC por WebFlux, el dominio no se toca. Además permite escribir tests unitarios rápidos con Mockito sobre los puertos sin levantar base de datos. Es la garantía de que la regla de negocio existe aunque cambie todo lo demás.

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/domain/` — modelos y enums sin imports de Spring.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/in/user/*UseCase.java` — interfaces puras de casos de uso.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/out/user/UserRepositoryPort.java` — puerto de salida sin JPA.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/out/user/UserPersistencyAdapter.java` — implementa el puerto con Spring Data.

**Qué decir en la entrevista:**
"Implementé arquitectura hexagonal para que el dominio no dependa de Spring ni de JPA. Los controllers hablan con interfaces de casos de uso, y los servicios hablan con puertos de persistencia. Así, el núcleo de negocio es independiente del framework y de la base de datos, lo que facilita tests y evolución futura."

**Límite honesto (muestra madurez):**
"Esta arquitectura añade algo de boilerplate (mappers entre domain, comandos y entidades). Para un CRUD muy simple sería overengineering, pero para un proyecto que crece y tiene múltiples bounded contexts, compensa."

---

## 4.2 Decisión técnica: JWT stateless con HS256 y expiración de 60 minutos

**Qué se hizo:** Cada login genera un JWT firmado con algoritmo HS256 (Nimbus), que lleva los claims `sub` (username) y `roles`. El token expira a los 60 minutos (`TokenService.EXPIRES_IN_MINUTES`). No hay refresh token ni sesión en el servidor (Spring Security configurado con `SessionCreationPolicy.STATELESS`).

**Por qué:** Stateless significa escalabilidad horizontal sin sticky sessions ni almacenamiento de sesiones en memoria. HS256 es rápido y suficiente para un entorno controlado. Los 60 minutos limitan la ventana de exposición si un token es robado. El servidor no guarda nada; solo valida la firma en cada petición.

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/security/TokenService.java` — genera el JwtClaimsSet y lo firma con HS256.
- `auth-service/src/main/java/com/fluffyyarn/store/security/JwtConfig.java` — beans `SecretKey`, `JwtEncoder`, `JwtDecoder`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — `SessionCreationPolicy.STATELESS` y `oauth2ResourceServer(oauth2 -> oauth2.jwt())`.

**Qué decir en la entrevista:**
"Usé JWT stateless con HS256 para evitar guardar sesiones en el servidor. Cada petición trae su propio token firmado y el servidor solo valida la firma. Esto permite escalar horizontalmente sin compartir estado entre instancias. Los tokens expiran a los 60 minutos para limitar el daño si uno se compromete."

**Límite honesto (muestra madurez):**
"Un JWT sigue siendo válido hasta que expira, incluso si cambian la contraseña o deshabilitan la cuenta. Eso es una limitación conocida de JWT stateless. Mitigo parcialmente esto con la blocklist en Redis para logout, pero no tengo revocación inmediata por cambio de contraseña."

---

## 4.3 Decisión técnica: Doble capa de autorización (SecurityConfig matchers + `@PreAuthorize`)

**Qué se hizo:** En `SecurityConfig` se definen `requestMatchers` con `hasRole("ADMIN")` para todas las rutas protegidas de identidad. Encima de eso, los métodos del controller llevan anotaciones `@PreAuthorize("hasRole('ADMIN')")` (12 anotaciones en total: 5 en `RoleController`, 7 en `UserController`), activadas con `@EnableMethodSecurity`.

**Por qué:** Defensa en profundidad. Los matchers son el punto único de configuración: de un vistazo ves toda la superficie de la API protegida. `@PreAuthorize` protege contra el error humano de agregar un endpoint nuevo y olvidarse de nombrarlo en `SecurityConfig`. Tener ambas capas no es redundancia: los matchers dan visibilidad centralizada, las anotaciones dan protección por método.

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — matchers con `hasRole("ADMIN")` y `@EnableMethodSecurity`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/UserController.java` — `@PreAuthorize` en métodos.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/role/RoleController.java` — `@PreAuthorize` en métodos.

**Qué decir en la entrevista:**
"Puse doble capa de autorización: matchers centralizados en `SecurityConfig` para ver toda la superficie de un vistazo, y `@PreAuthorize` en cada método como segunda línea de defensa. Así, si alguien agrega un endpoint y se olvida de registrarlo en el config, la anotación del método aún lo protege."

**Límite honesto (muestra madurez):**
"Mantener las rutas en un solo archivo (`SecurityConfig`) obliga a tocar ese archivo cada vez que se agrega un endpoint protegido. Cuando crezca el proyecto, migraría a que cada módulo declare sus reglas con `@PreAuthorize` y dejaría `SecurityConfig` solo como red de seguridad con `anyRequest().authenticated()`."

---

## 4.4 Decisión técnica: Registro público con rol fijo `CUSTOMER` (anti-escalada de privilegios)

**Qué se hizo:** El endpoint de registro público `POST /users` usa `RegisterUserDto`, que solo tiene `username` y `password` (no acepta `roleName`). `UserService.registerUser` fuerza `RoleName.CUSTOMER` buscando el rol en la base de datos. Solo `ADMIN` puede crear usuarios con otros roles vía `POST /users/create` (restringido a `hasRole("ADMIN")`).

**Por qué:** Evitar la vulnerabilidad clásica de "autoasignación de rol ADMIN" en un endpoint de registro abierto al público. Si el registro aceptara `roleName`, cualquier cliente podría mandar `roleName: "ADMIN"` y escalar privilegios trivialmente. El rol lo decide el sistema, no el cliente.

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java` — solo `username` y `password`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/service/UserService.java:53-57` — fuerza `RoleName.CUSTOMER`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — `POST /users` en `permitAll()`, `POST /users/create` con `hasRole("ADMIN")`.

**Qué decir en la entrevista:**
"Diseñé el registro público para que nunca acepte un rol en el body. El DTO solo tiene username y password, y el servicio asigna siempre CUSTOMER. Solo un ADMIN puede crear usuarios con otros roles. Así evito que un cliente se autoadjudique privilegios de administrador."

**Límite honesto (muestra madurez):**
"El cambio de contraseña propio del cliente aún no existe; hoy solo un ADMIN puede cambiar la password de otro usuario. Cuando llegue el módulo CUSTOMER, tendré que diseñar `PATCH /customers/me/password` sin romper este principio de que el cliente no se autoadjudica roles."

---

## 4.5 Decisión técnica: Verificación "en vivo" del rol antes de escrituras (commercial-service ↔ auth-service vía OpenFeign)

**Qué se hizo:** `commercial-service` llama a `auth-service` vía Spring Cloud OpenFeign (`AuthClient` → `GET /users/username/{username}`) para consultar el rol vigente en la base de datos justo antes de ejecutar operaciones de escritura (`create`, `update`, `delete` de productos). Las lecturas no invocan esta verificación. Se usa un port de salida (`UserVerificationPort`) y un adaptador (`AuthLiveAdminVerifier`) para no filtrar HTTP al dominio.

**Por qué:** Un JWT es una "fotografía" del login: si después de autenticarse se revoca el rol ADMIN o se deshabilita la cuenta, el token sigue válido hasta expirar. Esta segunda línea de defensa consulta la fuente de verdad (BD de auth) en operaciones destructivas. Es fail-closed: ante duda o error del servicio remoto, se deniega la operación (`StaleRoleException` → 403, `ExternalServiceException` → 503).

**Evidencia en el código:**
- `commercial-service/src/main/java/com/fluffyyarn/store/.../application/port/out/user/UserVerificationPort.java` — port OUT con `assertCallerIsLiveAdmin()`.
- `commercial-service/src/main/java/com/fluffyyarn/store/.../infrastructure/lookup/AuthLiveAdminVerifier.java` — adaptador que llama por Feign.
- `commercial-service/src/main/java/com/fluffyyarn/store/.../AuthClient.java` — Feign client declarativo.
- `commercial-service/src/main/java/com/fluffyyarn/store/.../ProductService.java` — invoca el port al inicio de create/update/delete.
- `commercial-service/src/main/java/com/fluffyyarn/store/.../ExternalServiceException.java` y `StaleRoleException.java` — excepciones de dominio.

**Qué decir en la entrevista:**
"Agregué una segunda línea de defensa para escrituras: antes de crear, editar o eliminar un producto, el servicio consulta a auth-service el rol vigente en la base de datos, no confía solo en el claim del JWT. Esto evita que un token desactualizado permita operaciones destructivas si el rol cambió después del login."

**Límite honesto (muestra madurez):**
"Esta verificación añade una llamada síncrona entre servicios en cada escritura, lo que aumenta la latencia y crea acoplamiento temporal (si auth-service está caído, fallan las escrituras de productos). Mitigo esto con fail-closed (denegar ante duda) y con el `jti` en Redis, pero para mayor escalabilidad podría evaluarse un evento asíncrono o caché de corto TTL del rol."

---

## 4.6 Decisión técnica: API Gateway como único punto de entrada

**Qué se hizo:** `gateway-service` con Spring Cloud Gateway (WebFlux/Netty) en el puerto 8080. Enruta `/auth/**`, `/users/**`, `/roles/**` → `auth-service`; `/customers/**` → `customer-service`; `/products/**` → `commercial-service`. Es el único servicio expuesto externamente; los demás viven solo en la red interna de Docker Compose.

**Por qué:** El cliente no conoce la topología interna ni los puertos de cada microservicio. Un solo puerto expuesto reduce la superficie de ataque. Permite agregar filtros globales (logging, CORS, rate limiting) en un solo lugar sin tocar cada servicio. Desacopla al consumidor de la topología interna.

**Evidencia en el código:**
- `gateway-service/src/main/java/com/fluffyyarn/store/GatewayServiceApplication.java` — clase principal del gateway.
- `gateway-service/src/main/resources/application.yml` — rutas definidas por recurso (`/auth/**`, `/users/**`, `/products/**`).
- `docker-compose.yml` — servicio `gateway-service` expone `8080:8080` y tiene `depends_on` de los tres servicios backend.

**Qué decir en la entrevista:**
"Puse un API Gateway como única puerta de entrada. El cliente llama al puerto 8080 y el gateway enruta internamente al servicio correcto. Esto oculta la topología interna, reduce la superficie de ataque y centraliza filtros transversales."

**Límite honesto (muestra madurez):**
"El gateway es un punto único de fallo y un posible cuello de botella. En producción lo replicaría detrás de un balanceador y agregaría circuit breakers o timeouts por ruta para que un servicio lento no bloquee al gateway entero."

---

## 4.7 Decisión técnica: Flyway para migraciones de base de datos (`ddl-auto=validate`, no `update`)

**Qué se hizo:** El esquema se gestiona con Flyway y migraciones versionadas (`V1__create_roles_and_users.sql`, `V2__seed_roles.sql`, `V3__seed_cliente1.sql`). Hibernate está configurado con `spring.jpa.hibernate.ddl-auto=validate`, así que solo valida que el esquema coincida con las entidades, nunca altera tablas.

**Por qué:** `ddl-auto=update` no es apto para producción porque JPA puede destruir datos o crear columnas inesperadas. Flyway da control de versiones del esquema: todos los entornos tienen el mismo DDL, las migraciones ya aplicadas son inmutables (checksum), y los cambios se hacen con archivos nuevos (`V4`, `V5`, etc.).

**Evidencia en el código:**
- `auth-service/src/main/resources/db/migration/` — `V1`, `V2`, `V3` SQL.
- `auth-service/src/main/resources/application.properties` — `spring.jpa.hibernate.ddl-auto=validate`.
- `pendientes.txt` (FASE B) — documentación de por qué `V1` se hizo portable (sin backticks, sin `ENGINE`/`CHARSET`/`COLLATE`, índice aparte).

**Qué decir en la entrevista:**
"Usé Flyway con `ddl-auto=validate` para que el esquema sea versionado e inmutable. Hibernate solo valida, nunca crea ni altera tablas. Cada cambio de esquema va en un archivo de migración nuevo, nunca se edita uno ya aplicado, porque eso rompería el checksum y impediría el arranque."

**Límite honesto (muestra madurez):**
"Editar una migración ya aplicada rompe el checksum y la aplicación no arranca. Eso obliga a recrear la base de datos para corregir errores en migraciones viejas, lo cual es un costo en entornos de desarrollo rápido. Para entornos locales podría relajarse, pero en producción es una protección necesaria."

---

## 4.8 Decisión técnica: Admin inicial creado por `InitialAdminSeeder` desde `.env` (no hardcodeado en migraciones)

**Qué se hizo:** El usuario administrador se crea al arrancar la aplicación mediante `InitialAdminSeeder` (un `CommandLineRunner`) que lee `ADMIN_PASSWORD` de la variable de entorno (`.env`), la hashea con `BCryptPasswordEncoder` y la guarda en la base de datos. El seeder es idempotente: si el admin ya existe, no hace nada. La contraseña del admin nunca se guarda en git ni en migraciones SQL.

**Por qué:** Flyway no sabe hashear contraseñas, así que poner el hash del admin en un archivo SQL versionado sería meter una credencial en el repositorio. Al leer la contraseña desde `.env` en tiempo de arranque, el secreto nunca toca el disco del repo. El valor por defecto de `app.admin.password` está deliberadamente sin default, así que si falta la variable, la app no arranca (falla rápido en vez de crear un admin con contraseña vacía).

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/config/InitialAdminSeeder.java` — seeder idempotente.
- `.env.example` — documento `ADMIN_USERNAME` y `ADMIN_PASSWORD` sin valor real.
- `pendientes.txt` (PLAN SEEDERS + FLYWAY) — explica por qué el admin se queda en el seeder y no en V3.

**Qué decir en la entrevista:**
"El admin no se crea en una migración SQL porque eso obligaría a guardar su hash (o contraseña) versionado en git. En su lugar, uso un `CommandLineRunner` que lee la contraseña de `.env`, la hashea con BCrypt y la guarda al arrancar. El seeder es idempotente, así que reiniciar no pisa contraseñas cambiadas después."

**Límite honesto (muestra madurez):**
"La contraseña viaja en claro desde `.env` hasta la memoria del proceso al arrancar. Eso es aceptable para un entorno controlado, pero en producción usaría un gestor de secretos (Vault, AWS Secrets Manager o similar) y nunca pasaría credenciales por variables de entorno en texto plano en el contenedor."

---

## 4.9 Decisión técnica: DTOs separados por endpoint (sin DTO genérico)

**Qué se hizo:** Cada endpoint tiene su propio contrato de datos: `RegisterUserDto` (solo `username`, `password`), `CreateUserDto` (`username`, `password`, `roleName`), `ChangePasswordDto`, `ToggleStatusDto`, `UpdateUserDto`, `UpdateRoleDto`, `RoleDto`, `UserResponseDto`, `LoginRequestDto` (record anidado en `AuthController`). Se eliminó el antiguo DTO genérico `AuthenticateUserDto`.

**Por qué:** Tener contratos separados permite que cada validación sea la correcta para esa operación y evita que un endpoint reciba campos que no debería (ej. que el registro público reciba `roleName` y permita autoasignación de ADMIN). También hace explícito qué datos espera cada operación.

**Evidencia en el código:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java` — solo username y password.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/CreateUserDto.java` — agrega `roleName`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/AuthController.java` — `LoginRequestDto` record anidado.
- `pendientes.txt` — observación 4 del profe resuelta: "Separar los DTOs de registro, login, cambio de contraseña y cambio de estado".

**Qué decir en la entrevista:**
"Cada endpoint tiene su propio DTO en vez de uno genérico. Así el registro público no acepta `roleName`, el cambio de password tiene su propia validación de longitud, y cada contrato es explícito. Esto evita que un cliente envíe campos que no debería y hace la API más predecible."

**Límite honesto (muestra madurez):**
"Hay cierta duplicación de campos entre DTOs (varios tienen `username` y `password`). Podría evaluarse un DTO base común, pero preferí la separación clara por endpoint para que cada contrato sea independiente y no haya efectos secundarios al modificar uno."

---

## 4.10 Decisión técnica: `spring.web.error.*` en vez de `server.error.*` (Spring Boot 4)

**Qué se hizo:** En `application.properties` se configuran `spring.web.error.include-stacktrace=never`, `spring.web.error.include-message=never` y `spring.web.error.include-binding-errors=never` para que el manejador de errores `/error` no filtre stack traces ni detalles internos. Se corrigió el error de usar `server.error.*`, que en Spring Boot 4 está deprecado y no tiene efecto.

**Por qué:** Evitar filtrar stack traces, sentencias SQL con constraints o nombres de clases internas al cliente en errores 500 o 400. Esto es una buena práctica de seguridad: el cliente recibe un formato controlado (`{timestamp, status, error, message}`) sin información sensible del servidor.

**Evidencia en el código:**
- `auth-service/src/main/resources/application.properties` — `spring.web.error.include-*=never`.
- `pendientes.txt` (FASE 6, BUG ENCONTRADO Y CERRADO) — documenta que `server.error.*` no servía en Spring Boot 4 y que se migró a `spring.web.error.*`.
- `presentacion.md` — sección "Qué hay detrás de cada código de error" explica la migración.

**Qué decir en la entrevista:**
"Descubrí que `server.error.*` no funciona en Spring Boot 4 (está deprecado). Migré a `spring.web.error.include-*=never` para asegurar que los errores no filtren stack traces ni SQL interno. El `GlobalExceptionHandler` traduce excepciones de dominio a respuestas JSON con formato controlado."

**Límite honesto (muestra madurez):**
"Los 401 y 403 siguen saliendo con cuerpo vacío porque es el default de Spring Security 7. Para que sigan mi formato de error necesitaría un `authenticationEntryPoint` y un `accessDeniedHandler`. Está identificado como deuda técnica, no lo implementé aún para no retrasar la entrega."

---

# 5. PREGUNTAS TÉCNICAS

Esta sección recopila las preguntas técnicas más probables que te puedan hacer en una entrevista sobre este proyecto, con la respuesta recomendada, la evidencia en el código y un límite honesto que puedes mencionar para mostrar madurez.

---

## 1. ¿Cómo gestionan la autenticación y autorización en el proyecto?

**Respuesta recomendada:**
Usamos Spring Security 7 con OAuth2 Resource Server y JWT stateless (HS256). Cada login genera un token firmado que lleva los claims `sub` (username) y `roles`. El servidor no guarda sesiones (`SessionCreationPolicy.STATELESS`). La autorización tiene doble capa: `requestMatchers` con `hasRole("ADMIN")` en `SecurityConfig` y anotaciones `@PreAuthorize("hasRole('ADMIN')")` en los métodos de los controllers, activadas con `@EnableMethodSecurity`. El registro público (`POST /users`) no acepta `roleName` y siempre asigna `CUSTOMER` para evitar escalada de privilegios.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — matchers, `@EnableMethodSecurity`, `oauth2ResourceServer`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/TokenService.java` — generación del JWT con claim `roles`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/JwtConfig.java` — beans `SecretKey`, `JwtEncoder`, `JwtDecoder`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java` — solo `username` y `password`.

**Límite honesto:**
"Los 401 y 403 salen con cuerpo vacío porque es el default de Spring Security 7. Para devolver JSON con nuestro formato haría falta un `authenticationEntryPoint` y un `accessDeniedHandler`. Está identificado como deuda técnica."

---

## 2. ¿Cómo se aseguran de que solo un ADMIN pueda crear usuarios con otros roles?

**Respuesta recomendada:**
El endpoint de registro público `POST /users` usa `RegisterUserDto`, que solo tiene `username` y `password` (no tiene campo `roleName`). El servicio `UserService.registerUser` fuerza `RoleName.CUSTOMER` buscando el rol en la base de datos. Solo el endpoint `POST /users/create`, protegido con `hasRole("ADMIN")`, permite crear usuarios asignando cualquier rol.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java` — solo `username` y `password`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/service/UserService.java:53-57` — fuerza `RoleName.CUSTOMER`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — `POST /users` en `permitAll()`, `POST /users/create` con `hasRole("ADMIN")`.

**Límite honesto:**
"Hoy no existe el cambio de contraseña propio del cliente; solo un ADMIN puede cambiar la password de otro usuario. Cuando llegue el módulo CUSTOMER, tendré que diseñar `PATCH /customers/me/password` sin romper este principio."

---

## 3. ¿Cómo manejan el problema de un JWT con claims desactualizados (ej. rol revocado después del login)?

**Respuesta recomendada:**
Un JWT es una "fotografía" del login: si el rol cambia o la cuenta se deshabilita, el token sigue válido hasta expirar (60 min). Como segunda línea de defensa, `commercial-service` consulta a `auth-service` vía OpenFeign (`GET /users/username/{username}`) el rol vigente en la base de datos justo antes de cada operación de escritura (`create`, `update`, `delete` de productos). Es fail-closed: ante duda o error, se deniega (`StaleRoleException` → 403, `ExternalServiceException` → 503).

**Evidencia:**
- `commercial-service/.../application/port/out/user/UserVerificationPort.java` — port OUT.
- `commercial-service/.../infrastructure/lookup/AuthLiveAdminVerifier.java` — adaptador Feign.
- `commercial-service/.../ProductService.java` — invoca el port antes de escrituras.
- `commercial-service/.../StaleRoleException.java` y `ExternalServiceException.java`.

**Límite honesto:**
"Añade una llamada síncrona entre servicios en cada escritura, lo que aumenta latencia y acoplamiento temporal. Para mayor escalabilidad podría evaluarse un evento asíncrono o caché de corto TTL del rol."

---

## 4. ¿Por qué usaron Flyway en vez de `ddl-auto=update`?

**Respuesta recomendada:**
`ddl-auto=update` no es apto para producción porque JPA puede destruir datos o crear columnas inesperadas. Flyway da control de versiones del esquema con migraciones inmutables (`V1`, `V2`, `V3`). Hibernate está en `validate`: solo valida que el esquema coincida con las entidades, nunca altera tablas. Cada cambio de esquema va en un archivo nuevo; nunca se edita uno ya aplicado porque rompería el checksum.

**Evidencia:**
- `auth-service/src/main/resources/db/migration/` — `V1`, `V2`, `V3` SQL.
- `auth-service/src/main/resources/application.properties` — `spring.jpa.hibernate.ddl-auto=validate`.
- `pendientes.txt` (FASE B) — por qué `V1` se hizo portable.

**Límite honesto:**
"Editar una migración ya aplicada rompe el checksum y la app no arranca. Eso obliga a recrear la BD para corregir errores en migraciones viejas, un costo en desarrollo rápido, pero necesario en producción."

---

## 5. ¿Cómo se crea el administrador inicial sin dejar su contraseña en el repositorio?

**Respuesta recomendada:**
El admin se crea al arrancar mediante `InitialAdminSeeder` (`CommandLineRunner`), que lee `ADMIN_PASSWORD` de la variable de entorno (`.env`), la hashea con `BCryptPasswordEncoder` y la guarda en la BD. El seeder es idempotente: si el admin ya existe, no hace nada. La contraseña nunca se guarda en git ni en migraciones SQL; `app.admin.password` no tiene default, así que si falta la variable, la app no arranca (falla rápido).

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/config/InitialAdminSeeder.java`.
- `.env.example` — `ADMIN_USERNAME` y `ADMIN_PASSWORD` sin valor real.
- `pendientes.txt` (PLAN SEEDERS + FLYWAY).

**Límite honesto:**
"La contraseña viaja en claro desde `.env` hasta la memoria del proceso al arrancar. En producción usaría un gestor de secretos (Vault, AWS Secrets Manager) y nunca pasaría credenciales en texto plano en el contenedor."

---

## 6. ¿Por qué usaron arquitectura hexagonal (ports & adapters)?

**Respuesta recomendada:**
Para desacoplar la lógica de negocio de los detalles técnicos. El paquete `domain` (modelos, enums, excepciones) no importa nada de Spring ni JPA. Los casos de uso son interfaces y los puertos de persistencia son interfaces. Así, si cambian la base de datos o el framework web, el dominio no se toca. También permite tests unitarios rápidos con Mockito sobre los puertos sin levantar base de datos.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/domain/` — sin imports de Spring.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/in/user/*UseCase.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/out/user/UserRepositoryPort.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/out/user/UserPersistencyAdapter.java`.

**Límite honesto:**
"Añade boilerplate (mappers entre domain, comandos y entidades). Para un CRUD muy simple sería overengineering, pero para un proyecto que crece y tiene múltiples bounded contexts, compensa."

---

## 7. ¿Cómo manejan los errores y qué códigos HTTP devuelven?

**Respuesta recomendada:**
Usamos `GlobalExceptionHandler` (`@RestControllerAdvice`) que traduce excepciones de dominio a respuestas JSON con formato `{timestamp, status, error, message}`. Devuelven 400 (validación, path variable inválida, JSON malformed), 404 (recurso inexistente), 409 (duplicado), 401 (sin token o credenciales mal, cuerpo vacío por default de Spring Security 7), 403 (rol insuficiente, cuerpo vacío), 405 (método no soportado) y 500 (excepción no mapeada, sin trace). Configuramos `spring.web.error.include-*=never` para no filtrar stack traces.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/exception/GlobalExceptionHandler.java`.
- `auth-service/src/main/resources/application.properties` — `spring.web.error.include-*=never`.
- `pendientes.txt` (FASE 6) — migración de `server.error.*` a `spring.web.error.*` en Spring Boot 4.

**Límite honesto:**
"Los 401 y 403 siguen con cuerpo vacío por default de Spring Security 7. Para JSON con nuestro formato haría falta `authenticationEntryPoint` + `accessDeniedHandler`. Está en deuda técnica."

---

## 8. ¿Qué bases de datos usan y por qué separadas?

**Respuesta recomendada:**
`auth-service` usa PostgreSQL 15; `customer-service` y `commercial-service` usan MySQL 8. Cada microservicio es un bounded context con su propia base de datos: auth maneja identidades y credenciales sensibles, customer y commercial son dominios distintos (clientes vs productos). No comparten tablas, lo que evita acoplamiento y permite escalar o reemplazar servicios de forma independiente. Redis se usa para la blocklist de tokens (logout).

**Evidencia:**
- `docker-compose.yml` — servicios `postgres`, `mysql`, `redis`.
- `auth-service/pom.xml` — driver PostgreSQL y `flyway-database-postgresql`.
- `customer-service/pom.xml` y `commercial-service/pom.xml` — driver MySQL y `flyway-mysql`.

**Límite honesto:**
"Tener bases de datos separadas complica las consultas que cruzan dominios (ej. listar productos con datos del cliente). Para eso se usaría comunicación entre servicios (Feign) o eventos, no joins directos entre BD."

---

## 9. ¿Qué harían para agregar paginación a `GET /users` y `GET /roles`?

**Respuesta recomendada:**
Hoy esos endpoints devuelven toda la tabla sin paginación. Para agregar paginación usaría `Pageable` y `Page` de Spring Data JPA en el puerto de salida, el servicio y el controller, cambiando el DTO de respuesta para incluir contenido y metadatos (total, página, tamaño). También agregaría parámetros de query `page` y `size`.

**Evidencia:**
- `pendientes.txt` y `todo.md` — paginación listada como deuda pendiente.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/out/user/UserRepositoryPort.java` — puerto donde se agregaría `Pageable`.
- `endpoints.md` — documenta que `GET /users` y `GET /roles` devuelven todo.

**Límite honesto:**
"Si las tablas crecen mucho, devolver todos los registros es un problema de rendimiento. La paginación es necesaria antes de llevar esto a producción con volumen real de datos."

---

## 10. ¿Cómo se comunican los microservicios entre sí?

**Respuesta recomendada:**
`commercial-service` llama a `auth-service` vía Spring Cloud OpenFeign (`AuthClient` → `GET /users/username/{username}`) para verificar el rol vigente antes de escrituras de productos. El tráfico externo entra por `gateway-service` (Spring Cloud Gateway, puerto 8080), que enruta a cada servicio interno. Los clientes leen su configuración del `config-server` (puerto 8888) al arrancar. No hay service discovery (Eureka/Consul) aún; las URLs vienen de propiedades externas por perfil.

**Evidencia:**
- `commercial-service/pom.xml` — `spring-cloud-starter-openfeign`.
- `commercial-service/.../AuthClient.java` — Feign client.
- `gateway-service/src/main/resources/application.yml` — rutas del gateway.
- `config-server/` y `config-repo/` — configuración centralizada.
- `TASKS_MICROSERVICIOS.md` — servicio discovery listado como pendiente.

**Límite honesto:**
"No hay service discovery; las URLs son estáticas por entorno. Para escalar a muchos servicios agregaría Eureka, Consul o Kubernetes DNS para descubrimiento dinámico."

---

## 11. ¿Por qué Java 25 y Spring Boot 4.1.1?

**Respuesta recomendada:**
Es la versión estable requerida por el proyecto. Usar la versión más reciente reduce deuda técnica futura y permite aprovechar características nuevas de la JVM y de Spring. La migración de Spring Boot 3 a 4 trajo cambios (p. ej. `server.error.*` → `spring.web.error.*`, `ProviderManager` sin constructor vacío, `FactorGrantedAuthority` en Security 7) que el proyecto ya maneja correctamente.

**Evidencia:**
- `auth-service/pom.xml` — `spring-boot-starter-parent 4.1.1`, `java.version 25`.
- `pendientes.txt` — documentación de cambios de Spring Boot 4.
- `presentacion.md` — stack del proyecto.

**Límite honesto:**
"Es una versión muy nueva; puede haber menos documentación y ejemplos comunitarios que en Spring Boot 3. También puede haber incompatibilidad con algunas librerías de terceros que aún no soporten Spring Boot 4 o Java 25."

---

## 12. ¿Qué tests existen y cuáles faltan?

**Respuesta recomendada:**
Solo existen `StoreApplicationTests` y `AuthServiceApplicationTests`, que levantan el contexto de Spring. Faltan `UserServiceTest` y `RoleServiceTest` con Mockito (`@Mock` sobre el puerto, `@InjectMocks` sobre el servicio). La arquitectura hexagonal está diseñada para que esos tests sean fáciles de escribir sin levantar base de datos. Falta configurar H2 o Testcontainers en `src/test/resources/application.properties`.

**Evidencia:**
- `todo.md` — tests listados como pendiente (Fase 4).
- `pendientes.txt` (FASE 4) — detalles de cómo configurar H2 y escribir los tests.
- `auth-service/src/test/java/com/fluffyyarn/store/AuthServiceApplicationTests.java`.

**Límite honesto:**
"Sin tests automatizados, cada cambio requiere regresión manual. Eso es un riesgo en producción; completar la Fase 4 de tests es prioridad antes de escalar el proyecto."

---

## 13. ¿Cómo se protegen los secretos (JWT_SECRET, DB_PASSWORD, ADMIN_PASSWORD)?

**Respuesta recomendada:**
Los secretos nunca se guardan en el repositorio. Vienen de variables de entorno cargadas desde `.env` (ignorado por `.gitignore`). `.env.example` tiene placeholders sin valor real. En `application.properties` se referencian con `${VARIABLE}` (sin default para secretos críticos, así la app falla si faltan). En `config-repo/` no se guardan secretos en texto plano; solo se referencian como variables de entorno.

**Evidencia:**
- `.env.example` — plantilla con placeholders.
- `.gitignore` — ignora `.env`.
- `auth-service/src/main/resources/application.properties` — `${JWT_SECRET}`, `${DB_PASSWORD}`, `${ADMIN_PASSWORD}`.
- `TASKS_MICROSERVICIOS.md` — reglas de uso de variables con y sin default.

**Límite honesto:**
"En desarrollo usamos `.env`, pero en producción las variables de entorno en texto plano del contenedor no son lo más seguro. Usaría un gestor de secretos (Vault, AWS Secrets Manager, Docker Secrets) e inyectaría los secretos como archivos montados o variables cifradas."

---

## 14. ¿Qué es el API Gateway y qué rutas expone?

**Respuesta recomendada:**
Es el único punto de entrada externo (puerto 8080) construido con Spring Cloud Gateway (WebFlux/Netty). Enruta `/auth/**`, `/users/**`, `/roles/**` → `auth-service`; `/customers/**` → `customer-service`; `/products/**` → `commercial-service`. Los demás servicios viven solo en la red interna de Docker Compose. El cliente no conoce la topología interna ni los puertos de cada microservicio.

**Evidencia:**
- `gateway-service/src/main/resources/application.yml` — rutas definidas.
- `docker-compose.yml` — `gateway-service` expone `8080:8080` con `depends_on` de los tres servicios backend.

**Límite honesto:**
"El gateway es un punto único de fallo y posible cuello de botella. En producción lo replicaría detrás de un balanceador y agregaría circuit breakers o timeouts por ruta."

---

## 15. ¿Cuál es el mayor riesgo o deuda técnica del proyecto hoy?

**Respuesta recomendada:**
La falta de tests automatizados (solo existen los tests de contexto). Sin `UserServiceTest` y `RoleServiceTest`, cualquier cambio en la lógica de negocio requiere regresión manual. Otros riesgos relevantes: los 401/403 sin cuerpo JSON, la falta de paginación, y que un JWT siga válido hasta expirar aunque se cambie la contraseña o se deshabilite la cuenta (mitigado parcialmente con blocklist en Redis para logout).

**Evidencia:**
- `todo.md` y `pendientes.txt` — deuda técnica documentada.
- `ONBOARDING.md` punto 3.7 — tabla de debilidades y soluciones.

**Límite honesto:**
"Conocer y documentar la deuda es el primer paso. El proyecto está en un estado donde el núcleo funciona y está probado manualmente, pero antes de llevarlo a producción con usuarios reales hay que cerrar la Fase 4 (tests), la paginación y el manejo de 401/403 con cuerpo JSON."

---

## Apéndice: Historial de commits y evolución del proyecto

Todo el historial del repositorio (130 commits) fue realizado por **argierincon** (`argierincon@gmail.com`) en la rama `main`, sin commits pendientes de push a `origin/main`. La evolución del proyecto se puede agrupar en las siguientes etapas:

### Etapa 1: Fundación y monolito inicial
- `61c3f0f` — Inicializar proyecto Spring Boot con Maven Wrapper (Java 25)
- `2a6f3d3` — Clase principal `StoreApplication`
- `f1360ec` — Conexión MySQL y propiedades JPA
- `ed16c65` — `.env.example` como plantilla de credenciales
- `5e0d4d2` — Test de carga del contexto de aplicación
- `85e1ac6` — Dockerfile multi-stage Java 25
- `202b5f1` — Stack MySQL + app con Docker Compose
- `a190bee` — README con stack, setup y variables de entorno

### Etapa 2: Módulo de identidad (diseño hexagonal)
- `eb0fe43` — Modelo de dominio `User`
- `15cbb4e` — Modelo de dominio `Role` con enum `RoleName`
- `8c0a808` / `f32824f` — Puertos de entrada y salida (roles)
- `cc156bd` / `d98786e` — `RoleService`, `RoleEntity`, JPA repository, mapper
- `d0c8e78` — Endpoints REST de roles con DTO y web mapper
- `0b652fb` / `30b5a4b` / `6c5fc18` / `9c6cf08` — Puertos de usuario (registro, creación, autenticación, password, estado)
- `85d54cd` / `116e601` / `143407d` / `728efe9` — Refactors de tipos de ID y renombrado de clase principal

### Etapa 3: Seguridad y autenticación (JWT, Spring Security 7)
- `ea17e91` / `891f509` — Parche de estado por ID en path, alias `enabled`/`isEnabled`
- `2c183e8` / `ccedcd0` / `74b5fb8` / `c407f01` — Patrón builder, factory, desacoplamiento del hash encoder
- `3186847` / `c42e2a4` — Desacoplamiento de controller vía puertos, renombrado Blacklist→Blocklist
- `b9c7621` — Migración de MySQL a PostgreSQL + configuración Redis
- `0d8c48b` / `ff89576` — Blocklist de tokens en Redis (logout real) en auth y customer

### Etapa 4: Migración a microservicios (Spring Cloud)
- `e2dfb01` — Orquestación Docker y scripts de inicialización de BD
- `915a211` — Dockerfiles para auth-service y customer-service
- `440012d` — Config Server con backend nativo + `config-repo`
- `f48dd44` — Clientes de Config Server vía `spring.config.import`
- `b7ed274` / `137786c` — Tiempo de vida de JWT externalizado, ajuste de expiración sin clock skew de Nimbus
- `c3608ff` — Toggle de lifetime JWT (60 min por defecto)
- `cf6e6bb` — Módulo `gateway-service` con rutas auth/customers
- `00a3a8a` / `31a7a7e` — commercial-service en Docker Compose, nombre de BD de customer

### Etapa 5: Módulo commercial-service (productos)
- `e5d6901` a `aaf5cd2` — Estructura base: dominio, aplicación, persistencia, REST, infraestructura
- `8d9e985` — Capa de aplicación (use cases, comandos, puertos, servicio)
- `c32ddcc` / `422ac9e` / `f9e7849` / `fc2a97a` — Persistencia, REST, seguridad/blocklist, seeder y excepciones
- `ef41bd8` — Migración Flyway V1 para tabla `products`
- `2964791` / `07e20cd` / `409f0ea` — Rutas de productos, remoción del prefijo `/commercial`
- `ab3ba23` / `c931bb7` — Integración OpenFeign con auth-service: verificación de rol en vivo (`StaleRoleException`, `ExternalServiceException`)

### Etapa 6: Observabilidad y documentación
- `fb0861a` — `RequestLoggingFilter` en los tres servicios (método, URI, código, duración)
- `9a7fa47` / `84072fc` — Documentación de requisitos de Spring Cloud Stack

### Puntos fuertes para mencionar en una entrevista
- **Consistencia:** todo el historial es de un solo autor, muestra una evolución deliberada (monolito → microservicios).
- **Arquitectura:** pasó de un proyecto único a servicios separados con bounded contexts (auth PostgreSQL, customer/commercial MySQL).
- **Spring Cloud:** agregó Config Server, API Gateway y OpenFeign como requerimiento.
- **Seguridad:** implementó JWT stateless, doble capa de autorización, blocklist en Redis y verificación de rol "en vivo" antes de escrituras destructivas.
- **Buenas prácticas:** Flyway para migraciones versionadas, Docker Compose para orquestación, secretos fuera del repo (`.env` ignorado), `ddl-auto=validate`.

---

## Apéndice 2: Mis contribuciones más relevantes (para expresar con autoridad técnica en entrevista)

A continuación, una lista de las contribuciones más relevantes del proyecto, con el impacto técnico, la evidencia en el código y una frase lista para decir en una entrevista.

---

### 1. Arquitectura hexagonal (ports & adapters) con `domain` sin Spring

**Contribución:** Diseñé e implementé la arquitectura hexagonal en cada microservicio. El paquete `domain` (modelos `User`, `Role`, enum `RoleName`, excepciones de negocio) tiene **cero dependencias de Spring ni JPA**. Los casos de uso son interfaces y los puertos de persistencia son interfaces; los adaptadores de entrada y salida viven en `infrastructure`.

**Impacto:** Desacoplamiento total de la lógica de negocio del framework y de la base de datos. Permite cambiar MySQL por PostgreSQL (como hice en `auth-service`) o Spring MVC por WebFlux sin tocar el dominio. También permite tests unitarios con Mockito sobre los puertos sin levantar base de datos.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/domain/` — sin imports de `org.springframework`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/in/user/*UseCase.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/port/out/user/UserRepositoryPort.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/out/user/UserPersistencyAdapter.java`.

**Frase para la entrevista:**
> "Implementé arquitectura hexagonal para que el dominio no dependa de Spring ni de JPA. Los controllers hablan con interfaces de casos de uso y los servicios hablan con puertos de persistencia. Eso hace que el núcleo de negocio sea independiente del framework y facilita tests y evolución futura."

---

### 2. Autenticación y autorización con JWT stateless (Spring Security 7)

**Contribución:** Implementé autenticación stateless con JWT firmados (algoritmo HS256, Nimbus), claim `roles`, expiración de 60 minutos y `SessionCreationPolicy.STATELESS`. Agregué `JwtAuthenticationConverter` para leer el claim `roles` del JWT y mapearlo a autoridades de Spring Security.

**Impacto:** Escalabilidad horizontal sin sticky sessions ni estado de sesión en el servidor. El servidor solo valida la firma en cada petición.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/security/TokenService.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/JwtConfig.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java` — `oauth2ResourceServer`, `JwtAuthenticationConverter`, `STATELESS`.

**Frase para la entrevista:**
> "Usé JWT stateless con HS256 para evitar guardar sesiones en el servidor. Cada petición trae su propio token firmado y el servidor solo valida la firma, lo que permite escalar horizontalmente sin compartir estado entre instancias."

---

### 3. Doble capa de autorización (SecurityConfig matchers + `@PreAuthorize`)

**Contribución:** Implementé defensa en profundidad: `requestMatchers` con `hasRole("ADMIN")` en `SecurityConfig` más 12 anotaciones `@PreAuthorize("hasRole('ADMIN')")` en métodos de controllers, activadas con `@EnableMethodSecurity`.

**Impacto:** Los matchers dan visibilidad centralizada de la superficie protegida; `@PreAuthorize` protege contra el error humano de agregar un endpoint y olvidarse de registrarlo en el config.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/UserController.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/role/RoleController.java`.

**Frase para la entrevista:**
> "Puse doble capa de autorización: matchers centralizados en `SecurityConfig` para ver toda la superficie de un vistazo, y `@PreAuthorize` en cada método como segunda línea de defensa. Así, si alguien agrega un endpoint y se olvida de registrarlo en el config, la anotación del método aún lo protege."

---

### 4. Registro público con rol fijo `CUSTOMER` (anti-escalada de privilegios)

**Contribución:** Diseñé `RegisterUserDto` solo con `username` y `password` (sin campo `roleName`). El servicio `UserService.registerUser` fuerza `RoleName.CUSTOMER` buscando el rol en la base de datos. Solo `ADMIN` puede crear usuarios con otros roles vía `POST /users/create`.

**Impacto:** Evita la vulnerabilidad clásica de autoasignación de rol `ADMIN` en un endpoint de registro público. El rol lo decide el sistema, no el cliente.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/identity/application/service/UserService.java:53-57`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/SecurityConfig.java`.

**Frase para la entrevista:**
> "Diseñé el registro público para que nunca acepte un rol en el body. El DTO solo tiene username y password, y el servicio asigna siempre CUSTOMER. Solo un ADMIN puede crear usuarios con otros roles. Así evito que un cliente se autoadjudique privilegios de administrador."

---

### 5. Verificación "en vivo" del rol antes de escrituras (OpenFeign + auth-service)

**Contribución:** Implementé una segunda línea de defensa en `commercial-service`: antes de `create/update/delete` de productos, consulta a `auth-service` vía OpenFeign (`GET /users/username/{username}`) el rol vigente en la base de datos. Usa un port de salida (`UserVerificationPort`) y un adaptador (`AuthLiveAdminVerifier`) para no filtrar HTTP al dominio. Es fail-closed (`StaleRoleException` → 403, `ExternalServiceException` → 503).

**Impacto:** Un JWT es una "fotografía" del login; si el rol se revoca o la cuenta se deshabilita, el token sigue válido hasta expirar. Esta verificación consulta la fuente de verdad en operaciones destructivas.

**Evidencia:**
- `commercial-service/.../application/port/out/user/UserVerificationPort.java`.
- `commercial-service/.../infrastructure/lookup/AuthLiveAdminVerifier.java`.
- `commercial-service/.../AuthClient.java`.
- `commercial-service/.../ProductService.java`.
- `commercial-service/.../StaleRoleException.java`, `ExternalServiceException.java`.

**Frase para la entrevista:**
> "Agregué una segunda línea de defensa para escrituras: antes de crear, editar o eliminar un producto, el servicio consulta a auth-service el rol vigente en la base de datos, no confía solo en el claim del JWT. Esto evita que un token desactualizado permita operaciones destructivas si el rol cambió después del login."

---

### 6. API Gateway como único punto de entrada (Spring Cloud Gateway)

**Contribución:** Implementé `gateway-service` con Spring Cloud Gateway (WebFlux/Netty) en el puerto 8080. Enruta `/auth/**`, `/users/**`, `/roles/**` → `auth-service`; `/customers/**` → `customer-service`; `/products/**` → `commercial-service`. Es el único servicio expuesto externamente.

**Impacto:** El cliente no conoce la topología interna ni los puertos de cada microservicio. Un solo puerto expuesto reduce la superficie de ataque y centraliza filtros transversales (logging, CORS, rate limiting).

**Evidencia:**
- `gateway-service/src/main/java/com/fluffyyarn/store/GatewayServiceApplication.java`.
- `gateway-service/src/main/resources/application.yml`.
- `docker-compose.yml` — servicio `gateway-service` expone `8080:8080`.

**Frase para la entrevista:**
> "Puse un API Gateway como única puerta de entrada. El cliente llama al puerto 8080 y el gateway enruta internamente al servicio correcto. Esto oculta la topología interna, reduce la superficie de ataque y centraliza filtros transversales."

---

### 7. Spring Cloud Config Server (configuración centralizada)

**Contribución:** Implementé `config-server` con backend nativo leyendo de `config-repo/`. Cada servicio cliente descarga sus propiedades al arrancar según `spring.application.name` y perfil activo (dev/prod) vía `spring.config.import`. Los secretos nunca se guardan en `config-repo/`; vienen de variables de entorno en `.env`.

**Impacto:** Configuración externalizada y versionada. Cambiar de entorno no requiere tocar código ni recompilar. El mismo binario se promueve de dev a prod solo cambiando el perfil y las variables de entorno.

**Evidencia:**
- `config-server/` — `ConfigServerApplication.java` con `@EnableConfigServer`.
- `config-repo/` — archivos `.properties` por servicio y perfil.
- `auth-service/pom.xml`, `customer-service/pom.xml` — `spring-cloud-starter-config`.

**Frase para la entrevista:**
> "Implementé un Config Server para centralizar la configuración por servicio y perfil. Los secretos nunca se guardan en el repo; vienen de variables de entorno en `.env`. Esto permite promover el mismo binario de dev a prod sin recompilar."

---

### 8. Flyway para migraciones de base de datos (`ddl-auto=validate`)

**Contribución:** Configuré Flyway con migraciones versionadas (`V1`, `V2`, `V3`) y `spring.jpa.hibernate.ddl-auto=validate`. Hibernate solo valida el esquema, nunca altera tablas. Hice `V1` portable (sin backticks, sin `ENGINE`/`CHARSET`/`COLLATE`, índice aparte).

**Impacto:** Control de versiones del esquema. En producción, `ddl-auto=update` es peligroso porque JPA puede destruir datos. Flyway garantiza que todos los entornos tengan el mismo DDL y que las migraciones ya aplicadas son inmutables (checksum).

**Evidencia:**
- `auth-service/src/main/resources/db/migration/` — `V1`, `V2`, `V3`.
- `auth-service/src/main/resources/application.properties` — `spring.jpa.hibernate.ddl-auto=validate`.

**Frase para la entrevista:**
> "Usé Flyway con `ddl-auto=validate` para que el esquema sea versionado e inmutable. Hibernate solo valida, nunca crea ni altera tablas. Cada cambio de esquema va en un archivo de migración nuevo; nunca se edita uno ya aplicado porque rompería el checksum."

---

### 9. Blocklist de tokens en Redis (logout real)

**Contribución:** Implementé blocklist de tokens en Redis para logout real. Cada JWT lleva `jti` (UUID). Al hacer logout, el `jti` se guarda en Redis con TTL igual al tiempo restante de expiración. Un filtro revisa si el `jti` está bloqueado antes de autorizar. Implementado en `auth-service` y `customer-service`.

**Impacto:** Resuelve el problema de los JWT stateless: no se pueden invalidar fácilmente. Con el `jti` en Redis, se puede revocar un token individual antes de que expire. Es eficiente (UUID pequeño vs token completo) y escalable.

**Evidencia:**
- `auth-service/.../security/TokenBlocklistService.java`, `TokenBlocklistFilter.java`.
- `auth-service/.../AuthController.java` — endpoint `POST /auth/logout`.
- `customer-service/.../security/SecurityConfig.java` — mismo filtro adaptado.
- `redis` en `docker-compose.yml`.

**Frase para la entrevista:**
> "Implementé una blocklist de tokens en Redis usando el `jti` de cada JWT para lograr logout real. Así se puede revocar un token individual antes de que expire, resolviendo la limitación de los JWT stateless."

---

### 10. Migración de `auth-service` de MySQL a PostgreSQL + Docker Compose multi-servicio

**Contribución:** Migré `auth-service` de MySQL a PostgreSQL (driver, dialecto, migraciones Flyway para PostgreSQL). Configuré Docker Compose con `mysql`, `postgres`, `redis`, `config-server`, `auth-service`, `customer-service`, `commercial-service` y `gateway-service`, cada uno con `healthcheck` y `depends_on` con `condition: service_healthy`.

**Impacto:** Separación de bounded contexts con bases de datos diferentes (PostgreSQL para auth, MySQL para customer y commercial). Orquestación completa lista para levantar con un solo comando.

**Evidencia:**
- `auth-service/pom.xml` — driver PostgreSQL, `flyway-database-postgresql`, `spring-boot-flyway`.
- `docker-compose.yml` — todos los servicios con healthchecks y dependencias ordenadas.

**Frase para la entrevista:**
> "Migré auth-service de MySQL a PostgreSQL y orquesté todo el stack con Docker Compose, incluyendo healthchecks y dependencias ordenadas entre servicios. Cada bounded context tiene su propia base de datos, evitando acoplamiento."

---

### 11. `RequestLoggingFilter` en los tres servicios (observabilidad)

**Contribución:** Implementé un `RequestLoggingFilter` (`OncePerRequestFilter`, `@Order(Ordered.HIGHEST_PRECEDENCE)`) replicado en `auth-service`, `customer-service` y `commercial-service`. Loguea método, URI, código de respuesta y duración en un bloque `finally` para que aparezca aunque el request falle. Configuración de niveles de log por perfil en `config-repo/`.

**Impacto:** Observabilidad común en un entorno de microservicios. Permite diagnosticar fallos (503, 403) entre servicios sin estar a ciegas. Formato uniforme para filtrar logs en Docker Compose.

**Evidencia:**
- `auth-service/.../infrastructure/config/RequestLoggingFilter.java`.
- `customer-service/.../security/infrastructure/config/RequestLoggingFilter.java`.
- `commercial-service/.../security/infrastructure/config/RequestLoggingFilter.java`.
- `config-repo/*-prod.properties` — nivel `INFO` del filtro en producción.

**Frase para la entrevista:**
> "Implementé un filtro de logging de requests en cada microservicio que registra método, URI, código y duración, incluso cuando el request falla. Esto da observabilidad común en un entorno distribuido y facilita diagnosticar fallos entre servicios."

---

### 12. Manejo global de errores con `GlobalExceptionHandler`

**Contribución:** Implementé `GlobalExceptionHandler` (`@RestControllerAdvice`) que traduce excepciones de dominio a respuestas JSON con formato `{timestamp, status, error, message}`. Configuré `spring.web.error.include-*=never` (corrigiendo el error de usar `server.error.*`, que no funciona en Spring Boot 4) para no filtrar stack traces ni detalles internos.

**Impacto:** El cliente recibe un contrato de error estable en vez de HTML de error del framework ni stack traces con información sensible.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/exception/GlobalExceptionHandler.java`.
- `auth-service/src/main/resources/application.properties` — `spring.web.error.include-*=never`.

**Frase para la entrevista:**
> "Implementé un manejador global de errores que traduce excepciones de dominio a respuestas JSON con formato controlado `{timestamp, status, error, message}`. También corregí el uso de `spring.web.error.*` en vez de `server.error.*`, que no funciona en Spring Boot 4, para evitar filtrar stack traces al cliente."

---

### 13. Seeder idempotente del administrador desde `.env` (`InitialAdminSeeder`)

**Contribución:** Implementé `InitialAdminSeeder` (`CommandLineRunner`) que lee `ADMIN_PASSWORD` de `.env`, la hashea con `BCryptPasswordEncoder` y la guarda en la base de datos. Es idempotente: si el admin ya existe, no hace nada. La contraseña nunca se guarda en git ni en migraciones Flyway.

**Impacto:** Evita guardar credenciales versionadas en el repositorio. `app.admin.password` no tiene default, así que si falta la variable, la app no arranca (falla rápido en vez de crear un admin con contraseña vacía).

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/config/InitialAdminSeeder.java`.
- `.env.example` — `ADMIN_USERNAME` y `ADMIN_PASSWORD` sin valor real.

**Frase para la entrevista:**
> "El admin no se crea en una migración SQL porque eso obligaría a guardar su hash versionado en git. En su lugar, uso un `CommandLineRunner` que lee la contraseña de `.env`, la hashea con BCrypt y la guarda al arrancar. El seeder es idempotente, así que reiniciar no pisa contraseñas cambiadas después."

---

### 14. DTOs separados por endpoint (sin DTO genérico)

**Contribución:** Eliminé el DTO genérico `AuthenticateUserDto` y creé un DTO propio por endpoint: `RegisterUserDto`, `CreateUserDto`, `ChangePasswordDto`, `ToggleStatusDto`, `UpdateUserDto`, `UpdateRoleDto`, `RoleDto`, `UserResponseDto`, `LoginRequestDto` (record anidado en `AuthController`).

**Impacto:** Cada contrato es explícito y evita que un endpoint reciba campos que no debería (ej. registro público aceptando `roleName` y permitiendo autoasignación de `ADMIN`). Cada validación es la correcta para esa operación.

**Evidencia:**
- `auth-service/src/main/java/com/fluffyyarn/store/identity/infrastructure/adapter/in/user/RegisterUserDto.java`.
- `auth-service/src/main/java/com/fluffyyarn/store/security/AuthController.java` — `LoginRequestDto` record.

**Frase para la entrevista:**
> "Cada endpoint tiene su propio DTO en vez de uno genérico. Así el registro público no acepta `roleName`, el cambio de password tiene su propia validación de longitud, y cada contrato es explícito. Esto evita que un cliente envíe campos que no debería."

---

> Documento generado como parte del onboarding de la plataforma (puntos 1, 2, 3, 4 y 5 de 5, más apéndice de historial de contribuciones). Completo.

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol en el proyecto

Fui el **único desarrollador y arquitecto** de Fluffy Yarn Store. Asumí la responsabilidad end-to-end de la plataforma: desde la definición del stack tecnológico y la arquitectura hasta la implementación de cada microservicio, la orquestación con Docker Compose, la seguridad, las migraciones de base de datos y la documentación técnica.

No hubo equipo detrás: cada decisión, cada commit y cada línea de código en los 130 commits del repositorio son míos. Esto significa que puedo hablar con autoridad de cualquier parte del sistema, desde el dominio hasta la infraestructura.

### Áreas que cubrí personalmente

| Área | Qué hice |
|---|---|
| **Arquitectura** | Diseñé la arquitectura hexagonal (ports & adapters) con bounded contexts por microservicio. |
| **Backend** | Implementé `auth-service`, `customer-service`, `commercial-service`, `gateway-service` y `config-server` con Java 25 y Spring Boot 4.1.1. |
| **Seguridad** | JWT stateless (HS256), doble capa de autorización, blocklist en Redis, anti-escalada de privilegios, `InitialAdminSeeder`. |
| **Base de datos** | Flyway con migraciones versionadas, `ddl-auto=validate`, separación PostgreSQL (auth) / MySQL (customer, commercial). |
| **Infraestructura** | Docker Compose con healthchecks y dependencias ordenadas, Dockerfiles multi-stage, Podman. |
| **Comunicación entre servicios** | OpenFeign para verificación de rol en vivo, API Gateway como único punto de entrada. |
| **Configuración** | Spring Cloud Config Server con `config-repo/` centralizado, secretos fuera del repo (`.env`). |
| **Observabilidad** | `RequestLoggingFilter` en los tres servicios, configuración de logs por perfil. |
| **Documentación** | `endpoints.md`, `presentacion.md`, `pendientes.txt`, `todo.md`, `TASKS_MICROSERVICIOS.md`, `HISTORIAL_DE_CAMBIOS.md`, `ONBOARDING.md`. |

---

## Aprendizajes clave

### 1. Arquitectura hexagonal no es gratis, pero paga a mediano plazo

Al principio pensé que los mappers entre `domain`, comandos y entidades eran boilerplate innecesario. Cuando tuve que migrar `auth-service` de MySQL a PostgreSQL, me di cuenta de que el dominio ni se enteró: solo cambié el driver, el dialecto y las migraciones Flyway. La inversión en separación de capas se recuperó con creces en esa migración.

### 2. JWT stateless tiene una trampa oculta: no se pueden revocar fácilmente

Implementé JWT stateless por escalabilidad, pero pronto descubrí que si un usuario cambia su contraseña o se le revoca un rol, el token sigue válido hasta expirar (60 min). Eso me obligó a agregar una segunda línea de defensa (verificación de rol en vivo vía OpenFeign) y una blocklist en Redis para logout real. Aprendí que JWT no es una solución mágica para todo: hay que pensar en la revocación desde el día uno.

### 3. Los secretos nunca van en el repo, ni siquiera "temporal"

Desde el inicio puse `.env` en `.gitignore` y usé `.env.example` con placeholders. También aprendí que `config-repo/` nunca debe contener contraseñas ni JWT_SECRET en texto plano. Los secretos viajan por variables de entorno, y si falta uno crítico (como `ADMIN_PASSWORD`), la app debe fallar rápido al arrancar en vez de arrancar insegura.

### 4. Flyway + `ddl-auto=validate` es la combinación correcta para producción

Inicialmente consideré `ddl-auto=update`, pero entendí que en producción es peligroso: JPA puede destruir datos o crear columnas inesperadas. Flyway da control de versiones del esquema y las migraciones aplicadas son inmutables (checksum). Aprendí que editar una migración ya aplicada rompe el checksum y la app no arranca, así que los cambios de esquema siempre van en archivos nuevos (`V4`, `V5`, etc.).

### 5. La doble capa de autorización no es redundancia, es madurez

Al principio pensé que poner `@PreAuthorize` en cada método era repetitivo si ya tenía `SecurityConfig` con matchers. Después entendí que los matchers dan visibilidad centralizada (de un vistazo ves toda la superficie protegida) y `@PreAuthorize` protege contra el error humano de agregar un endpoint y olvidarse de registrarlo en el config. Son dos capas con propósitos distintos.

### 6. Un API Gateway oculta complejidad, pero es un punto único de fallo

Implementé `gateway-service` como único punto de entrada (puerto 8080). Esto simplifica al cliente y reduce la superficie de ataque, pero también crea un cuello de botella y un punto único de fallo. En producción lo replicaría detrás de un balanceador y agregaría circuit breakers o timeouts por ruta.

### 7. Documentar decisiones es tan importante como el código

Mantener `pendientes.txt`, `HISTORIAL_DE_CAMBIOS.md` y `todo.md` actualizados me evitó repetir errores ya discutidos y me dio claridad sobre qué está resuelto y qué está en deuda. En una entrevista, mostrar que documentas decisiones técnicas demuestra madurez y pensamiento sistémico, no solo capacidad de codificar.

### 8. Spring Boot 4 trae cambios reales que hay conocer

Migrar de Spring Boot 3 a 4 no es solo cambiar un número de versión: `server.error.*` se deprecó en favor de `spring.web.error.*`, `ProviderManager` ya no tiene constructor vacío, y Spring Security 7 agrega `FactorGrantedAuthority` que puede contaminar los claims del JWT si no se filtra. Aprendí a leer las notas de versión y probar contra el framework real, no asumir que lo que funcionaba en una versión anterior sigue funcionando.

### 9. Los tests no son opcionales, aunque al principio los dejé para el final

Solo existen tests de contexto (`StoreApplicationTests`, `AuthServiceApplicationTests`). Faltan `UserServiceTest` y `RoleServiceTest` con Mockito sobre los puertos. La arquitectura hexagonal los hace fáciles de escribir, pero no los hice. Aprendí que los tests automatizados no son un "bonito tener": son un requisito antes de llevar algo a producción con usuarios reales.

### 10. Ser el único desarrollador te obliga a ser tanto arquitecto como ejecutor

Sin equipo detrás, tuve que tomar todas las decisiones yo mismo: stack, arquitectura, seguridad, infraestructura, documentación. Eso me dio una visión completa del sistema, pero también me enseñó que sin code reviews ni discusiones técnicas, es fácil pasar por alto cosas (como la falta de paginación o los 401/403 sin cuerpo JSON). En el futuro, buscaría revisiones de código externas aunque trabaje en proyectos pequeños.

---

## Resumen ejecutivo para una entrevista

> "Fui el desarrollador único y arquitecto de Fluffy Yarn Store, una plataforma de e-commerce en microservicios con Java 25, Spring Boot 4.1.1 y Spring Cloud. Implementé arquitectura hexagonal con bounded contexts, autenticación JWT stateless con doble capa de autorización, verificación de rol en vivo antes de escrituras destructivas, API Gateway como único punto de entrada, Config Server para configuración centralizada, Flyway para migraciones versionadas, blocklist en Redis para logout real, y orquestación completa con Docker Compose. Asumí todo el ciclo: diseño, código, infraestructura, seguridad y documentación. Los principales aprendizajes fueron el valor de la arquitectura hexagonal para migraciones de BD, la necesidad de pensar en la revocación de JWT desde el día uno, y que documentar decisiones técnicas es señal de madurez ingenieril."

---