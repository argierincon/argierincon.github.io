# 1. ONBOARDING DE LA PLATAFORMA

última actualización: viernes 11 de diciembre de 2026, 8:17pm

## 1. ¿Qué es el proyecto?

**Lumina Backend** es el servidor de API REST que potencia la plataforma de comercio electrónico **Lumina**, una tienda especializada en velas aromáticas y velas personalizadas ("Crea tu Lumina"). Está construido con **Java 21**, **Spring Boot 3.5.0**, **Spring Data JPA**, **Spring Security**, **JWT (jjwt 0.12.6)** y **MySQL 8**, empaquetado con **Maven** y listo para contenedorizarse con **Docker**.

Es el backend de una experiencia de compra online donde los usuarios pueden explorar un catálogo de velas, crear velas personalizadas con intención, aroma, color y mensaje, registrar cuentas, iniciar sesión y realizar pedidos con cálculo automático de precios, impuestos y descuento de stock.

## 2. ¿Qué hace y para qué sirve?

Sirve como la capa lógica y de persistencia de la plataforma Lumina. Expone **20 endpoints REST** organizados en 4 dominios:

| Dominio | Responsabilidad |
|---|---|
| **Usuarios** | Registro de cuentas, inicio de sesión, consulta, edición y eliminación de usuarios. |
| **Productos** | Catálogo público de velas con filtros por categoría y disponibilidad, búsqueda por slug y CRUD administrativo. |
| **Pedidos** | Creación de pedidos con cálculo de subtotal, impuestos y total, consulta y cambio de estado con devolución de stock ante cancelaciones. |
| **Velas personalizadas** | Creación, consulta y eliminación de velas a medida ("Crea tu Lumina") vinculadas a un usuario. |

Funcionalidades clave:
- Autenticación y autorización basada en **JWT** con roles `ADMIN`, `CUSTOMER` y `STAFF`.
- Contraseñas cifradas con **BCrypt**.
- Manejo global de errores con respuestas estandarizadas (`ApiError`).
- Documentación automática de la API con **Swagger / OpenAPI 3** (SpringDoc).
- Inicialización automática de roles y usuario administrador de prueba al arrancar.
- CORS configurado para entornos de desarrollo (`localhost:3000`, `localhost:5500`, etc.) y producción (GitHub Pages).

## 3. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

La plataforma **Lumina** atiende la necesidad de un canal de venta digital directo al consumidor para un negocio de velas artesanales y personalizadas. Específicamente resuelve:

1. **Falta de presencia digital**: Muchos pequeños negocios de productos artesanales dependen exclusivamente de ventas físicas o redes sociales sin un catálogo estructurado ni carrito de compras. Lumina brinda un e-commerce propio.
2. **Diferenciación mediante personalización**: A diferencia de tiendas genéricas, permite a los clientes crear velas personalizadas (intención, aroma, diseño, color, mensaje), un servicio de valor agregado difícil de gestionar sin un backend dedicado.
3. **Control de inventario y pedidos**: El backend gestiona stock en tiempo real, descuenta unidades al crear pedidos y devuelve el stock cuando un pedido se cancela, evitando ventas de productos sin disponibilidad.
4. **Seguridad y roles**: Separa claramente el acceso de clientes, staff y administradores, protegiendo operaciones sensibles (gestión de productos, usuarios y estados de pedidos) detrás de autenticación JWT.

### ¿Es un problema real en el mercado?

**Sí.** Es un problema real y validado:

- El **comercio electrónico de nicho y productos artesanales** crece continuamente; los consumidores buscan experiencias de compra personalizadas y productos con propósito (bienestar, aromaterapia, regalos personalizados).
- La **personalización de productos** es una tendencia de mercado importante: los clientes pagan más por productos adaptados a sus necesidades y mensajes personales.
- Pequeños y medianos negocios develan la necesidad de **herramientas asequibles** para gestionar inventario, pedidos y clientes sin depender de plataformas costosas o marketplaces que cobran comisiones altas.
- La **seguridad y el manejo de roles** son requisitos reales para cualquier negocio que maneje datos de clientes y transacciones.

En resumen, Lumina no es solo un CRUD genérico: responde a una oportunidad de mercado concreta —una tienda de velas con foco en bienestar y personalización— y entrega la infraestructura técnica necesaria para operarla de forma segura y escalable.

---

## 4. Estructura del proyecto

El código fuente reside en `src/main/java/com/lumina` y sigue una **arquitectura por capas (layered architecture)**. La migración de paquetes por dominio (`usuario`, `producto`, `pedido`, `vela`, `common`) a paquetes por capa ya está completada.

```
src/main/java/com/lumina
├── LuminaApiApplication.java          # Clase principal (Spring Boot)
├── config/                            # Capa de configuración
│   ├── DataInitializer.java           # Crea roles iniciales y usuario admin de prueba
│   └── WebConfig.java                 # Bean PasswordEncoder (BCrypt)
├── controller/                        # Capa de controladores REST
│   ├── AuthController.java            # POST /api/login, POST /api/registro
│   ├── UserController.java            # CRUD de usuarios
│   ├── ProductController.java         # CRUD de productos y catálogo
│   ├── OrderController.java           # Gestión de pedidos
│   └── CustomCandleController.java    # Velas personalizadas
├── dto/                               # Objetos de transferencia de datos
│   ├── request/                       # DTOs de entrada (validados con Jakarta Validation)
│   └── response/                      # DTOs de salida (incluye ApiError)
├── cors/                              # Configuración CORS (CorsConfig)
├── exception/                         # Excepciones personalizadas y GlobalExceptionHandler
├── model/                             # Entidades JPA y enums
│   ├── AppUser.java
│   ├── CustomCandle.java
│   ├── OrderItem.java
│   ├── OrderStatus.java               # Enum: PENDING, CONFIRMED, PREPARING, COMPLETED, CANCELLED
│   ├── Product.java
│   ├── Role.java
│   └── UserOrder.java
├── repository/                        # Interfaces Spring Data JPA (JpaRepository)
│   ├── AppUserRepository.java
│   ├── CustomCandleRepository.java
│   ├── OrderItemRepository.java
│   ├── OrderRepository.java
│   ├── ProductRepository.java
│   ├── RoleRepository.java
│   └── UserOrderRepository.java
├── security/                          # Capa de seguridad JWT
│   ├── JwtUtil.java                   # Genera, valida y extrae datos del JWT
│   ├── JwtFilter.java                 # Filtro que valida Authorization: Bearer
│   ├── SecurityConfig.java            # Cadena de filtros stateless, reglas por URL y rol
│   ├── RestAuthenticationEntryPoint.java  # Manejo 401
│   └── RestAccessDeniedHandler.java   # Manejo 403
├── service/                           # Capa de lógica de negocio
│   ├── CustomCandleService.java
│   ├── OrderService.java
│   ├── ProductService.java
│   └── UserService.java
└── util/                              # Utilidades de soporte
    └── SlugUtil.java                  # Generación de slugs para productos
```

### Flujo de dependencias entre capas

```
controller  →  service  →  repository  →  model
   ↑           ↑           ↑
   │           │           └── exception
   │           └── dto.request / dto.response / model / util
   └── dto.request / dto.response / service
```

Reglas de diseño:
- **Controller** solo depende de `service` y `dto`. No contiene lógica de negocio.
- **Service** depende de `repository`, `model`, `dto.request`, `dto.response`, `exception`, `util`. Contiene la lógica de negocio y transacciones (`@Transactional`).
- **Repository** depende solo de `model`. Acceso a datos mediante Spring Data JPA.
- **Exception** depende de `dto.response` (`ApiError` en `GlobalExceptionHandler`).
- Prohibido: dependencias hacia atrás (service no llama a controller; repository no llama a service).

### Entidades del MVP

| Entidad | Tabla | Descripción |
|---|---|---|
| `Role` | `role` | Roles de usuario: ADMIN, CUSTOMER, STAFF |
| `AppUser` | `app_user` | Usuarios registrados (nombre, teléfono, email, contraseña hash, rol) |
| `Product` | `product` | Catálogo de velas (nombre, slug, categoría, aroma, precio, stock) |
| `CustomCandle` | `custom_candle` | Velas personalizadas creadas por usuarios |
| `UserOrder` | `user_order` | Pedidos con número, subtotal, impuestos, total y estado |
| `OrderItem` | `order_item` | Ítems de pedido (producto o vela personalizada, cantidad, precio unitario) |

