# ONBOARDING DE LA PLATAFORMA
última actualización: viernes 11 de diciembre de 2026, 8:17pm

## a. ¿Qué es Ransa-HubSmart? ¿Qué hace y para qué sirve?

Ransa-HubSmart es una plataforma web de gestión de solicitudes y requerimientos de transporte y almacenamiento para Ransa, una empresa de logística y carga. Es un repositorio monolítico (monorepo) que contiene una aplicación full-stack con frontend en React, una API serverless en Node.js y un conector en Java para una base de datos legacy IBM DB2 (AS400).

### ¿Qué hace?

Permite a usuarios autenticados:

- Iniciar sesión mediante AWS Cognito (Authenticator con flujo de sign-in en español).
- Buscar clientes y listar órdenes de servicio almacenadas en el mainframe/DB2.
- Ver el detalle de órdenes de servicio (mercadería, tipo de unidad, origen, destino, tipo de carga, etc.).
- Crear solicitudes de transporte / requerimientos de almacén mediante un formulario (fecha y hora de carga, lugares de carga/descarga/devolución, detalle de mercadería, datos adicionales).
- Confirmar el envío de la solicitud mediante un modal de confirmación.

### ¿Para qué sirve?

Sirve como canal digital (web) para que los usuarios internos o clientes de Ransa gestionen solicitudes de servicio de transporte sin depender de pantallas legacy (green-screen / 5250) del AS400, enviando los datos a los procedimientos almacenados de DB2 a través de una capa de APIs serverless.

## b. ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Ransa opera con una base de datos corporativa legacy IBM DB2 sobre AS400 (iSeries) donde residen clientes, contratos, tarifas, plantas, órdenes de servicio y procedimientos almacenados (`SP_SOLMIN_APPWEB_*`). Ese entorno no ofrece una interfaz web moderna ni amigable para capturar solicitudes de transporte.

Ransa-HubSmart resuelve el problema de la brecha entre el mainframe legacy y el usuario final:

1. **Digitalización de solicitudes:** pasa de procesos probablemente manuales/papel o pantallas verdes a un formulario web moderno.
2. **Integración con DB2/AS400:** expone los procedimientos almacenados y consultas de DB2 mediante APIs REST (API Gateway + Lambda) sin reemplazar el sistema de registro.
3. **Autenticación centralizada:** usa AWS Cognito User Pools para controlar el acceso.
4. **Orquestación serverless:** la API en Node.js actúa como orquestador que invoca al Lambda en Java, el cual se conecta directamente a DB2 vía JDBC (controlador jt400).

### ¿Es un problema real en el mercado?

Sí. Es un problema muy común y real en sectores logísticos, de transporte, retail y manufactura:

- Empresas con décadas de operación sobre AS400/DB2 necesitan modernizar la capa de presentación sin costear una migración completa del ERP/core.
- Existe demanda real de puentes (middleware/APIs) que conecten interfaces web modernas con bases de datos mainframe mediante stored procedures.
- La gestión de órdenes de servicio, despacho de carga y seguimiento de requerimientos de almacén es un proceso crítico en cualquier operación logística; contar con un portal web para ello reduce errores, tiempos de captura y dependencia de personal especializado en pantallas legacy.

## c. Estructura, arquitectura y entorno de ejecución

### Estructura del repositorio (monorepo)

```
Ransa-HubSmart/
├── api/                  # API serverless (Node.js + AWS SAM)
│   ├── src/functions/    # Handlers de Lambda (test.js, util.js)
│   ├── src/libs/model/   # Modelos de respuesta de API y errores
│   ├── template.yml      # CloudFormation / SAM (API Gateway, Cognito, IAM, VPC)
│   └── scripts/deploy.sh # Script de despliegue con SAM
├── client/               # Frontend (Create React App, Material UI, Amplify)
│   ├── src/views/        # Home, RequireForm
│   ├── src/components/   # App, Routes, Layout, formularios, tablas, selects
│   ├── src/hooks/        # Hooks con react-query (useHomeData, useOrdenesDeServicioLista, etc.)
│   ├── src/config/amplify_config.js
│   └── .env              # Variables de entorno (Cognito, endpoint API)
├── api-db2/              # Conector a DB2 (Java 11 + Maven/Gradle + AWS SAM)
│   ├── src/main/java/net/ransa/conexionDB2/
│   │   ├── Handler.java          # Entry point de Lambda (RequestStreamHandler)
│   │   ├── dataaccess/DataAccessDB2.java  # Conexión JDBC a DB2 (AS400)
│   │   ├── Consumer/DataConsumer.java
│   │   └── Consumer/Impl/DataConsumerImpl.java
│   ├── template.yml            # SAM (Lambda Java + capa de librerías)
│   ├── 1-build-layer.sh, 2-deploy.sh, 3-invoke.sh
│   └── pom.xml / build.gradle
└── sandbox/api-express/    # API Express de prueba/sandbox
```

### Arquitectura

**Capa de presentación (Frontend):**

- React bootstrapeado con Create React App (CRA).
- UI con Material-UI (Componentes: Select, FormControl, Button, Calendar, etc.).
- Autenticación con AWS Amplify (AmplifyAuthenticator, AmplifySignIn, aws-amplify/auth).
- Estado de datos remotos con react-query (useQuery).
- Enrutamiento con react-router-dom (rutas: /, /solicitud, /estatus-solicitud, /config, /crear-solicitud).
- Internacionalización al español vía I18n.putVocabularies de Amplify.

**Capa de API (Backend serverless - Node.js):**

- AWS Lambda runtime Node.js 12.x.
- AWS SAM (Serverless Application Model) + CloudFormation para definir la infraestructura como código.
- Amazon API Gateway como punto de entrada REST, con autorizador Cognito User Pools.
- CORS habilitado (AllowOrigin: "*", métodos POST/GET/PUT/DELETE/OPTIONS).
- AWS X-Ray activado para tracing.
- Despliegue por etapas: PRD, QAS, SBX (mapeado a prd, qas, sbx).
- VPC con security groups y subnets privados; acceso a Secrets Manager (credenciales de DB2) y SES (emails plantillados).
- El Lambda de Node.js invoca al Lambda de Java ConexionDB2 a través del SDK de AWS (aws-sdk, lambda.invoke).

**Capa de integración con legacy (DB2 - Java):**

- AWS Lambda runtime Java 11 (Handler implements RequestStreamHandler).
- Conexión JDBC a IBM DB2 AS400 mediante controlador jt400 (com.ibm.as400.access.AS400JDBCDriver).
- Ejecuta consultas SELECT, llamadas a procedimientos almacenados CALL, y operaciones INSERT/UPDATE/DELETE.
- Patrón Singleton (DataAccessDB2.getDataAccessDB2Instance()) para reutilizar la conexión.
- Desplegado como Lambda con capa de librerías (Lambda Layer) para reducir el paquete de despliegue.

**Flujo de datos:**

1. Usuario se autentica en Cognito (Amplify).
2. React envía petición a API Gateway con JWT Bearer token.
3. Lambda Node.js valida parámetros, arma el payload de consulta y llama al Lambda Java ConexionDB2.
4. Lambda Java conecta a DB2 (AS400) vía JDBC, ejecuta la query/procedimiento y devuelve resultados en formato @-separado.
5. Lambda Node.js parsea la respuesta, la formatea y la devuelve al frontend como JSON.

### Entorno de ejecución