Nota: No existen tablas para categorías, cupones, carrito, favoritos ni contactos (se eliminaron en el refactor del MVP estricto).

## 5. Arquitectura técnica

- **Patrón:** Arquitectura por capas (layered architecture) con separación clara de responsabilidades.
- **Framework:** Spring Boot 3.5.0 (Java 21).
- **Web:** Spring MVC para controladores REST (`@RestController`, `@RequestMapping`).
- **Persistencia:** Spring Data JPA + Hibernate sobre MySQL 8 (`spring.jpa.hibernate.ddl-auto=update`).
- **Seguridad:** Spring Security stateless + JWT (jjwt 0.12.6, algoritmo HS256), `@PreAuthorize` para control de acceso por rol, CSRF deshabilitado.
- **Validación:** Jakarta Validation (`@NotBlank`, `@Pattern`, etc.) en DTOs de request.
- **Manejo de errores:** `GlobalExceptionHandler` con respuestas estandarizadas (`ApiError`) y códigos HTTP 400, 401, 403, 404, 409.
- **Documentación de API:** SpringDoc OpenAPI 3 / Swagger UI (`/swagger-ui.html`, `/api-docs`).
- **Build:** Maven (`pom.xml`), empaquetado como JAR ejecutable.
- **Contenedorización:** Dockerfile multi-etapa (build con Maven + ejecución con JRE 21), puerto 8080.
- **Idioma:** Código, comentarios, mensajes de error y documentación en español.

## 6. Entorno de ejecución

### Requisitos previos

| Herramienta | Versión | Notas |
|---|---|---|
| JDK | 21 | Requerido para compilar y ejecutar |
| Maven | 3.9.x | Gestión de dependencias y build |
| MySQL | 8 | Base de datos relacional (local o Docker/Podman) |
| Docker | opcional | Para contenedorizar la aplicación |

### Variables de entorno

Se configuran mediante un archivo `.env` (no se sube al repositorio, está en `.gitignore`). Copiar `.env.example` a `.env` y ajustar:

```properties
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_DATABASE=lumina
MYSQL_ROOT_PASSWORD=tu_password_root
JWT_SECRET=clave_larga_de_minimo_32_caracteres
```

### Pasos para ejecutar localmente

1. **Iniciar MySQL** en `localhost:3306`.
2. **Inicializar la base de datos** con los scripts de `database/`:
   ```bash
   ./database/init-db.sh
   ```
   Ejecuta `01_schema.sql` (crea tablas) y `02_seed.sql` (datos de ejemplo: roles y productos).
3. **Copiar variables de entorno:**
   ```bash
   cp .env.example .env
   # editar .env con tus valores
   ```
4. **Ejecutar la aplicación:**
   ```bash
   mvn spring-boot:run
   ```
   La API queda disponible en `http://localhost:8080`.

### Perfiles y bases de datos alternativas

El proyecto soporta ejecución con **H2** (base de datos en memoria) para pruebas rápidas sin MySQL:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2 -Dspring-boot.run.arguments=--server.port=18080
```

### Docker

Construir y ejecutar la imagen:

```bash
docker build -t lumina-backend .
docker run -p 8080:8080 --env-file .env lumina-backend
```

### Endpoints principales (20 en total)

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/api/registro` | Público | Crear cuenta (rol CUSTOMER) |
| POST | `/api/login` | Público | Autenticación, devuelve JWT |
| GET | `/api/usuarios` | ADMIN | Listar usuarios |
| GET | `/api/usuarios/{id}` | Autenticado | Consultar usuario |
| PUT | `/api/usuarios/{id}` | Autenticado | Editar nombre y teléfono |
| DELETE | `/api/usuarios/{id}` | ADMIN | Eliminar usuario |
| GET | `/api/productos` | Público | Listar productos (filtros: categoría, disponibles) |
| GET | `/api/productos/{id}` | Público | Consultar producto |
| GET | `/api/productos/slug/{slug}` | Público | Consultar producto por slug |
| POST | `/api/productos` | ADMIN | Crear producto |
| PUT | `/api/productos/{id}` | ADMIN | Editar producto |
| DELETE | `/api/productos/{id}` | ADMIN | Eliminar producto |
| POST | `/api/pedidos` | Autenticado | Crear pedido (calcula precios, descuenta stock) |
| GET | `/api/pedidos` | Autenticado | Listar pedidos (filtro opcional `?usuarioId=`) |
| GET | `/api/pedidos/{id}` | Autenticado | Consultar pedido |
| PUT | `/api/pedidos/{id}/estado` | ADMIN/STAFF | Cambiar estado del pedido |
| POST | `/api/velas-personalizadas` | Autenticado | Crear vela personalizada |
| GET | `/api/velas-personalizadas` | Autenticado | Listar velas de un usuario (`?usuarioId=`) |
| GET | `/api/velas-personalizadas/{id}` | Autenticado | Consultar vela personalizada |
| DELETE | `/api/velas-personalizadas/{id}` | Autenticado | Eliminar vela personalizada |

Estados válidos de pedido: `PENDING`, `CONFIRMED`, `PREPARING`, `COMPLETED`, `CANCELLED`. Todo pedido nuevo inicia en `PENDING`.

### Documentación adicional en el repositorio

- `README.md` — Guía de inicio rápido y referencia de endpoints.
- `CAPA_SEGURIDAD_JWT.md` — Detalle de la implementación de autenticación y autorización JWT.
- `MIGRACION_CAPAS.md` — Plan y estrategia de la migración a arquitectura por capas.
- `MIGRACION_CAPAS_PASO_A_PASO.md` — Guía detallada paso a paso por rol (A–E).
- `MVP_IMPLEMENTACION.md` — Refactor al MVP estricto (entidades finales, eliminación de paquetes fuera de alcance).
- `PLAN_SWAGGER.md` — Plan de implementación de Swagger / OpenAPI 3.
- `database/01_schema.sql` — Esquema de base de datos.
- `database/02_seed.sql` — Datos iniciales (roles y productos de ejemplo).
- `bruno/` — Colección de pruebas de API en formato Bruno.

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

Esta sección está pensada para que cualquier persona nueva que se sume al equipo entienda rápidamente cómo trabaja el proyecto, cuáles son las reglas de colaboración y por dónde empezar a contribuir sin romper nada.

---

## 2.1 Primeros pasos: levantando el entorno en menos de 30 minutos

1. **Clona el repositorio y entra a la carpeta del backend:**
   ```bash
   git clone <url-del-repositorio>
   cd LUMINA/lumina-backend
   ```

2. **Instala los requisitos:**
   - JDK 21
   - Maven 3.9.x
   - MySQL 8 (o Docker si prefieres correr la base de datos en contenedor)

3. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   # Edita .env con tu contraseña de root de MySQL y un JWT_SECRET de al menos 32 caracteres
   ```

4. **Inicializa la base de datos:**
   ```bash
   ./database/init-db.sh
   ```

5. **Ejecuta la aplicación:**
   ```bash
   mvn spring-boot:run
   ```
   La API quedará en `http://localhost:8080`. Puedes probar los endpoints públicos sin token: `GET /api/productos`, `POST /api/registro`, `POST /api/login`.

6. **Prueba con Swagger:**
   Abre `http://localhost:8080/swagger-ui.html` en el navegador para explorar y ejecutar los endpoints documentados.

---

## 2.2 Cómo está organizado el equipo (roles y responsabilidades)

El proyecto se manejó originalmente con una estrategia de 5 roles para la migración a arquitectura por capas. Conocerlos ayuda a saber quién es responsable de qué parte del código:

| Rol | Responsabilidad | Paquetes principales |
|---|---|---|
| **A — Modelo y utilidades** | Entidades JPA, enums y utilidades | `com.lumina.model`, `com.lumina.util` |
| **B — Persistencia, excepciones y configuración** | Repositorios, excepciones, CORS, config | `com.lumina.repository`, `com.lumina.exception`, `com.lumina.cors`, `com.lumina.config` |
| **C — Servicios y DTOs de entrada** | Lógica de negocio y DTOs de request | `com.lumina.service`, `com.lumina.dto.request` |
| **D — Controladores y DTOs de salida** | Endpoints REST y DTOs de response | `com.lumina.controller`, `com.lumina.dto.response` |
| **E — Seguridad y autenticación** | JWT, filtros de seguridad, reglas por rol | `com.lumina.security` |

Aunque ya no se trabajen en ramas separadas por rol, es útil saber que:
- Los **controladores** solo orchestran: reciben peticiones, llaman al servicio y devuelven respuesta. Nunca contienen lógica de negocio.
- Los **servicios** son el cerebro: contienen la lógica de negocio, transacciones (`@Transactional`) y validaciones de reglas.
- Los **repositorios** solo hablan con la base de datos mediante Spring Data JPA.
- La **seguridad** es transversal: JWT, filtros y autorización por rol (`@PreAuthorize`).

---

## 2.3 Flujo de trabajo con Git

El proyecto sigue una estrategia de ramas basada en integración progresiva:

1. **Rama principal:** `main` es la rama estable. Nunca se hace push directo a `main`.
2. **Rama de integración:** `refactor/capa-integration` es donde se unen los cambios antes de pasar a `main`.
3. **Ramas de feature:** Cada integrante crea su propia rama a partir de `refactor/capa-integration` (o de `main`, según el contexto actual):
   ```bash
   git switch main
   git pull
   git switch -c feature/nombre-de-tu-tarea
   ```
4. **Pull Requests:** Abre un PR hacia la rama base correspondiente. Los PR se revisan y se prueban antes de mergear.
5. **Regla de oro:** No hacer reemplazo global de paquetes ni renombrar clases sin coordinar con el equipo, porque rompe imports en múltiples archivos.

---

## 2.4 Reglas de oro del código (léelo antes de tu primer commit)

1. **No romper la arquitectura por capas.** Dependencias válidas:
   - `controller → service → repository → model`
   - `service` puede usar `dto.request`, `dto.response`, `exception`, `util`
   - `exception` depende de `dto.response` (`ApiError`)
   - **Prohibido:** dependencias hacia atrás (service no llama a controller, repository no llama a service)

2. **No cambiar nombres de clases, métodos, records ni firmas de métodos** sin avisar al equipo. Los contratos de API y los imports dependen de ellos.

3. **No tocar `pom.xml`, `application.properties` ni `application-h2.properties`** sin coordinación, ya que afectan a todo el equipo.

4. **Usar `git mv`** al mover archivos para conservar el historial de Git.

5. **Actualizar primero el `package` y luego los imports** al mover una clase a otro paquete.

6. **Código, comentarios, mensajes de error y documentación en español.** El proyecto funciona completamente en español.

7. **Los DTOs son records inmutables.** No añadas setters ni lógica dentro de los DTOs.

8. **Las contraseñas nunca se guardan en texto plano.** Siempre usan BCrypt mediante `PasswordEncoder`.

9. **No subir `.env`, `.env-prod` ni archivos con secretos reales.** Están en `.gitignore`.

---

## 2.5 Dónde está cada cosa (mapa rápido para nuevos integrantes)

| Si necesitas... | Ve a este paquete/archivo |
|---|---|
| Crear o modificar un endpoint REST | `com.lumina.controller` |
| Añadir lógica de negocio o transacciones | `com.lumina.service` |
| Consultar o guardar en la base de datos | `com.lumina.repository` |
| Definir una entidad o enum | `com.lumina.model` |
| Crear un DTO de entrada (request) | `com.lumina.dto.request` |
| Crear un DTO de salida (response) | `com.lumina.dto.response` |
| Manejar errores globales | `com.lumina.exception.GlobalExceptionHandler` |
| Configurar CORS | `com.lumina.cors.CorsConfig` |
| Configurar seguridad/JWT | `com.lumina.security.*` |
| Inicializar datos al arrancar | `com.lumina.config.DataInitializer` |
| Generar slugs de productos | `com.lumina.util.SlugUtil` |
| Esquema y datos de prueba | `database/01_schema.sql`, `database/02_seed.sql` |
| Probar endpoints | `bruno/` (colección Bruno) |
| Documentación de la API | `http://localhost:8080/swagger-ui.html` |

---

## 2.6 Cosas que un nuevo integrante suele preguntar (FAQ)

**¿Necesito MySQL instalado localmente?**
No obligatoriamente. Puedes usar Docker para correr MySQL, o usar el perfil H2 para pruebas rápidas sin instalar nada:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2 -Dspring-boot.run.arguments=--server.port=18080
```

**¿Cómo obtengo un token de JWT para probar endpoints protegidos?**
1. Regístrate con `POST /api/registro` o usa el admin de prueba (`admin@lumina.com` / `Admin123`).
2. Haz login con `POST /api/login`. La respuesta devuelve un `token`.
3. Envía ese token en la cabecera `Authorization: Bearer <token>` en las peticiones protegidas.

**¿Qué rol tiene cada usuario?**
- `ADMIN`: gestiona productos, usuarios y estados de pedidos.
- `STAFF`: puede cambiar estados de pedidos.
- `CUSTOMER`: puede crear pedidos, consultar sus propios datos y crear velas personalizadas.

**¿Por qué no puedo iniciar sesión con los usuarios de `02_seed.sql`?**
Esos usuarios tienen hashes de contraseña falsos (`demo-hash-*`). Debes crear tu propia cuenta con `POST /api/registro` o usar el admin que crea `DataInitializer` al arrancar.

**¿Dónde van los mensajes de error?**
Todos los errores pasan por `GlobalExceptionHandler` y tienen el formato `ApiError` con `status`, `error`, `message`, `details` y `timestamp`.

**¿Hay tests automatizados?**
Actualmente el proyecto **no tiene carpeta `src/test`**. Los tests se hacen manualmente (smoke test) con la colección de Bruno o directamente contra Swagger UI. Si vas a añadir funcionalidad, considera agregar pruebas.

**¿Qué hacer si el build falla después de mover un archivo?**
Probablemente falte actualizar algún `import` o quede un paquete viejo referenciado. Busca con:
```bash
grep -REn "import com\.lumina\.(usuario|producto|pedido|vela|common)" src/main/java
```
y corrige las referencias a paquetes eliminados.

---

## 2.7 Checklist de bienvenida (tus primeros días)

- [ ] Clonar el repositorio y entrar a `lumina-backend/`
- [ ] Leer `README.md` y `ONBOARDING.md` (este documento)
- [ ] Configurar `.env` a partir de `.env.example`
- [ ] Levantar MySQL y ejecutar `./database/init-db.sh`
- [ ] Ejecutar `mvn spring-boot:run` y verificar que arranca en `http://localhost:8080`
- [ ] Abrir Swagger en `http://localhost:8080/swagger-ui.html` y probar `GET /api/productos`
- [ ] Hacer login con el admin de prueba y probar un endpoint protegido con token JWT
- [ ] Leer `CAPA_SEGURIDAD_JWT.md` para entender la autenticación
- [ ] Leer `MIGRACION_CAPAS.md` para entender la arquitectura por capas
- [ ] Crear tu rama de feature y hacer tu primer cambio pequeño (por ejemplo, un endpoint de lectura)
- [ ] Abrir un PR y pedir revisión al equipo

---

**Tip final:** si algo no está claro, pregunta antes de tocar código compartido. El proyecto tiene reglas de arquitectura estrictas y un cambio en el lugar equivocado puede romper la compilación de todo el equipo.

# 3. DEFENSA TÉCNICA

Esta sección está diseñada para ayudarte a defender el proyecto **Lumina Backend** en una entrevista técnica de trabajo. Incluye argumentos estructurados sobre qué es, qué hace, para qué sirve, decisiones de arquitectura, stack tecnológico, problemas resueltos y puntos fuertes que puedes destacar ante un entrevistador.

---

## 3.1 Pitch de ascensor (resumen en 60 segundos)

> "Lumina Backend es una API REST construida con Spring Boot 3.5.0 y Java 21 que potencia una plataforma de comercio electrónico especializada en velas aromáticas y velas personalizadas. Expone 20 endpoints organizados en cuatro dominios —usuarios, productos, pedidos y velas personalizadas— con autenticación JWT, autorización basada en roles (ADMIN, CUSTOMER, STAFF), cifrado de contraseñas con BCrypt, arquitectura por capas (layered architecture) y documentación automática con Swagger/OpenAPI 3. Está desplegable con Docker y usa MySQL 8 como base de datos relacional."

---

## 3.2 Qué es el proyecto (definición técnica)

Lumina Backend es el servidor de una aplicación de e-commerce de nicho. No es un CRUD genérico: está diseñado específicamente para un negocio de velas artesanales que ofrece dos tipos de productos:

1. **Productos estándar** del catálogo (velas con aroma, categoría, precio y stock).
2. **Velas personalizadas** ("Crea tu Lumina") donde el cliente elige intención, aroma, color de diseño y un mensaje personalizado.