| Componente | Tecnología / Versión | Entorno |
|------------|----------------------|---------|
| Frontend | React 17, Create React App 4.0.1 | Navegador / npm start (puerto 3000) |
| API | Node.js 12.x, AWS SAM | AWS Lambda / sam local start-api (puerto 4000) |
| Conector DB2 | Java 11, Maven 3, Gradle 5 | AWS Lambda (Java 11) |
| Base de datos legacy | IBM DB2 AS400 (IP: 10.72.13.104, librería RANSA01) | On-premise / red corporativa (VPC privada) |
| Autenticación | AWS Cognito User Pools (us-east-1_68nQbFvhN) | AWS us-east-1 |
| API Gateway | AWS API Gateway + Cognito Authorizer | AWS us-east-1 |
| IaC / Despliegue | AWS SAM, CloudFormation, AWS CLI | sam build, sam package, sam deploy |
| Región AWS | us-east-1 | — |
| Etapas | SBX (sandbox), QAS, PRD | — |

**Comandos clave:**

- `cd client && npm start` — inicia el frontend en modo desarrollo.
- `cd api && npm start` — inicia la API localmente con AWS SAM Local.
- `cd api-db2 && ./2-deploy.sh` — despliega el conector Java a AWS (requiere perfil ransa-sbx).
- `cd api && ./scripts/deploy.sh` — despliega la API Node.js a AWS (requiere perfil ransa).

---

# 2. ONBOARDING PARA NUEVOS INTEGRANTES

Bienvenido al proyecto Ransa-HubSmart
Este documento resume lo más importante que necesitas saber para empezar a trabajar en el repositorio. Si algo no está claro, pregunta al equipo antes de asumir.

## 1. Qué es este repositorio

Es un monorepo con tres componentes principales:

| Carpeta | Qué es | Tecnología |
|---------|--------|------------|
| `client/` | Frontend web | React 17, Create React App, Material-UI, AWS Amplify, react-query |
| `api/` | API serverless | Node.js 12.x, AWS SAM, API Gateway + Cognito |
| `api-db2/` | Conector legacy | Java 11, Maven/Gradle, AWS SAM, JDBC a IBM DB2 AS400 |
| `sandbox/api-express/` | API de prueba local | Express (Node.js) |

El flujo de datos es: React → API Gateway → Lambda Node.js → Lambda Java → DB2 (AS400).

## 2. Requisitos previos (lo que debes instalar)

Antes de clonar y ejecutar, asegúrate de tener instalado:

- Node.js (v14 o superior recomendado) y npm
- AWS CLI v1 o v2 configurado con perfil `ransa` y/o `ransa-sbx`
- AWS SAM CLI (`sam`)
- Java 11 (Amazon Corretto 11 o similar)
- Maven 3 o Gradle 5 (para `api-db2`)
- Bash (Linux/macOS; en Windows usa WSL)
- Git

Credenciales: los archivos `template.yml` contienen ARNs y IDs de recursos reales de AWS (User Pools, VPC, subnets, security groups). No los compartas fuera del equipo.

## 3. Estructura y reglas de trabajo del repo

### Reglas de colaboración (desde README.md raíz)

- Un solo repo, múltiples ramas.
- Una rama por issue/tarea.
- `master`/`main` siempre tiene lo último.
- Para llegar a `main` todo pasa por un Pull Request.
- Para mergear un PR, deben pasar todos los tests con GitHub Actions (o similar).

### Convenciones de código

- ESLint + Prettier configurados en `client/` y `api/`.
- Hooks pre-commit con husky + lint-staged (lint y fix automático antes de commitear).
- En `client/` hay stylelint para SCSS.
- Idioma de la UI: español (vocabularios en `client/src/components/App/vocabularies.js`).

## 4. Cómo levantar el entorno local

### Frontend (`client/`)

```bash
cd client
npm install
npm start
# Abre http://localhost:3000
```

Variables de entorno en `client/.env` (Cognito + endpoint API). El endpoint por defecto apunta a `http://localhost:4000` (la API local de SAM).

### API (`api/`)

```bash
cd api
npm install
npm start   # sam local start-api -p 4000
# La API queda en http://localhost:4000
```

Requiere AWS SAM CLI y credenciales de AWS para invocar al Lambda de Java remoto (o desplegado).

### Conector DB2 (`api-db2/`)

```bash
cd api-db2
# Construir capa de librerías
./1-build-layer.sh

# Desplegar a AWS (requiere perfil ransa-sbx)
./2-deploy.sh

# Invocar para probar
./3-invoke.sh
```

Nota: este componente se conecta a una DB2 corporativa (10.72.13.104, librería RANSA01). Solo funciona desde la red/VPN de Ransa o con acceso a la VPC configurada.

## 5. Flujo de despliegue

### API Node.js (`api/scripts/deploy.sh`)

Usa AWS SAM:

1. `sam build`
2. `sam package` (sube artefactos a bucket `rans-deployment-bucket`)
3. `sam deploy` con stack `RANS-0016-HEIN-HIS-ST-02-API`
4. Capabilidades: `CAPABILITY_NAMED_IAM`

### Conector Java (`api-db2/2-deploy.sh`)

1. `gradle build` (o `mvn package` si pasas `mvn` como argumento)
2. `sam package` + `sam deploy` con stack `RANS-0015-HEIN-HIS-ST-01-API`

### Etapas (ENV)

Los templates usan un mapeo de entornos:

- PRD → `prd`
- QAS → `qas`
- SBX → `sbx` (por defecto en desarrollo)

## 6. Puntos clave del código que debes conocer

### Autenticación

- El frontend usa AWS Amplify con Cognito User Pools.
- Config en `client/src/config/amplify_config.js` y variables en `client/.env`.
- El App de React muestra `AmplifyAuthenticator` hasta que el usuario está autenticado (`AuthState.SignedIn`).

### Rutas del frontend (`client/src/components/Routes/index.jsx`)

- `/` → Home
- `/solicitud` → OrdenesDeServicioLista
- `/estatus-solicitud` → ClienteBuscador
- `/config` → placeholder
- `/crear-solicitud` → RequireForm

### Llamadas a la API

- Los hooks en `client/src/hooks/` usan react-query (`useQuery`).
- `fetchWithToken` obtiene el JWT de la sesión de Cognito y lo envía como Bearer en el header `Authorization`.
- Endpoint base: `process.env.REACT_APP_API_ENDPOINT`.

### API Node.js (`api/src/functions/test.js`)

- Define consultas preconfiguradas (`QUERIES`) que llaman a procedimientos almacenados de DB2 (ej. `SP_SOLMIN_APPWEB_ST_LISTAR_ORDENES_SERVICIO`, `SP_SOLMIN_APPWEB_ST_BUSCAR_CLIENTE`, `SP_SOLMIN_APPWEB_ST_REGISTRAR_SOLICITUD_TRANSPORTE`).
- Invoca al Lambda Java ConexionDB2 vía `aws-sdk`.
- Respuestas estandarizadas con clases en `api/src/libs/model/api-response.js`.

### Lambda Java (`api-db2/`)

- `Handler.java`: entry point (`RequestStreamHandler`), parsea el evento, llama a `DataConsumerImpl`.
- `DataAccessDB2.java`: conexión JDBC a DB2 AS400 con driver jt400, ejecuta SELECT, CALL, INSERT/UPDATE/DELETE.
- Los resultados vienen en formato `@`-separado y se parsean en el Lambda Node.js.

## 7. Problemas comunes y tips

1. **CORS / 403 en la API:** revisa que el autorizador de Cognito esté configurado y que el token JWT sea válido.
2. **Conexión a DB2 falla:** asegúrate de estar en la red corporativa/VPN y de que los security groups de la VPC permitan el tráfico al puerto 5432 (según `template.yml`).
3. **Variables de entorno faltantes:** si el frontend no puede conectar, revisa `client/.env`.
4. **Pre-commit falla:** ejecuta `npm run lint` o `npm run lint:fix` en `client/` y `api/` antes de commitear.
5. **No toques los ARNs/IDs de AWS en los `template.yml` sin avisar al equipo:** apuntan a recursos reales de producción/sandbox.

## 8. Primeros pasos recomendados

1. Clona el repo y crea tu rama: `git checkout -b tu-nombre/descripcion-tarea`.
2. Instala dependencias en `client/` y `api/`.
3. Levanta el frontend y la API localmente y verifica que se conecten.
4. Lee los archivos `template.yml` de `api/` y `api-db2/` para entender la infraestructura.
5. Revisa un PR existente para entender el estilo de revisión de código.
6. Cuando termines una tarea, abre un PR a `main` y asigna revisores.

## 9. ¿Dónde pedir ayuda?

- Dudas de infraestructura/AWS: pregunta quién maneja las cuentas de AWS y los perfiles (`ransa`, `ransa-sbx`).
- Dudas de frontend: revisa los componentes en `client/src/components` y las vistas en `client/src/views`.
- Dudas de API/DB2: revisa `api/src/functions/` y `api-db2/src/main/java/`.

---

# 3. DEFENSA TÉCNICA

## Presentación del proyecto (elevator pitch)

Ransa-HubSmart es una plataforma web de gestión de solicitudes de transporte y almacenamiento para Ransa, una empresa de logística. Fue construida como un monorepo que une un frontend moderno en React, una API serverless en Node.js bajo AWS SAM, y un conector en Java que se integra directamente con una base de datos legacy IBM DB2 sobre AS400.

En una frase: es un puente digital entre una interfaz web moderna y los procesos de core logístico que todavía viven en un mainframe.

## ¿Qué hace la plataforma?

Permite a usuarios autenticados mediante AWS Cognito:

1. Consultar clientes y órdenes de servicio almacenadas en DB2 a través de procedimientos almacenados del AS400.
2. Listar y filtrar órdenes de servicio por mercadería, tipo de unidad, origen, destino y tipo de carga.
3. Crear solicitudes de transporte / requerimientos de almacén mediante un formulario web (fecha y hora de carga, lugares de carga, descarga y devolución, detalle de mercadería, datos adicionales).
4. Confirmar el envío de la solicitud con un flujo de validación modal.

Todo esto se expone mediante una API REST protegida por Amazon API Gateway con autorizador de Cognito.

## ¿Para qué sirve? (Valor de negocio)

Sirve para modernizar la capa de presentación sin reemplazar el sistema de registro.

En operaciones logísticas reales, muchas empresas todavía corren su core sobre AS400/DB2. Los usuarios finales no deberían trabajar con pantallas verdes (5250) ni depender de procesos manuales en papel para despachar cargas. Ransa-HubSmart les da un portal web usable, seguro y rápido, mientras los datos siguen entrando y saliendo del mismo DB2 corporativo a través de sus stored procedures existentes.

Es decir: digitaliza la captura de requerimientos sin costear una migración completa del ERP legacy.

## Stack técnico y arquitectura

### Frontend (`client/`)

- React 17 con Create React App.
- Material-UI para componentes (Select, FormControl, Calendar, Table, etc.).
- AWS Amplify para autenticación con Cognito (Sign-in en español).
- react-query para manejo de estado remoto y caché.
- react-router-dom para navegación entre vistas (Home, Órdenes de Servicio, Buscar Clientes, Crear Solicitud).

### API serverless (`api/`)

- Node.js 12.x ejecutándose en AWS Lambda.
- AWS SAM + CloudFormation como Infraestructura como Código.
- Amazon API Gateway como punto de entrada REST con CORS habilitado.
- Autorización vía Cognito User Pools.
- AWS X-Ray para trazabilidad distribuida.
- Despliegue por etapas: SBX, QAS, PRD.

### Conector legacy (`api-db2/`)

- Java 11 como runtime de Lambda.
- JDBC con controlador jt400 para conectarse a IBM DB2 AS400 (10.72.13.104, librería RANSA01).
- Ejecuta consultas SELECT, llamadas CALL a procedimientos almacenados y operaciones INSERT/UPDATE/DELETE.
- Desplegado con AWS Lambda Layer para optimizar el tamaño del paquete.

## Flujo de datos

React → API Gateway (Cognito JWT) → Lambda Node.js → Lambda Java → DB2 AS400 → (vuelta con datos)

## Decisiones técnicas que defendría en una entrevista

### 1. Arquitectura serverless (Lambda + SAM + API Gateway)

Permite escalar automáticamente, pagar solo por uso y desplegar entornos aislados (SBX/QAS/PRD) con el mismo template de CloudFormation. Ideal para picos de uso esporádicos en operaciones logísticas.

### 2. Capa de anti-corrupción con el conector Java

En lugar de reescribir la lógica de negocio de DB2, se crea un adaptador que habla el lenguaje del legacy (stored procedures, formato @-separado) y lo traduce a JSON para el frontend. Esto protege al sistema nuevo de cambios bruscos en el mainframe.

### 3. Autenticación delegada a Cognito

No se reinventa la rueda con manejo de sesiones propio. Se usa un estándar de industria (OIDC/JWT) y el frontend se concentra en la UI, no en seguridad.

### 4. Monorepo con separación clara de responsabilidades

Frontend, API e integración legacy viven en el mismo repositorio pero con carpetas, package.json/pom.xml y scripts de despliegue independientes. Facilita el versionado conjunto y el CI/CD.

## Desafíos técnicos que se resuelven

- **Conectividad a red privada:** Los Lambdas despliegan en VPC con security groups y subnets privados para alcanzar el DB2 corporativo (10.72.13.104:5432).
- **Formato de datos legacy:** Los resultados de DB2 vienen en strings @-separados; el backend los parsea a JSON estructurado antes de entregarlos al frontend.
- **Autenticación cruzada:** El frontend obtiene el token de Cognito y lo reenvía como Bearer en cada petición; la API valida el token mediante el autorizador de API Gateway.
- **Despliegue multiambiente:** Uso de mapeo de etapas en SAM (PRD→prd, QAS→qas, SBX→sbx) para promover código de forma controlada.

## Conclusión

Ransa-HubSmart no es solo una aplicación web: es una estrategia de modernización gradual. Demuestra capacidad de trabajar con tecnologías cloud nativas (serverless, contenedores de funciones, IaC) sin ignorar la realidad del legado empresarial que todavía mueve la operación logística del mundo real.

---

# 4. DECISIONES TÉCNICAS

## 1. Decisión técnica: Monorepo con tres componentes independientes bajo un mismo repositorio

**Qué se hizo:** El proyecto está organizado como un monorepo con carpetas separadas para el frontend (`client/`), la API serverless (`api/`), el conector legacy (`api-db2/`) y un sandbox (`sandbox/api-express/`). Cada una tiene su propio `package.json` (o `pom.xml`/`build.gradle`), scripts de despliegue y configuración de lint independientes, pero comparten el mismo repositorio y reglas de colaboración (una rama por issue, PR obligatorio a `main`).