Desde el punto de vista técnico, es un monolito modular bien estructurado que sigue los principios de separación de responsabilidades y depende exclusivamente de librerías del ecosistema Spring y estándar de Java.

---

## 3.3 Qué hace (funcionalidades clave)

| Área | Qué hace | Endpoints representativos |
|---|---|---|
| **Autenticación y seguridad** | Registro de cuentas, login con JWT, protección de rutas por rol, contraseñas con BCrypt | `POST /api/registro`, `POST /api/login` |
| **Gestión de usuarios** | CRUD de usuarios, consulta de perfil, actualización de datos | `GET /api/usuarios`, `PUT /api/usuarios/{id}` |
| **Catálogo de productos** | Listado público con filtros por categoría y disponibilidad, búsqueda por slug, CRUD administrativo | `GET /api/productos`, `POST /api/productos` |
| **Pedidos** | Creación de pedidos con cálculo de subtotal, impuestos y total, descuento automático de stock, cambio de estado con devolución de stock ante cancelaciones | `POST /api/pedidos`, `PUT /api/pedidos/{id}/estado` |
| **Velas personalizadas** | Creación, consulta y eliminación de velas a medida vinculadas a un usuario | `POST /api/velas-personalizadas` |
| **Manejo de errores** | Respuestas estandarizadas (`ApiError`) con códigos HTTP 400, 401, 403, 404, 409 | `GlobalExceptionHandler` |

---

## 3.4 Para qué sirve (valor de negocio)

Sirve como la capa lógica y de persistencia de una tienda online de velas que necesita:

- **Vender productos físicos y personalizados** por internet con control de inventario.
- **Diferenciarse** mediante un servicio de personalización de producto (velas con intención, aroma, diseño y mensaje).
- **Gestionar acceso seguro** a datos de clientes y operaciones sensibles separando roles de administrador, staff y cliente.
- **Operar de forma autónoma** sin depender de marketplaces que cobren comisiones altas.
- **Escalar** con una base de datos relacional bien modelada y una API documentada que un frontend o una app móvil puedan consumir.

---

## 3.5 Stack tecnológico y decisiones de arquitectura (puntos para destacar en entrevista)

### Tecnologías utilizadas

| Capa | Tecnología | Versión | Justificación |
|---|---|---|---|
| Lenguaje | Java | 21 | LTS moderna, records, pattern matching, mejoras de rendimiento |
| Framework | Spring Boot | 3.5.0 | Ecosistema maduro, auto-configuración, fácil integración |
| Web | Spring MVC / Spring Web | — | Controladores REST, manejo de peticiones HTTP |
| Persistencia | Spring Data JPA + Hibernate | — | Mapeo objeto-relacional, repositorios genéricos (`JpaRepository`) |
| Base de datos | MySQL | 8 | Relacional, transaccional, estándar de industria |
| Seguridad | Spring Security + jjwt | 0.12.6 | Stateless, JWT HS256, control de acceso por rol con `@PreAuthorize` |
| Criptografía | Spring Security Crypto (BCrypt) | — | Hash seguro de contraseñas |
| Validación | Jakarta Validation | — | `@NotBlank`, `@Pattern`, etc. en DTOs de entrada |
| Documentación | SpringDoc OpenAPI 3 | 2.7.0 | Swagger UI automático, contrata de API expuesta |
| Build | Maven | 3.9.x | Gestión de dependencias, empaquetado JAR |
| Contenedor | Docker | — | Multi-stage build, portabilidad |

### Decisiones de arquitectura que puedes defender

1. **Arquitectura por capas (Layered Architecture):**
   - `controller → service → repository → model`
   - Los controladores solo orquestan (no contienen lógica de negocio).
   - Los servicios contienen la lógica de negocio y transacciones (`@Transactional`).
   - Los repositorios solo acceden a datos.
   - Esto permite mantenimiento, pruebas y escalabilidad separadas por capa.

2. **Seguridad stateless con JWT:**
   - No hay sesiones en servidor; el token porta la identidad.
   - Escalable horizontalmente sin necesidad de compartir sesiones.
   - `@PreAuthorize` para control granular por rol (ADMIN, STAFF, CUSTOMER).

3. **DTOs inmutables (records de Java):**
   - Separación entre el modelo de base de datos y el contrato de API.
   - Evita sobreexposición de entidades JPA al cliente.
   - Validación de entrada con Jakarta Validation.

4. **Manejo global de errores (`GlobalExceptionHandler`):**
   - Respuestas consistentes (`ApiError`) en toda la API.
   - Códigos HTTP semánticos (400, 401, 403, 404, 409).

5. **Migración controlada de paquetes por dominio a paquetes por capa:**
   - Se reorganizó de paquetes por dominio (`usuario`, `producto`, `pedido`, `vela`) a paquetes por capa (`controller`, `service`, `repository`, `model`, etc.) sin cambiar endpoints ni lógica de negocio.

---

## 3.6 Problemas reales que resuelve (argumentos de negocio para el entrevistador)

1. **Digitalización de negocios artesanales:** Muchos pequeños negocios de productos hechos a mano dependen solo de redes sociales o ventas físicas. Lumina brinda un e-commerce propio con catálogo, carrito lógico y control de pedidos.

2. **Personalización de producto como ventaja competitiva:** Permite a los clientes crear velas personalizadas, un servicio de mayor valor que un producto genérico, difícil de manejar sin un backend dedicado.

3. **Control de inventario en tiempo real:** Al crear un pedido se descuenta stock automáticamente; si se cancela, el stock vuelve. Evita ventas de productos sin disponibilidad.

4. **Seguridad y segregación de funciones:** Diferentes roles con distintos niveles de acceso protegen operaciones sensibles (gestión de productos, usuarios, estados de pedidos).

5. **Independencia de marketplaces:** El negocio no paga comisiones a terceros platforms y es dueño de sus datos de clientes y transacciones.

---

## 3.7 Métricas y alcance del proyecto (datos concretos para la entrevista)

- **20 endpoints REST** organizados en 4 controladores.
- **6 entidades del MVP:** `role`, `app_user`, `product`, `custom_candle`, `user_order`, `order_item`.
- **3 roles de usuario:** ADMIN, CUSTOMER, STAFF.
- **5 estados de pedido:** PENDING, CONFIRMED, PREPARING, COMPLETED, CANCELLED.
- **Arquitectura por capas completamente migrada** (paquetes por dominio eliminados).
- **Documentación automática** con Swagger/OpenAPI 3 en `/swagger-ui.html`.
- **Colección de pruebas** en formato Bruno (`bruno/`).
- **Build verde** validado con `mvn -q -DskipTests package`.
- **Smoke test aprobado** con base de datos H2 en memoria.

---

## 3.8 Desafíos técnicos enfrentados y cómo se resolvieron

| Desafío | Solución implementada |
|---|---|
| Migrar de paquetes por dominio a paquetes por capa sin romper la API | Migración por roles (A–E) con contratos fijos de paquetes, `git mv`, build en rama de integración y smoke test antes de mergear a `main` |
| Autenticación y autorización segura sin sesiones | Spring Security stateless + JWT (jjwt), filtros personalizados (`JwtFilter`), `@PreAuthorize` por rol, `RestAuthenticationEntryPoint` y `RestAccessDeniedHandler` |
| Control de inventario consistente | Descuento de stock atómico al crear pedido; devolución de stock si el pedido pasa a `CANCELLED` |
| Manejo consistente de errores en toda la API | `GlobalExceptionHandler` con formato estandarizado `ApiError` |
| Documentación de API para frontend y terceros | SpringDoc OpenAPI 3 con Swagger UI, seguridad configurada para bearer token |

---

## 3.9 Respuesta modelo para la entrevista

Si te preguntan *"¿De qué trata este proyecto y por qué lo construyeron así?"*, puedes responder algo como:

> "Lumina Backend es una API REST en Spring Boot 3.5.0 y Java 21 para una tienda de velas aromáticas y personalizadas. Sirve para gestionar usuarios, productos, pedidos y velas a medida, con autenticación JWT, roles de acceso y control de inventario. Lo construí siguiendo una arquitectura por capas (controller, service, repository, model) para separar responsabilidades, usar DTOs inmutables para exponer solo lo necesario, y seguridad stateless con JWT para que sea escalable. Está documentado con Swagger/OpenAPI 3, desplegable con Docker y usa MySQL 8. Resuelve un problema real de negocio: darle a un pequeño comercio artesanal un canal de venta digital propio con productos personalizados y control de stock, sin depender de marketplaces costosos."

---