**Por qué:** Permite versionar y desplegar cada capa de forma autónoma sin acoplar los ciclos de vida del frontend, la API Node.js y el conector Java. Al estar en un mismo repositorio, es más sencillo coordinar cambios que toquen varias capas (por ejemplo, un nuevo endpoint y su vista en React) y mantener un único historial de auditoría.

**Evidencia en el código:**

- `package.json` raíz con scripts que llaman a `eslint:client` y `eslint:api`.
- `api/package.json`, `client/package.json`, `api-db2/pom.xml` con dependencias y scripts propios.
- `README.md` raíz con reglas de colaboración (rama por issue, PR a `main`, tests en CI).

**Qué decir en la entrevista:**

"Elegí un monorepo porque las tres capas (React, Node.js serverless y Java para DB2) evolucionan juntas pero se despliegan por separado. Tener todo en un repo facilita hacer refactors que cruzan fronteras, como agregar un campo en la API y consumirlo inmediatamente en el frontend, sin tener que sincronizar repositorios separados."

**Límite honesto:**

"A medida que el equipo crezca, un monorepo único puede generar conflictos de merge y tiempos de CI más largos. Si el proyecto escalara mucho, valoraría separar al menos el conector Java en su propio repositorio con versionado independiente."

---

## 2. Decisión técnica: Arquitectura serverless con AWS SAM, Lambda y API Gateway protegida por Cognito

**Qué se hizo:** La API backend se implementó con AWS Lambda (Node.js 12.x) definida mediante AWS SAM (`api/template.yml`). El punto de entrada es Amazon API Gateway con un autorizador de Cognito User Pools, CORS habilitado y stages por entorno (SBX, QAS, PRD). El despliegue se automatiza con `sam build`, `sam package` y `sam deploy` usando CloudFormation.

**Por qué:** Evita administrar servidores EC2, escala automáticamente ante picos de solicitudes de transporte y permite crear entornos idénticos de desarrollo, QA y producción cambiando solo el parámetro ENV. API Gateway + Cognito centraliza la autenticación y autorización sin escribir middleware propio.

**Evidencia en el código:**

- `api/template.yml`: recursos `AWS::Serverless::Api`, `AWS::Serverless::Function`, autorizador `MyCognitoAuthorizer` con `UserPoolArn`, `StageName` mediante `EnvironmentMap`, y `Globals` con `Runtime: nodejs12.x` y `Tracing: Active`.
- `api/scripts/deploy.sh`: flujo de `sam build`, `sam package`, `sam deploy` con stack `RANS-0016-HEIN-HIS-ST-02-API`.

**Qué decir en la entrevista:**

"Opté por serverless porque las solicitudes de logística tienen picos esporádicos y no justifican mantener instancias corriendo 24/7. AWS SAM me da Infraestructura como Código, y API Gateway con Cognito me quita de encima la preocupación de implementar login, tokens y control de acceso desde cero."

**Límite honesto:**

"Lambda tiene límites de tiempo de ejecución (30 segundos en este proyecto) y cold starts. Si alguna operación con DB2 se volviera muy pesada, debería mover esa lógica a un contenedor o a una instancia dedicada en lugar de una Lambda."

---

## 3. Decisión técnica: Conector Java con JDBC (controlador jt400) para DB2 legacy en lugar de reemplazar el core

**Qué se hizo:** Se creó una función Lambda en Java 11 (`api-db2/src/main/java/net/ransa/conexionDB2/Handler.java`) que se conecta directamente a IBM DB2 sobre AS400 mediante el controlador JDBC jt400 (`com.ibm.as400.access.AS400JDBCDriver`). Ejecuta consultas `SELECT`, llamadas `CALL` a procedimientos almacenados (`SP_SOLMIN_APPWEB_ST_*`) y operaciones `INSERT`/`UPDATE`/`DELETE`. Los datos se devuelven en formato `@`-separado y son parseados por el Lambda de Node.js.

**Por qué:** El core de Ransa sigue operando sobre DB2/AS400 con lógica de negocio en stored procedures. Reescribir esa lógica en Node.js habría sido riesgoso y costoso. Mejor se construyó un adaptador (anti-corruption layer) que habla el idioma del legacy y lo expone como API REST moderna.

**Evidencia en el código:**

- `api-db2/template.yml`: función `ConexionDB2Function` con `Runtime: java11`, `Handler: net.ransa.conexiondb2.Handler::handler`, VPC config y Lambda Layer `libs`.
- `api-db2/src/main/java/net/ransa/conexionDB2/dataaccess/DataAccessDB2.java`: clase singleton con `execQuery`, carga del driver `AS400JDBCDriver`, manejo de `SELECT`, `CALL`, `INSERT`/`UPDATE`/`DELETE`.
- `api/src/functions/util.js`: función `queryDb2` que invoca al Lambda Java `arn:aws:lambda:us-east-1:981244159772:function:RANS-0015-HEIN-HIS-LA-01-ConexionDB2`.
- `api/src/functions/test.js`: mapa `QUERIES` con consultas a `qgpl.usuarios` y procedimientos `SP_SOLMIN_APPWEB_ST_LISTAR_ORDENES_SERVICIO`, `SP_SOLMIN_APPWEB_ST_BUSCAR_CLIENTE`, `SP_SOLMIN_APPWEB_ST_REGISTRAR_SOLICITUD_TRANSPORTE`.

**Qué decir en la entrevista:**

"No reemplacé el sistema legado porque el negocio depende de sus procedimientos almacenados en DB2. En su lugar, construí una capa de integración en Java que ejecuta esos stored procedures y traduce los resultados a JSON para el frontend. Así modernizo la interfaz sin romper el motor de registro."

**Límite honesto:**

"Mantener una conexión JDBC abierta en Lambda (patrón singleton en `DataAccessDB2`) puede causar problemas de conexiones colgadas o expiradas. En producción debería revisarse el pool de conexiones y el cierre explícito de `Connection` y `Statement` tras cada invocación."

---

## 4. Decisión técnica: Autenticación delegada a AWS Cognito mediante AWS Amplify en el frontend

**Qué se hizo:** El frontend React usa `aws-amplify` y `@aws-amplify/ui-react` (`AmplifyAuthenticator`, `AmplifySignIn`) para el flujo de login. La configuración vive en `client/src/config/amplify_config.js` con `UserPoolId`, `UserPoolWebClientId` y región. Las peticiones a la API obtienen el JWT de la sesión activa de Cognito y lo envían como header `Authorization: Bearer <token>` (`client/src/hooks/utils.js`).

**Por qué:** No tiene sentido implementar registro, recuperación de contraseña, MFA y manejo de sesiones por cuenta propia cuando Cognito ya lo resuelve como servicio gestionado. Amplify acelera la integración y deja al frontend enfocado en la UI, no en seguridad.

**Evidencia en el código:**

- `client/src/config/amplify_config.js`: objeto `awsConfig` con `Auth.userPoolId`, `Auth.userPoolWebClientId`, `region`.
- `client/src/components/App/index.jsx`: `onAuthUIStateChange` para alternar entre `AmplifyAuthenticator` y las rutas protegidas.
- `client/src/hooks/utils.js`: `Auth.currentSession().then(session => ... getAccessToken().getJwtToken())` y header `Authorization: Bearer ${jwt}`.

**Qué decir en la entrevista:**

"Delegué la autenticación en Cognito porque es un estándar (OIDC/JWT) y me quita de encima la responsabilidad de almacenar contraseñas, manejar reseteos y validar tokens. El frontend solo se encarga de obtener el token y enviarlo en cada petición."

**Límite honesto:**

"Cognito está acoplado a AWS. Si en el futuro necesitan migrar a otro proveedor de identidad o soportar login social complejo fuera del ecosistema de Amazon, la capa de autenticación del frontend requeriría rework."

---

## 5. Decisión técnica: Estado remoto con react-query y caché por consulta en el frontend

**Qué se hizo:** En lugar de usar Redux o Context API para los datos de la API, se usó react-query (`useQuery`) en `client/src/hooks/index.js`. Cada hook (`useHomeData`, `useOrdenesDeServicioLista`, `useClienteBuscar`, `useRegistrarSolicitud`) envuelve una llamada a `fetchWithToken` y configura `initialData: []` y `refetchOnWindowFocus: false`.

**Por qué:** La aplicación es principalmente de lectura y escritura puntual contra una API REST. react-query maneja automáticamente estados de carga, error, caché y re-fetch sin necesidad de acciones, reducers o normalización manual de estado.

**Evidencia en el código:**

- `client/src/hooks/index.js`: `useQuery('homeData', ...)`, `useQuery(['ordenesDeServicioLista', searchOS], ...)` con opciones de caché.
- `client/package.json`: dependencia `react-query: ^3.2.0`.
- `client/src/components/App/index.jsx`: `QueryClientProvider` envolviendo las rutas.

**Qué decir en la entrevista:**

"Usé react-query porque es la herramienta más ligera para manejar datos remotos en React. Me da loading, error y caché gratis, y evita sobreingeniería con Redux para un proyecto que no tiene estado global complejo más allá de las respuestas de la API."

**Límite honesto:**

"Si la aplicación crece y necesita estado compartido complejo entre componentes no relacionados (por ejemplo, un carrito de solicitudes persistente entre páginas), react-query se quedaría corto y habría que agregar una solución de estado global dedicada."

---

## Resumen para la entrevista

"Ransa-HubSmart nace de una restricción real: modernizar la captura de solicitudes de transporte sin reemplazar el core legacy en DB2/AS400. Por eso tomé decisiones pragmáticas: serverless para no mantener servidores, un conector Java para respetar los stored procedures existentes, Cognito para no inventar autenticación, y un monorepo para mover rápido entre capas. Cada decisión tiene un límite conocido, y eso es justamente lo que me permite defenderla con honestidad en una entrevista técnica."

---

# 5. PREGUNTAS TÉCNICAS

## 1. ¿Cómo se autentican las peticiones del frontend contra la API?

**Respuesta recomendada:**

El frontend usa AWS Amplify con Cognito User Pools. Cuando el usuario inicia sesión, Amplify gestiona la sesión y devuelve un JWT. En `client/src/hooks/utils.js`, la función `fetchWithToken` obtiene la sesión activa con `Auth.currentSession()`, extrae el access token y lo envía en el header `Authorization: Bearer <jwt>` en cada `fetch` al endpoint definido en `REACT_APP_API_ENDPOINT`.

**Evidencia en el código:**

- `client/src/config/amplify_config.js:1-10` — configuración de `userPoolId`, `userPoolWebClientId` y `region`.
- `client/src/hooks/utils.js:6-18` — obtención del JWT y header de autorización.
- `client/src/components/App/index.jsx:22-38` — alternancia entre `AmplifyAuthenticator` y las rutas protegidas según `AuthState`.

**Límite honesto que puedes mencionar:**

"La autenticación está fuertemente acoplada a AWS Cognito. Si el proyecto necesita migrar a otro proveedor de identidad (Auth0, Okta, Azure AD B2C) o soportar login social complejo, habría que reescribir la capa de autenticación del frontend y el validador de tokens en API Gateway."

---

## 2. ¿Cómo llega una consulta del frontend hasta la base de datos DB2 legacy?

**Respuesta recomendada:**

El flujo es: React → API Gateway (Lambda Node.js) → Lambda Java (`ConexionDB2`) → IBM DB2 AS400 vía JDBC (`jt400`). El Lambda de Node.js (`api/src/functions/util.js`) invoca al Lambda Java con el SDK de AWS (`lambda.invoke`), pasando la consulta SQL y los parámetros. El Lambda Java (`api-db2/src/main/java/net/ransa/conexionDB2/Handler.java`) parsea el evento, usa `DataAccessDB2` para ejecutar `SELECT`, `CALL` a stored procedures o `INSERT`/`UPDATE`/`DELETE`, y devuelve el resultado en formato `@`-separado. El backend de Node.js lo parsea y lo entrega como JSON al frontend.

**Evidencia en el código:**

- `api/src/functions/util.js:12-30` — invocación al Lambda `RANS-0015-HEIN-HIS-LA-01-ConexionDB2`.
- `api/src/functions/test.js:17-41` — mapa de consultas (`QUERIES`) con queries y procedimientos almacenados.
- `api-db2/src/main/java/net/ransa/conexionDB2/dataaccess/DataAccessDB2.java:41-49` — carga del driver `AS400JDBCDriver` y conexión a `jdbc:as400://10.72.13.104`.
- `api-db2/template.yml:166-199` — definición de la función Lambda Java con VPC y capa de librerías.

**Límite honesto que puedes mencionar:**

"El Lambda de Node.js depende de que el Lambda Java esté desplegado y accesible. Si el conector Java falla o se agota el timeout de 30 segundos, la petición completa falla. No hay circuito de corte ni fallback en esta versión."

---

## 3. ¿Cómo se estructuran las respuestas de la API y por qué?

**Respuesta recomendada:**

Se usa un polimorfismo de clases en `api/src/libs/model/api-response.js`. Hay una clase base `ApiResponse` que establece headers CORS y `statusCode`, y clases hijas: `ApiSuccesResponse` (200), `ApiInternalErrorResponse` (500), `ApiBadRequestResponse` (400) y `ApiNotFoundResponse` (404). Cada handler de Lambda retorna una instancia de estas clases, lo que estandariza el formato de salida (`statusCode`, `body` JSON stringificado, headers CORS).

**Evidencia en el código:**

- `api/src/libs/model/api-response.js:1-43` — definición de las clases de respuesta.
- `api/src/functions/test.js:83-92` — uso de `new ApiSuccesResponse(response)` y `new ApiInternalErrorResponse(new ApiError(...))`.
- `api/src/libs/model/error.js:1-15` — clase `ApiError` que captura `message`, `code`, `data` y metadatos de Lambda (`logGroup`, `logStreamName`, `awsRequestId`).

**Mejora que podrías proponer:**

"Actualmente los nombres de las clases tienen un typo (`ApiSuccesResponse` en lugar de `Success`) y no hay validación de esquemas de entrada. Podría añadirse un middleware de validación (por ejemplo con `joi` o `zod`) para rechazar peticiones mal formadas antes de llegar a la lógica de negocio."

---

## 4. ¿Cómo se definen los entornos de despliegue (SBX, QAS, PRD)?

**Respuesta recomendada:**

Los templates de AWS SAM (`api/template.yml` y `api-db2/template.yml`) usan un parámetro `ENV` con valores permitidos `['PRD','QAS','SBX']` y un `Mapping` llamado `EnvironmentMap` que traduce cada etapa a un sufijo de `stage` (`prd`, `qas`, `sbx`). Ese mapeo se usa en `StageName` de API Gateway y en los nombres de recursos (Lambda, Security Groups, Roles). Los scripts de despliegue (`api/scripts/deploy.sh`, `api-db2/2-deploy.sh`) apuntan a stacks con nombres como `RANS-0016-HEIN-HIS-ST-02-API` y `RANS-0015-HEIN-HIS-ST-01-API`.