## 3.10 Preguntas que el entrevistador podría hacerte y cómo responder

| Pregunta | Respuesta sugerida |
|---|---|
| **¿Por qué Java 21 y Spring Boot 3.5?** | Java 21 es LTS y trae records (para DTOs inmutables) y mejoras de rendimiento. Spring Boot 3.5 ofrece auto-configuración, ecosistema maduro y fácil integración con JPA, Security y documentación OpenAPI. |
| **¿Por qué arquitectura por capas y no hexagonal o DDD?** | Para este proyecto (MVP de un e-commerce pequeño-mediano), la arquitectura por capas ofrece el equilibrio correcto entre simplicidad, mantenimiento y separación de responsabilidades sin sobre-ingeniería. |
| **¿Por qué JWT y no sesiones tradicionales?** | JWT es stateless, lo que permite escalar horizontalmente sin compartir sesiones entre instancias, y es ideal para APIs que consumirán frontends SPA o apps móviles. |
| **¿Cómo manejan la concurrencia en el stock?** | Actualmente el descuento de stock se hace en el servicio de pedidos de forma transaccional (`@Transactional`). Para mayor concurrencia se podría añadir locking optimista (`@Version`) o pessimista en la entidad Product. |
| **¿Qué falta para producción?** | Pruebas automatizadas (no hay `src/test`), caché de productos, paginación en listados, envío de emails, integración con pasarela de pagos real y monitoreo/logs estructurados. |

# 4. DECISIONES TÉCNICAS

Esta sección recopila las principales decisiones técnicas tomadas en el proyecto Lumina Backend, con el formato que se espera en una entrevista técnica: qué se hizo, por qué se hizo, dónde está la evidencia en el código, qué decir en la entrevista y un límite honesto que demuestra madurez técnica.

---

## 4.1 Decisión técnica: Arquitectura por capas (migrar de paquetes por dominio a paquetes por capa)

**Qué se hizo:**  
Se reorganizó el código fuente de paquetes organizados por dominio (`usuario`, `producto`, `pedido`, `vela`, `common`) a paquetes organizados por capa (`controller`, `service`, `repository`, `model`, `dto`, `exception`, `cors`, `config`, `security`, `util`). Se movieron 7 entidades, 6 repositorios, 4 servicios, 4 controladores, 8 DTOs de request y 3 DTOs de response a sus nuevos paquetes sin cambiar las rutas REST ni la lógica de negocio.

**Por qué:**  
Separar responsabilidades por capa hace que el código sea más fácil de mantener, probar y escalar. Un cambio en la base de datos solo toca `repository` y `model`; un cambio en la lógica de negocio solo toca `service`; un cambio en el contrato de API solo toca `controller` y `dto`. Además, evita dependencias circulares y acoplamiento indebido.

**Evidencia en el código:**  
- `src/main/java/com/lumina/controller/` — controladores REST  
- `src/main/java/com/lumina/service/` — lógica de negocio  
- `src/main/java/com/lumina/repository/` — interfaces JpaRepository  
- `src/main/java/com/lumina/model/` — entidades JPA  
- `MIGRACION_CAPAS.md` y `MIGRACION_CAPAS_PASO_A_PASO.md` documentan el mapa de migración completo  
- `MIGRACION_CAPAS.md:288-306` define el flujo de dependencias prohibiendo dependencias hacia atrás

**Qué decir en la entrevista:**  
"Decidí migrar a una arquitectura por capas porque el proyecto inicial tenía paquetes por dominio que mezclaban responsabilidades. Con esta separación, el controller solo orquesta, el service tiene la lógica de negocio y el repository solo accede a datos. Está documentado en `MIGRACION_CAPAS.md` y se validó con un build verde y smoke test antes de mergear a `main`."

**Límite honesto:**  
"Para un MVP de este tamaño la arquitectura por capas es suficiente. Si el proyecto creciera mucho en complejidad de dominio, evaluaría migrar a hexagonal o DDD para aislar aún más el núcleo de negocio de los detalles de infraestructura."

---

## 4.2 Decisión técnica: Seguridad stateless con JWT (jjwt 0.12.6)

**Qué se hizo:**  
Se implementó autenticación basada en JWT sin sesiones en servidor. Se crearon `JwtUtil` (generar, validar y extraer datos del token), `JwtFilter` (leer `Authorization: Bearer` y autenticar en el `SecurityContext`), `SecurityConfig` (cadena de filtros stateless, reglas por URL y rol, CSRF deshabilitado), `RestAuthenticationEntryPoint` (401) y `RestAccessDeniedHandler` (403). Se añadió `UserDetailsServiceImpl` para cargar usuarios por email con autoridades `ROLE_ADMIN`, `ROLE_CUSTOMER`, `ROLE_STAFF`.

**Por qué:**  
JWT es stateless, lo que permite escalar horizontalmente sin compartir sesiones entre instancias. Es ideal para una API REST que consumirá un frontend SPA o una app móvil. Además, el token porta la identidad y los roles, permitiendo autorización granular con `@PreAuthorize`.

**Evidencia en el código:**  
- `src/main/java/com/lumina/security/JwtUtil.java`  
- `src/main/java/com/lumina/security/JwtFilter.java`  
- `src/main/java/com/lumina/security/SecurityConfig.java`  
- `src/main/java/com/lumina/service/UserDetailsServiceImpl.java`  
- `CAPA_SEGURIDAD_JWT.md` documenta la implementación fase por fase  
- `pom.xml:57-79` agrega `spring-boot-starter-security` y jjwt `0.12.6`

**Qué decir en la entrevista:**  
"Elegí JWT stateless porque no queremos manejar sesiones en el servidor. El cliente se autentica con `POST /api/login`, recibe un token y lo envía en cada petición protegida. Así la API puede escalar horizontalmente sin necesidad de un store de sesiones compartido."

**Límite honesto:**  
"JWT no permite revocar tokens fácilmente antes de que expiren. Si necesitaramos cerrar sesiones de forma inmediata o aplicar listas negras de tokens, añadiría una tabla de tokens revocados o pasaría a sesiones con Redis para mayor control."

---

## 4.3 Decisión técnica: DTOs inmutables usando records de Java

**Qué se hizo:**  
Todos los DTOs de entrada (`dto/request/`) y salida (`dto/response/`) se implementan como `record` inmutables de Java 21 (por ejemplo, `RegisterRequest`, `LoginRequest`, `ProductRequest`, `OrderRequest`, `UserResponse`, `OrderResponse`, `AuthResponse`). Se usan para transferir datos entre capas y exponer el contrato de la API sin exponer las entidades JPA directamente.

**Por qué:**  
Los records son inmutables, reducen código boilerplate y evitan que el cliente reciba campos internos de las entidades (como `password_hash` o relaciones JPA). También separan el modelo de base de datos del contrato de API, lo que permite cambiar la base de datos sin romper el contrato con el frontend.

**Evidencia en el código:**  
- `src/main/java/com/lumina/dto/request/` — 8 DTOs de entrada  
- `src/main/java/com/lumina/dto/response/` — DTOs de salida + `ApiError`  
- `pom.xml:20-22` define `java.version=21` para soportar records

**Qué decir en la entrevista:**  
"Usé records de Java 21 para los DTOs porque son inmutables y concisos. Así garantizo que las entidades JPA nunca se expongan directamente al cliente y el contrato de API queda explícito y versionable."

**Límite honesto:**  
"Los records no permiten setters, lo cual es bueno para inmutabilidad, pero si en el futuro necesitamos DTOs con campos opcionales mutables o lógica de construcción compleja, pasaría a clases con el patrón Builder o constructores telescópicos."

---

## 4.4 Decisión técnica: Manejo global de errores con GlobalExceptionHandler + ApiError

**Qué se hizo:**  
Se creó `GlobalExceptionHandler` en `com.lumina.exception` que captura excepciones personalizadas (`BadRequestException`, `ConflictException`, `ResourceNotFoundException`, `UnauthorizedException`) y las mapea a respuestas HTTP estandarizadas con el formato `ApiError` (`status`, `error`, `message`, `details`, `timestamp`).

**Por qué:**  
Sin un manejador global, cada controlador podría devolver errores con formatos distintos, dificultando el consumo del frontend. Con `GlobalExceptionHandler` todas las respuestas de error siguen el mismo contrato, con códigos HTTP semánticos (400, 401, 403, 404, 409) y mensajes claros en español.

**Evidencia en el código:**  
- `src/main/java/com/lumina/exception/GlobalExceptionHandler.java`  
- `src/main/java/com/lumina/exception/BadRequestException.java`  
- `src/main/java/com/lumina/exception/ConflictException.java`  
- `src/main/java/com/lumina/exception/ResourceNotFoundException.java`  
- `src/main/java/com/lumina/exception/UnauthorizedException.java`  
- `src/main/java/com/lumina/dto/response/ApiError.java`  
- `README.md:141-153` documenta el formato de errores y códigos HTTP

**Qué decir en la entrevista:**  
"Implementé un manejador global de errores para que toda la API responda con el mismo formato `ApiError`. El frontend sabe exactamente qué esperar en caso de fallo: código HTTP, mensaje legible y lista de detalles cuando aplica."

**Límite honesto:**  
"Actualmente los mensajes están en español y hardcodeados en las excepciones. Si el proyecto necesitara internacionalización (i18n), extraería los mensajes a archivos de propiedades por idioma."

---

## 4.5 Decisión técnica: OrderStatus como enum en lugar de entidad/tabla separada

**Qué se hizo:**  
El estado del pedido (`OrderStatus`) se implementó como un `enum` Java con los valores `PENDING`, `CONFIRMED`, `PREPARING`, `COMPLETED`, `CANCELLED`, almacenado como texto (`VARCHAR`) en la columna `status` de la tabla `user_order` mediante `@Enumerated(EnumType.STRING)`. Se eliminó la entidad `OrderStatus` y su repositorio, así como la FK `order_status_id`.

**Por qué:**  
Los estados de pedido son un conjunto cerrado y estático que no necesita ser administrado dinámicamente desde la base de datos. Usar un enum simplifica el esquema, elimina una tabla y una FK innecesarias, y evita consultas JOIN solo para leer el estado de un pedido.

**Evidencia en el código:**  
- `src/main/java/com/lumina/model/OrderStatus.java` — enum con los 5 estados  
- `database/01_schema.sql:59` — columna `status VARCHAR(20)` en `user_order`  
- `MVP_IMPLEMENTACION.md:45-48` documenta la conversión de entidad a enum  
- `README.md:85-86` documenta que todo pedido inicia en `PENDING`

**Qué decir en la entrevista:**  
"Decidí modelar el estado del pedido como un enum porque los estados son fijos y no cambian con frecuencia. Esto simplifica el esquema de base de datos y el código, eliminando una tabla y una FK que no aportaban valor dinámico."

**Límite honesto:**  
"Si en el futuro el negocio necesita permitir que un administrador cree estados personalizados o gestione un ciclo de vida de estados dinámico, tendría que volver a modelar `OrderStatus` como entidad con tabla propia y máquina de estados."

---

## 4.6 Decisión técnica: Solo spring-security-crypto para BCrypt (sin Spring Security completo inicialmente)

**Qué se hizo:**  
Se agregó la dependencia `spring-security-crypto` únicamente para usar `PasswordEncoder` con BCrypt en el cifrado de contraseñas, sin activar todo el filtro de Spring Security hasta la implementación de la capa JWT.

**Por qué:**  
En una fase temprana se necesitaba cifrar contraseñas de forma segura sin introducir toda la complejidad de Spring Security (filtros, cadena de autenticación, etc.). BCrypt es el estándar para hasheo de contraseñas y `spring-security-crypto` es ligero y suficiente para ese propósito.

**Evidencia en el código:**  
- `pom.xml:50-54` — dependencia `spring-security-crypto`  
- `src/main/java/com/lumina/config/WebConfig.java` — bean `PasswordEncoder`  
- `CAPA_SEGURIDAD_JWT.md:33` — `WebConfig` conserva solo `@Bean PasswordEncoder`

**Qué decir en la entrevista:**  
"Empecé con `spring-security-crypto` solo para BCrypt, porque en esa etapa solo necesitaba cifrar contraseñas de forma segura. Luego, cuando se requirió autenticación completa, agregué Spring Security con JWT sobre esa base."

**Límite honesto:**  
"Usar solo la parte de criptografía sin el framework completo de seguridad es una solución intermedia. Para producción con autenticación y autorización reales, es necesario el filtro de Spring Security, como ya está implementado con JWT."

---

## 4.7 Decisión técnica: Docker multi-stage build

**Qué se hizo:**  
El `Dockerfile` tiene dos etapas: la primera usa `maven:3.9.9-eclipse-temurin-21` para compilar y empaquetar el JAR (`mvn clean package -DskipTests`), y la segunda usa `eclipse-temurin:21-jre` para ejecutar solo el JAR, copiando el artefacto de la etapa de build.

**Por qué:**  
La imagen final es mucho más ligera porque no incluye Maven, el JDK completo de compilación ni el código fuente. Solo tiene el JRE necesario para ejecutar la aplicación, lo que reduce el tamaño de la imagen y la superficie de ataque en producción.

**Evidencia en el código:**  
- `Dockerfile` — etapas `build` y ejecución con `eclipse-temurin:21-jre`  
- `Dockerfile:19` expone el puerto `8080`  
- `Dockerfile:21` `ENTRYPOINT ["java", "-jar", "app.jar"]`

**Qué decir en la entrevista:**  
"Usé un Docker multi-stage para que la imagen de producción solo contenga el JRE y el JAR compilado. Esto hace que la imagen sea más pequeña, más segura y más rápida de desplegar."

**Límite honesto:**  
"El `Dockerfile` actual no incluye un usuario no-root ni optimizaciones de capas para dependencias. En producción ejecutaría el contenedor como usuario no-root y separaría las dependencias de Maven en una capa intermedia para aprovechar mejor el caché de Docker."

# 5. PREGUNTAS TÉCNICAS

A continuación encontrarás las preguntas técnicas más probables que te harán en una entrevista sobre este proyecto, con la respuesta recomendada, la evidencia en el código y un límite honesto o mejora propuesta para demostrar madurez técnica.

---

## 5.1 ¿Cómo está organizada la arquitectura del backend y por qué eligieron esa estructura?

**Respuesta recomendada:**  
El backend sigue una arquitectura por capas (layered architecture) con flujo unidireccional: `controller → service → repository → model`. Los controladores solo reciben peticiones y delegan al servicio; los servicios contienen la lógica de negocio y transacciones (`@Transactional`); los repositorios solo acceden a datos mediante Spring Data JPA; y el modelo contiene las entidades JPA. Los DTOs de request y response separan el contrato de API de las entidades de base de datos.

**Evidencia:**  
- `src/main/java/com/lumina/controller/` — controladores REST  
- `src/main/java/com/lumina/service/` — lógica de negocio  
- `src/main/java/com/lumina/repository/` — interfaces `JpaRepository`  
- `src/main/java/com/lumina/model/` — entidades JPA  
- `MIGRACION_CAPAS.md:288-306` — flujo de dependencias y regla de no dependencias hacia atrás  
- `MIGRACION_CAPAS.md:325-338` — orden de migración por capas

**Límite honesto que puedes mencionar:**  
"Para este MVP la arquitectura por capas es suficiente y equilibrada. Si el dominio creciera en complejidad, evaluaría migrar a hexagonal o DDD para aislar aún más el núcleo de negocio de la infraestructura."

---

## 5.2 ¿Cómo funciona la autenticación y autorización en el proyecto?

**Respuesta recomendada:**  
Se usa autenticación stateless con JWT (jjwt 0.12.6, algoritmo HS256). El cliente envía `POST /api/login` con email y contraseña; si son válidas, el servidor genera un token JWT y lo devuelve junto con los datos del usuario. En peticiones siguientes, el cliente envía el token en la cabecera `Authorization: Bearer <token>`. Un `JwtFilter` valida el token y autentica al usuario en el `SecurityContext`. La autorización se controla con `@PreAuthorize` por rol (`ADMIN`, `CUSTOMER`, `STAFF`) en los endpoints protegidos.

**Evidencia:**  
- `src/main/java/com/lumina/security/JwtUtil.java` — genera, valida y extrae datos del JWT  
- `src/main/java/com/lumina/security/JwtFilter.java` — lee `Authorization: Bearer` y autentica  
- `src/main/java/com/lumina/security/SecurityConfig.java` — cadena de filtros stateless y reglas por URL  
- `src/main/java/com/lumina/service/UserDetailsServiceImpl.java` — carga usuario por email con autoridades `ROLE_*`  
- `CAPA_SEGURIDAD_JWT.md:45-56` — reglas de autorización por endpoint  
- `pom.xml:62-79` — dependencias jjwt 0.12.6