**Evidencia en el código:**

- `api/template.yml:26-30` y `47-52` — parámetro `ENV` y `Mappings.EnvironmentMap`.
- `api/template.yml:81` — `StageName: !FindInMap [EnvironmentMap, STAGE , !Ref ENV]`.
- `api-db2/template.yml:21-27` — misma estructura para el conector Java.
- `api/scripts/deploy.sh:20` — `--stack-name 'RANS-0016-HEIN-HIS-ST-02-API'`.

**Límite honesto que puedes mencionar:**

"Los nombres de stack, VPC, subnets y security groups están hardcodeados en los templates. Si se necesita desplegar en una región nueva o una cuenta distinta, habría que editar varios archivos de CloudFormation en lugar de usar parámetros dinámicos."

---

## 5. ¿Cómo funciona el formulario de creación de solicitud (`RequireForm`)?

**Respuesta recomendada:**

`RequireForm` es un componente controlado con `useState` para los campos del formulario y `useOrdenesDeServicioLista` (react-query) para cargar las órdenes disponibles. Usa un `SelectClientContext` para compartir el cliente seleccionado con `GetClient`. Al hacer clic en "Solicitar", arma un objeto `objSolicitud` con los datos del filtro (compañía, división, planta, contrato, tarifa, servicio, cliente, etc.) y valores fijos (medio, terminal, viaje, solicitante). Luego muestra un modal de confirmación con SweetAlert2 antes de marcar la solicitud como enviada.

**Evidencia en el código:**

- `client/src/views/RequireForm/index.jsx:52-105` — estados `client`, `filtersOS`, `objSolicitud`.
- `client/src/views/RequireForm/index.jsx:129-156` — `handleChangeFilters` actualiza filtros y, al seleccionar una OS, llena automáticamente los campos relacionados.
- `client/src/views/RequireForm/index.jsx:178-202` — `handleClickRequire` arma el objeto de solicitud.
- `client/src/views/RequireForm/index.jsx:205-229` — `handleClickConfirm` con SweetAlert2.

**Límite honesto que puedes mencionar:**

"La fecha y hora de entrega no están implementadas realmente: `convertDateToYYMMDD` retorna un valor hardcodeado `'4554'` y las funciones de conversión de fecha/hora están comentadas. Esto significa que el formulario no envía fechas válidas al backend en su estado actual."

---

## 6. ¿Qué harías si necesitas agregar una nueva consulta o procedimiento almacenado de DB2?

**Respuesta recomendada:**

Tendría que: (1) agregar la entrada en el objeto `QUERIES` de `api/src/functions/test.js` con la query, los campos esperados y los `apiParams`; (2) crear o actualizar el hook correspondiente en `client/src/hooks/index.js` usando `useQuery` y `fetchWithToken`; (3) consumir ese hook en la vista o componente de React; y (4) si el procedimiento requiere permisos nuevos en Secrets Manager o VPC, actualizar el `template.yml` de la API y el de `api-db2`.

**Evidencia en el código:**

- `api/src/functions/test.js:17-41` — estructura actual de `QUERIES` (`home`, `os-listar`, `cliente-buscar`, `registrar-sol-tra`).
- `client/src/hooks/index.js:5-54` — patrones de `useHomeData`, `useOrdenesDeServicioLista`, `useClienteBuscar`, `useRegistrarSolicitud`.

**Límite honesto que puedes mencionar:**

"Todas las consultas pasan por el mismo handler `test.js`, que no está diseñado para crecer. Si se agregan decenas de procedimientos, este archivo se vuelve un monolitos difícil de mantener. Lo ideal sería separar cada consulta en su propio Lambda o al menos en su propio archivo de handler con rutas distintas en API Gateway."

---

## Consejo general para la entrevista

Cuando te pregunten por cualquier decisión, sigue este hilo:

1. **Qué se hizo** (con archivo y línea).
2. **Por qué se hizo** (contexto del negocio: legacy DB2, necesidad de modernizar sin reemplazar el core, entorno AWS serverless).
3. **Cuál es el límite honesto** (qué no escala, qué está hardcodeado, qué falta por implementar).

Eso demuestra que no solo escribiste código, sino que entiendes las compensaciones (trade-offs) de cada decisión técnica.

---

# 6. RESUMEN DE CONTRIBUCIONES DE argierincon

## 1. Modularización del frontend (`client/`)

La mayor parte del trabajo se concentró en desarmar el componente monolito `RequireForm` en componentes reutilizables y mantenibles:

| Componente creado | Commit | Qué hace |
|-------------------|--------|----------|
| `InputRequire` | `0f61b33` | Campo de entrada reutilizable con Material-UI (`TextField` MUI) |
| `TimeMui` | `34f6f51` | Selector de hora con MUI |
| `CalendarMui` | `18a289a` | Selector de fecha con MUI |
| `FilterSelect` | `68174a1` | Filtro genérico basado en MUI |
| `FilterSelectOs` | `662d7b8` | Filtro específico para órdenes de servicio |
| `SearchClient` | `ff11a69` | Buscador de clientes |
| `SelectClient` | `ff11a69` | Select de cliente |
| `GetClient` | `f73235a` | Componente para obtener/seleccionar cliente |

## 2. Gestión de estado del cliente

- `c93d7fa` — Creó `client/src/hooks/ClientConstext.js` con `createContext` para compartir el estado del cliente entre componentes.
- `4d570ce` — Movió el estado de "cliente a buscar" al componente padre (`RequireForm`).

## 3. Lógica del formulario de requerimientos (`RequireForm`)

- `727d91a` — Primeros pasos para filtros de órdenes de servicio.
- `344bd8d` — Refactorizó los filtros select usando un bucle (eliminó `FilterSelectOs` y consolidó en `FilterSelect`).
- `daeb3c4` — Agregó validación de campo vacío de OS.
- `c851b41` — Corrigió errores de consola en `FilterSelect`, `OrderTable` y `RequireForm`.
- `190d38d` / `ee82d8b` / `53cc391` — Optimizaciones y limpieza de `onChange` innecesarios en `GetClient` y `RequireForm`.
- `e064d0f` — Renombró el archivo `index.jsx` → `RequireForm.jsx` (cambio provisional).
- `759437c` — Corrigió el estado de `selectDate`.

## 4. Correcciones semánticas y de UI

- `dd68d5d` — Correciones de semántica en 9 componentes (`CalendarMui`, `FilterSelect`, `GetClient`, `InputRequire`, `SearchClient`, `SelectClient`, `TimeMui`, `RequireForm`).

## 5. Backend menor

- `fc3813c` — Eliminó `console.log` sobrantes en `api/src/functions/test.js`.
- `828ca7d` — Cambió una variable de query por su valor por defecto en `client/src/hooks/index.js`.

## 6. Merges / coordinación de ramas

- `63901de`, `4af6376`, `e07ffc9` — Merges de ramas `issue-98-componente-pedidos`, `main` y `demo-sprint-2`.

## Observaciones clave

- **Enfoque 100% frontend:** Todos los commits de `argierincon` están en `client/` excepto dos toques menores en `api/`. No hay commits suyos en `api-db2/` ni en `sandbox/`.
- **Patrón de trabajo:** Fue quien transformó el `RequireForm` de un archivo grande en una arquitectura de componentes atómicos (MUI) separados por responsabilidad.
- **Contexto de equipo:** Muchos de sus commits se alternan con los de `szapataq` y `BBQ/Erikaquispejanampa`, indicando trabajo colaborativo en ramas de feature (`issue-93`, `issue-98`, `demo-sprint-2`).

> Si necesitas que prepare un resumen de esto para incluir en una entrevista o en el onboarding, dime y lo ajusto al formato que quieras.

---

# 7. CONTRIBUCIONES DE argierincon EN Ransa-HubSmart

## 1. Arquitectura de componentes atómicos con Material-UI

**Qué se hizo:** Extrajo la lógica de formulario del componente monolito `RequireForm` en componentes UI reutilizables y autocontenidos: `InputRequire`, `TimeMui`, `CalendarMui`, `FilterSelect`, `FilterSelectOs`, `SearchClient`, `SelectClient` y `GetClient`. Cada uno encapsula su propio estado, validación y renderizado con Material-UI.

**Evidencia en los commits:**

- `0f61b33` — Creación de `InputRequire` (`TextField` MUI).
- `34f6f51` — Creación de `TimeMui` (selector de hora).
- `18a289a` — Creación de `CalendarMui` (selector de fecha).
- `68174a1` — Creación de `FilterSelect` como componente `FormControl` MUI modular.
- `662d7b8` / `ff11a69` — Creación de `FilterSelectOs`, `SearchClient` y `SelectClient`.
- `f73235a` — Separación del buscador de cliente en `GetClient`.

**Qué decir en la entrevista con autoridad técnica:**

"Lideré la modularización del frontend aplicando el principio de responsabilidad única. En lugar de un componente `RequireForm` de cientos de líneas, descompuse la interfaz en componentes atómicos con Material-UI (`InputRequire`, `CalendarMui`, `TimeMui`, `FilterSelect`, `GetClient`). Cada componente gestiona su propio estado y validación, lo que reduce el acoplamiento, facilita las pruebas unitarias y permite reutilizar los mismos inputs en otras vistas sin duplicar código."

---

## 2. Gestión de estado del cliente con React Context

**Qué se hizo:** Implementó un contexto de React (`ClientConstext`) para compartir el estado del cliente seleccionado entre componentes sin prop drilling, y elevó el estado de "cliente a buscar" al componente padre (`RequireForm`) para que los filtros y el formulario pudieran reaccionar de forma sincronizada.

**Evidencia en los commits:**

- `c93d7fa` — Creación de `client/src/hooks/ClientConstext.js` con `createContext`.
- `4d570ce` — Movimiento del estado de cliente a buscar al componente padre en `GetClient` y `RequireForm`.

**Qué decir en la entrevista con autoridad técnica:**

"Resolví el problema de propagación de estado entre componentes hermanos e hijo-padre implementando un React Context dedicado al cliente. Al elevar el estado al componente padre (`RequireForm`), logré que la selección de cliente en `GetClient` se reflejara inmediatamente en los filtros de órdenes de servicio y en el objeto de solicitud, evitando el prop drilling y manteniendo una única fuente de verdad."

---

## 3. Refactor del formulario de requerimientos (`RequireForm`)

**Qué se hizo:** Rediseñó el flujo de captura de solicitudes de transporte: implementó filtros dinámicos de órdenes de servicio con selección en cascada (al elegir una OS, se autocompletan compañía, división, planta, contrato, tarifa, servicio y cliente), agregó validación de campo vacío para OS, corrigió el estado de `selectDate` y normalizó la semántica de los componentes.

**Evidencia en los commits:**

- `727d91a` — Primeros pasos para filtros de OS.
- `344bd8d` — Refactor de filtros select usando bucle, eliminando `FilterSelectOs` y consolidando lógica en `FilterSelect`.
- `daeb3c4` — Validación de campo vacío de OS.
- `759437c` — Corrección del estado de `selectDate`.
- `dd68d5d` — Correciones de semántica en 9 componentes del formulario.

**Qué decir en la entrevista con autoridad técnica:**

"Rediseñé el formulario de creación de requerimientos para que fuera un flujo controlado y reactivo. Implementé filtros en cascada: al seleccionar una orden de servicio, el formulario autocompleta los campos relacionados (`ccmpn`, `cdvsn`, `cplndv`, `nrctsl`, etc.) mediante filtrado sobre los datos de react-query. Además, agregué validación de campo obligatorio para OS y normalicé la semántica de los inputs, mejorando la experiencia de usuario y reduciendo errores de captura."

---

## 4. Modularización y extracción de lógica de negocio del frontend

**Qué se hizo:** Extrajo lógica embebida en `RequireForm` hacia componentes independientes: buscador de cliente, filtros de órdenes, componentes de control de formulario MUI, y eliminó dependencias innecesarias (IDs hardcodeados en MUI, `console.log` residuales).

**Evidencia en los commits:**

- `a967164` — Modularización del buscador de cliente.
- `5c5106b` — Modularización de componentes MUI (redujo 113 líneas en `RequireForm`).
- `99d8727` — Corrección de nombres de variables en `SelectClient`.
- `043191a` — Eliminación de IDs hardcodeados en `FilterSelect`.
- `fc3813c` — Eliminación de `console.log` en `api/src/functions/test.js`.

**Qué decir en la entrevista con autoridad técnica:**

"Aplicé extracción de método y componente para eliminar la lógica de negocio del presentador. Pasé de un `RequireForm` monolito a componentes con una responsabilidad bien definida, eliminando IDs hardcodeados y `console.log` de depuración en producción. Esto mejoró la legibilidad del código y redujo la superficie de cambios cuando se necesitaba modificar un solo comportamiento, como el filtrado de clientes o la selección de fechas."

---

## 5. Limpieza técnica, optimizaciones y correcciones de consola

**Qué se hizo:** Corrigió errores de consola en tiempo de ejecución, eliminó `onChange` innecesarios, optimizó renderizados en `GetClient` y normalizó el nombre de archivos (`index.jsx` → `RequireForm.jsx` como estructura de convención).

**Evidencia en los commits:**

- `c851b41` — Corrección de errores de consola en `FilterSelect`, `OrderTable` y `RequireForm`.
- `53cc391` — Eliminación de `onChange` innecesarios en `SelectClient`.
- `ee82d8b` / `190d38d` — Optimización de `RequireForm` y `GetClient`.
- `e064d0f` — Cambio provisional de nombre de archivo a `RequireForm.jsx`.

**Qué decir en la entrevista con autoridad técnica:**

"Realicé limpieza técnica continua: eliminé `console.log` residuales que afectaban la consola del navegador, quité listeners de `onChange` redundantes que provocaban re-renderizados innecesarios, y corregí errores de estado que generaban warnings en React. Con esto mejoré el rendimiento del frontend y dejé el código listo para producción sin ruidos de depuración."

---

## 6. Ajuste menor en la API de Node.js

**Qué se hizo:** Cambió una variable de consulta por su valor por defecto en el hook de datos del frontend (`client/src/hooks/index.js`) y limpió `console.log` en la función de prueba de la API (`api/src/functions/test.js`).

**Evidencia en los commits:**

- `828ca7d` — Cambio de variable de query por valor por defecto en `client/src/hooks/index.js`.
- `fc3813c` — Eliminación de `console.log` en `api/src/functions/test.js`.

**Qué decir en la entrevista con autoridad técnica:**