**Límite honesto que puedes mencionar:**  
"JWT no permite revocar tokens fácilmente antes de que expiren. Si necesitaría cerrar sesiones de forma inmediata o aplicar listas negras, añadiría una tabla de tokens revocados o usaría sesiones con Redis."

---

## 5.3 ¿Cómo manejan los errores en la API y qué formato tienen las respuestas de error?

**Respuesta recomendada:**  
Todos los errores pasan por un `GlobalExceptionHandler` que captura excepciones personalizadas (`BadRequestException`, `ConflictException`, `ResourceNotFoundException`, `UnauthorizedException`) y las mapea a respuestas HTTP estandarizadas con el formato `ApiError`, que incluye `status`, `error`, `message`, `details` (lista de detalles de validación) y `timestamp`. Los códigos HTTP son semánticos: 400 para datos inválidos, 401 para login incorrecto o token faltante, 403 para rol no autorizado, 404 para no encontrado y 409 para conflicto.

**Evidencia:**  
- `src/main/java/com/lumina/exception/GlobalExceptionHandler.java`  
- `src/main/java/com/lumina/dto/response/ApiError.java`  
- `src/main/java/com/lumina/exception/BadRequestException.java`  
- `src/main/java/com/lumina/exception/ConflictException.java`  
- `src/main/java/com/lumina/exception/ResourceNotFoundException.java`  
- `src/main/java/com/lumina/exception/UnauthorizedException.java`  
- `README.md:141-153` — formato de errores y códigos HTTP documentados

**Límite honesto que puedes mencionar:**  
"Actualmente los mensajes de error están en español y hardcodeados en las excepciones. Si el proyecto necesitara internacionalización (i18n), extraería los mensajes a archivos de propiedades por idioma."

---

## 5.4 ¿Por qué usaron records de Java para los DTOs y qué beneficio tiene?

**Respuesta recomendada:**  
Los DTOs de entrada y salida se implementan como `record` inmutables de Java 21. Esto reduce código boilerplate, garantiza inmutabilidad y evita exponer directamente las entidades JPA al cliente (por ejemplo, no se expone `password_hash` ni relaciones internas). Además, separan el modelo de base de datos del contrato de API, permitiendo cambiar la base de datos sin romper el contrato con el frontend.

**Evidencia:**  
- `src/main/java/com/lumina/dto/request/` — 8 DTOs de entrada como records  
- `src/main/java/com/lumina/dto/response/` — DTOs de salida + `ApiError`  
- `pom.xml:20-22` — `java.version=21` para soportar records  
- `README.md:54-102` — estructura de DTOs por capa

**Límite honesto que puedes mencionar:**  
"Los records no permiten setters, lo cual es bueno para inmutabilidad, pero si se necesitara DTOs con lógica de construcción compleja o campos opcionales mutables, pasaría a clases con el patrón Builder."

---

## 5.5 ¿Por qué modelaron `OrderStatus` como un enum en lugar de una entidad con tabla propia?

**Respuesta recomendada:**  
`OrderStatus` es un `enum` Java con los valores `PENDING`, `CONFIRMED`, `PREPARING`, `COMPLETED`, `CANCELLED`, almacenado como texto (`VARCHAR(20)`) en la columna `status` de la tabla `user_order` mediante `@Enumerated(EnumType.STRING)`. Se eliminó la entidad `OrderStatus` y su repositorio, así como la FK `order_status_id`. Los estados de pedido son un conjunto cerrado y estático que no necesita administración dinámica desde la base de datos.

**Evidencia:**  
- `src/main/java/com/lumina/model/OrderStatus.java` — enum con los 5 estados  
- `database/01_schema.sql:59` — columna `status VARCHAR(20)` en `user_order`  
- `MVP_IMPLEMENTACION.md:45-48` — conversión de entidad a enum  
- `README.md:85-86` — todo pedido inicia en `PENDING`

**Límite honesto que puedes mencionar:**  
"Si en el futuro el negocio necesita permitir que un administrador cree estados personalizados o gestione un ciclo de vida de estados dinámico, tendría que volver a modelar `OrderStatus` como entidad con tabla propia y una máquina de estados."

---

## 5.6 ¿Cómo garantizan la consistencia del stock al crear pedidos?

**Respuesta recomendada:**  
El servicio de pedidos (`OrderService`) calcula el subtotal, impuestos y total, descuenta el stock de los productos involucrados y guarda el pedido de forma transaccional con `@Transactional`. Si un pedido pasa a `CANCELLED`, el stock vuelve a los productos afectados. Todo pedido nuevo inicia en estado `PENDING`.

**Evidencia:**  
- `src/main/java/com/lumina/service/OrderService.java` — lógica de creación de pedido y descuento de stock  
- `src/main/java/com/lumina/model/OrderStatus.java` — estado `PENDING` inicial  
- `README.md:81-84` — endpoint `POST /api/pedidos` y cambio de estado con devolución de stock  
- `MVP_IMPLEMENTACION.md:53-60` — simplificación del servicio de pedidos

**Límite honesto que puedes mencionar:**  
"Actualmente el descuento de stock es transaccional a nivel de aplicación, pero no usa locking de base de datos. Bajo alta concurrencia, dos pedidos simultáneos podrían leer el mismo stock y vender más de lo disponible. Para mitigar esto, añadiría `@Version` (locking optimista) en la entidad `Product` o un `SELECT ... FOR UPDATE` (locking pessimista)."

---

## 5.7 ¿Qué faltaría para llevar este proyecto a producción?

**Respuesta recomendada:**  
El proyecto es un MVP funcional, pero para producción haría falta: pruebas automatizadas (actualmente no hay carpeta `src/test`), paginación en listados de productos y pedidos, caché de productos de lectura frecuente, integración con una pasarela de pagos real, envío de notificaciones por email, logs estructurados y monitoreo, y ejecutar el contenedor Docker como usuario no-root.

**Evidencia:**  
- `MVP_IMPLEMENTACION.md:233` — "Agregar pruebas automatizadas (el proyecto no tiene `src/test`)"  
- `README.md:192-198` — perfil H2 para pruebas manuales, no automatizadas  
- `PLAN_SWAGGER.md` — documentación de API, pero sin tests de contrato  
- `Dockerfile` — sin usuario no-root ni optimizaciones de capas de dependencias

**Límite honesto que puedes mencionar:**  
"Estoy consciente de que falta automatizar pruebas. Actualmente los tests son manuales (smoke test con Bruno o Swagger UI). Mi siguiente paso sería añadir pruebas unitarias de servicios y pruebas de integración de endpoints con Testcontainers o H2."

---

## 5.8 ¿Cómo desplegarían este proyecto en un entorno contenedorizado?

**Respuesta recomendada:**  
El proyecto tiene un `Dockerfile` multi-stage: la primera etapa usa `maven:3.9.9-eclipse-temurin-21` para compilar y empaquetar el JAR con `mvn clean package -DskipTests`, y la segunda etapa usa `eclipse-temurin:21-jre` para ejecutar solo el JAR. Esto hace que la imagen final sea más ligera porque no incluye Maven ni el JDK de compilación, solo el JRE necesario. Se expone el puerto 8080 y se reciben las variables de entorno mediante `--env-file`.

**Evidencia:**  
- `Dockerfile` — etapas `build` y ejecución  
- `Dockerfile:19` — `EXPOSE 8080`  
- `Dockerfile:21` — `ENTRYPOINT ["java", "-jar", "app.jar"]`  
- `.env.example` — variables de entorno requeridas (`DB_HOST`, `DB_PASSWORD`, `JWT_SECRET`, etc.)

**Límite honesto que puedes mencionar:**  
"El `Dockerfile` actual no incluye un usuario no-root ni separa las dependencias de Maven en una capa intermedia para caché. En producción ejecutaría el contenedor como usuario no-root y optimizaría las capas de Docker para mejorar los tiempos de rebuild."

---

## 5.9 ¿Qué decisiones tomaron para la base de datos y por qué MySQL?

**Respuesta recomendada:**  
Se eligió MySQL 8 como base de datos relacional porque es estable, transaccional y estándar de la industria para e-commerce. El esquema se define en `01_schema.sql` y los datos iniciales en `02_seed.sql`. Se usa Spring Data JPA con Hibernate (`spring.jpa.hibernate.ddl-auto=update`) para mapear entidades a tablas. Para pruebas rápidas sin instalar MySQL, se puede usar el perfil H2 en memoria.