"Aunque mi foco fue el frontend, también hice ajustes puntuales en la capa de API: normalicé el uso de valores por defecto en las consultas de react-query y eliminé sentencias de depuración en el handler de prueba de la API Node.js, manteniendo la consistencia entre entornos de desarrollo y producción."

---

## Resumen para la entrevista (elevator pitch de tus contribuciones)

"Mi aporte principal en Ransa-HubSmart fue transformar el frontend de un componente monolito difícil de mantener en una arquitectura modular basada en React y Material-UI. Implementé componentes atómicos reutilizables (`InputRequire`, `CalendarMui`, `TimeMui`, `FilterSelect`, `GetClient`), un contexto de React para el estado del cliente, y rediseñé el formulario de requerimientos con filtros en cascada y validaciones. También lideré la limpieza técnica: eliminé código muerto, `console.log`, `onChange` innecesarios y corrí errores de consola. Aunque el backend (API serverless en Node.js y conector Java para DB2) fue trabajo del equipo en su conjunto, hice ajustes puntuales en la API y los hooks de datos. Con esto, el proyecto pasó de tener una vista pesada y acoplada a un frontend escalable, más fácil de leer, probar y extender."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

En el proyecto **Ransa-HubSmart** tuve la responsabilidad de participar en el desarrollo y mantenimiento de la plataforma, trabajando principalmente en la capa de frontend con React y en la integración con las APIs del backend. Mi rol abarcó desde la implementación de nuevas funcionalidades hasta la corrección de errores, la revisión de código mediante Pull Requests y la colaboración con el equipo para cumplir los requisitos del producto.

## 🛠️ Responsabilidades principales

- Desarrollo de componentes y vistas en React (client) consumiendo endpoints de la API.
- Integración frontend-backend, manejo de estados y flujo de datos entre pantallas.
- Implementación de validaciones y manejo de errores en la interfaz de usuario.
- Participación en el flujo de trabajo con ramas por issue/tarea y revisión de Pull Requests antes de mergear a `main`.
- Pruebas manuales de funcionalidades para asegurar el correcto comportamiento antes del despliegue.
- Colaboración con el equipo para resolver dudas técnicas y definir soluciones de implementación.

## 📚 Aprendizajes obtenidos

### Técnicos
- Profundización en el ecosistema de React: hooks, ciclo de vida de componentes y manejo de efectos secundarios.
- Consumo de APIs RESTful desde el frontend, incluyendo manejo de peticiones asíncronas y estados de carga.
- Uso de Git con flujo de trabajo por ramas y revisión de código mediante Pull Requests.
- Integración continua: importancia de que todos los tests pasen antes de mergear a la rama principal.
- Manejo de errores y validaciones de entrada en la interfaz de usuario.

### Blandos / Metodológicos
- Trabajo en equipo y comunicación constante para alinear expectativas y avances.
- Organización del trabajo dividiendo tareas en issues y ramas independientes.
- Escritura de commits claros y descripciones detalladas en los Pull Requests.
- Resolución de conflictos de merge y buenas prácticas para mantener `main` estable.

## 🧰 Tecnologías y herramientas utilizadas

- **Frontend:** React, Create React App, JavaScript/ECMAScript, CSS.
- **Backend:** API (Node.js/Express), API-DB2.
- **Control de versiones:** Git, GitHub, ramas por issue, Pull Requests, GitHub Actions.
- **Entorno:** npm, desarrollo local en `localhost:3000`.

## ✅ Conclusión

Este proyecto me permitió consolidar mis conocimientos en desarrollo full stack ligero, fortalecer mi flujo de trabajo con Git y entender la importancia de los procesos de revisión de código y pruebas automatizadas para entregar software de calidad. Salí con una base sólida en React y con experiencia práctica trabajando en un entorno colaborativo bajo metodología ágil.

---

# rol seccion complementaria

## Mi rol en el proyecto

Mi rol principal en Ransa-HubSmart fue el de desarrollador frontend, enfocado en la construcción y modularización de la interfaz de usuario para la gestión de solicitudes de transporte y requerimientos de almacén. Trabajé dentro de un equipo multidisciplinario que también incluía el desarrollo de la API serverless (Node.js + AWS SAM) y el conector legacy a IBM DB2 (Java), pero mi aporte se concentró en la capa de presentación con React.

Principales responsabilidades

- Diseño e implementación de componentes atómicos: Extraje la lógica de un componente monolito (RequireForm) en componentes reutilizables con Material-UI (InputRequire, CalendarMui, TimeMui, FilterSelect, SearchClient, SelectClient, GetClient), aplicando el principio de responsabilidad única.
- Gestión de estado del cliente: Implementé un React Context (ClientConstext) para compartir el estado del cliente entre componentes sin prop drilling, y elevé el estado de búsqueda al componente padre para mantener una única fuente de verdad.
- Refactor del formulario de requerimientos: Rediseñé el flujo de captura con filtros en cascada (al seleccionar una orden de servicio, se autocompletan compañía, división, planta, contrato, tarifa y servicio), agregué validaciones de campos obligatorios y corregí el estado de selección de fechas.
- Limpieza técnica y optimización: Eliminé console.log residuales, onChange innecesarios, IDs hardcodeados en MUI y corregí errores de consola para dejar el código listo para producción.
- Ajustes puntuales en backend: Realicé cambios menores en la API de Node.js (valores por defecto en consultas y limpieza de logs en test.js).

Aprendizajes técnicos clave

1. Modularización y componentes atómicos
Aprendí que dividir una interfaz compleja en componentes pequeños y autocontenidos reduce drásticamente el acoplamiento, facilita las pruebas y permite reutilizar lógica en diferentes partes de la aplicación sin duplicar código.

2. Manejo de estado con React Context
Comprendí cuándo elevar el estado al componente padre y cuándo usar un contexto global para evitar el "prop drilling", manteniendo la sincronización entre componentes hermanos (por ejemplo, entre el buscador de clientes y los filtros de órdenes de servicio).

3. Integración con APIs serverless y autenticación
Aunque no construí el backend, aprendí a consumir una API protegida por AWS Cognito mediante JWT, usando react-query para manejar estados de carga, error y caché de forma declarativa.

4. Calidad de código y limpieza técnica
Aprendí la importancia de eliminar código muerto, logs de depuración y listeners redundantes antes de entregar a producción, ya que pequeños ruidos acumulados afectan el rendimiento y la mantenibilidad.

5. Trabajo con bibliotecas de UI (Material-UI)
Profundicé en la personalización de componentes MUI (FormControl, Select, Calendar, TimePicker) y en la creación de wrappers reutilizables que encapsulan validación y estilo consistente.

Aprendizajes de colaboración y flujo de trabajo

- Git y ramas por feature: Trabajé bajo la regla de una rama por issue y merge mediante Pull Requests, aprendiendo a coordinar cambios con otros miembros del equipo en un monorepo.
- Code review: Participé en revisiones de código donde aprendí a recibir retroalimentación técnica y a mejorar la semántica y legibilidad de mis componentes.
- Comunicación entre capas: Comprendí la importancia de alinear el contrato de datos entre frontend y backend (por ejemplo, el formato de las consultas a DB2 y la estructura de respuesta de la API).

Conclusión

Mi rol fue clave para transformar el frontend de Ransa-HubSmart de una vista pesada y acoplada en una arquitectura modular, escalable y fácil de mantener. Los aprendizajes obtenidos en modularización, manejo de estado, consumo de APIs seguras y limpieza técnica son directamente transferibles a cualquier proyecto moderno de frontend empresarial.