**Evidencia:**  
- `database/01_schema.sql` — esquema completo con 6 tablas  
- `database/02_seed.sql` — roles y productos de ejemplo  
- `src/main/resources/application.properties:11-17` — configuración de MySQL y Hibernate  
- `README.md:150-157` — requisitos y pasos para MySQL  
- `README.md:194-198` — perfil H2 alternativo

**Límite honesto que puedes mencionar:**  
"El script de inicialización solo se ejecuta una vez cuando el volumen de datos está vacío. En una base de datos MySQL existente, las tablas y columnas viejas del refactor del MVP no se eliminan automáticamente; habría que hacer `DROP TABLE` o `ALTER TABLE` manualmente para un esquema estrictamente limpio."

---

## 5.10 ¿Cómo documentan la API para que un frontend o terceros la consuman?

**Respuesta recomendada:**  
Se usa SpringDoc OpenAPI 3 (Swagger UI) para generar documentación automática de la API. Está disponible en `/swagger-ui.html` y el contrato OpenAPI en `/api-docs`. Los 20 endpoints están agrupados por etiquetas (`Autenticación`, `Usuarios`, `Productos`, `Órdenes`, `Velas Personalizadas`) y los endpoints protegidos requieren el token JWT mediante el botón "Authorize" de Swagger.

**Evidencia:**  
- `src/main/resources/application.properties:27-33` — propiedades de SpringDoc  
- `PLAN_SWAGGER.md` — plan de implementación de Swagger con anotaciones `@Tag`, `@Operation`, `@ApiResponse`  
- `README.md:209-232` — tabla de los 20 endpoints con métodos, rutas y acceso

**Límite honesto que puedes mencionar:**  
"El plan de Swagger (`PLAN_SWAGGER.md`) documenta cómo agregar anotaciones `@Schema` a los DTOs y `@Operation` a los controladores, pero no todas las anotaciones están aplicadas en el código actual. Sería una mejora para enriquecer la documentación con ejemplos y descripciones detalladas."

---

## 5.11 ¿Cómo manejan la configuración sensible (contraseñas, secretos)?

**Respuesta recomendada:**  
Las variables sensibles (contraseñas de base de datos, `JWT_SECRET`) se manejan mediante un archivo `.env` que no se sube al repositorio (está en `.gitignore`). Se proporciona `.env.example` como plantilla. En `application.properties` se leen con placeholders como `${DB_PASSWORD:rootpassword}` y `${JWT_SECRET}`, usando valores por defecto solo si no existen las variables de entorno.

**Evidencia:**  
- `.env.example` — plantilla de variables de entorno  
- `.env-prod` — configuración local de producción (no subida al repositorio)  
- `src/main/resources/application.properties:4` — `spring.config.import=optional:file:.env[.properties]`  
- `src/main/resources/application.properties:13,22` — placeholders con valores por defecto

**Límite honesto que puedes mencionar:**  
"Usar un archivo `.env` local es adecuado para desarrollo, pero en producción usaría un gestor de secretos (AWS Secrets Manager, HashiCorp Vault o secretos de Kubernetes) en lugar de archivos plano en el servidor."

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

---

## Mi rol en el proyecto

En este proyecto mi rol fue **Rol C: Servicios y DTOs de entrada**, además de encargarme de la **integración y validación de la documentación** como responsable final del merge a `main`.

### Qué hice específicamente

**1. Migración de servicios y DTOs de entrada (Rol C)**
- Movi 4 servicios de sus paquetes por dominio (`usuario`, `producto`, `pedido`, `vela`) al paquete por capa `com.lumina.service`:
  - `UserService`
  - `ProductService`
  - `OrderService`
  - `CustomCandleService`
- Movi 8 DTOs de entrada al paquete `com.lumina.dto.request`:
  - `LoginRequest`, `RegisterRequest`, `UpdateUserRequest`
  - `ProductRequest`
  - `OrderRequest`, `OrderItemRequest`, `OrderStatusRequest`
  - `CustomCandleRequest`
- Actualicé todos los `package` y `import` de esos 12 archivos para apuntar a los nuevos paquetes (`model`, `repository`, `exception`, `dto.request`, `dto.response`, `util`).
- Eliminé referencias a paquetes viejos (`usuario`, `producto`, `pedido`, `vela`, `common`) para evitar rotura del build.

**2. Integración y validación (responsable final)**
- Uní los Pull Requests de los roles A → B → C → D en la rama `refactor/capa-integration`.
- Ejecuté el build completo con `mvn -q -DskipTests package` y confirmé que compiló sin errores.
- Verifiqué que no quedaran paquetes viejos con `grep` sobre `usuario`, `producto`, `pedido`, `vela`, `common`.
- Confirmé que la estructura de directorios coincidiera con el contrato definido en `MIGRACION_CAPAS.md`.
- Ejecuté el smoke test final con base de datos H2 en memoria (registro, creación de producto, pedido, cambio de estado, vela personalizada, filtro por categoría).
- Validé que `README.md` reflejara la estructura final por capas.
- Eliminé los paquetes viejos una vez vacíos (`usuario`, `producto`, `pedido`, `vela`, `common`).

---

## Aprendizajes técnicos

1. **Arquitectura por capas en la práctica**  
   Entendí que separar `controller`, `service`, `repository` y `model` no es solo organizar carpetas: es aplicar una regla de dependencias estricta. Un servicio nunca debe llamar a un controlador, y un repositorio nunca debe conocer la lógica de negocio. Cuando se respeta esto, el código es predecible y fácil de mantener.

2. **Migración sin romper contratos**  
   Aprendí que se puede refactorizar un proyecto entero sin cambiar endpoints ni lógica de negocio, siempre que se mantengan los contratos de paquetes, se use `git mv` para conservar historial y se actualicen primero los `package` y luego los `import`. El build en rama de integración es el único momento donde todo debe compilar junto.

3. **Java 21 y records para DTOs**  
   Usar `record` para los DTOs de entrada y salida me enseñó que la inmutabilidad reduce errores y boilerplate. Separar el contrato de API de las entidades JPA evita exponer datos sensibles (como contraseñas con hash) y permite cambiar la base de datos sin romper el frontend.

4. **Seguridad con JWT y Spring Security**  
   Implementar autenticación stateless con JWT me enseñó la diferencia entre autenticación (¿quién eres?) y autorización (¿qué puedes hacer?), y cómo `@PreAuthorize` permite controlar acceso por rol de forma declarativa en los controladores.

5. **Manejo de errores centralizado**  
   Un `GlobalExceptionHandler` con un formato estandarizado (`ApiError`) hace que el consumo de la API sea predecible para el frontend. Sin esto, cada endpoint devolvería errores con formas distintas.

6. **Build y pruebas de integración**  
   Verificar que el proyecto compile y pase un smoke test con H2 antes de mergear a `main` evita que un cambio en una rama rompa todo el sistema. La integración progresiva (A→B→C→D) reduce conflictos y facilita encontrar de dónde vino un error.

---

## Aprendizajes blandos y de trabajo en equipo

1. **Comunicar antes de tocar código compartido**  
   En un proyecto con varios integrantes tocando paquetes interconectados, un cambio de nombre o firma en mi capa podía romper la de otro compañero. Aprendí a coordinar antes de hacer cambios que afectaran contratos de API o imports cruzados.

2. **Documentar mientras se programa**  
   Mantener actualizados `README.md`, `MIGRACION_CAPAS.md` y `ONBOARDING.md` no es una tarea extra: es parte del entregable. Un nuevo integrante debe poder entender el proyecto sin tener que preguntar todo.

3. **Revisar importes antes del PR**  
   Un `import` a un paquete eliminado (`com.lumina.usuario.*`) rompe el build completo, no solo mi rama. Revisar las referencias antes de abrir el Pull Request ahorra tiempo a todo el equipo.

4. **Asumir la integración como responsabilidad propia**  
   Ser el encargado de unir los PR, ejecutar el build y validar el smoke test me enseñó que la entrega final no termina cuando cada uno termina su tarea, sino cuando todo funciona junto y se puede desplegar.

5. **Límites honestos y madurez técnica**  
   Aprendí a decir qué falta para producción (pruebas automatizadas, paginación, caché, gestor de secretos) sin verlo como un fracaso, sino como parte de una evolución consciente del producto.

---

**En resumen:** Pasé de tener paquetes mezclados por dominio a una arquitectura por capas limpia, moví servicios y DTOs de entrada, validé la integración completa y aprendí que un backend no se mide solo por lo que funciona en mi máquina, sino por lo que compila, se prueba y se documenta para todo el equipo.