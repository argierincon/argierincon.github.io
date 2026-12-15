# @notifications — Servicio de Notificaciones por WhatsApp
última actualización: viernes 11 de diciembre de 2026, 8:17pm

Proyecto: `Blooz-Dev/notifications` (versión `1.0.0`)
Punto de entrada: `app/app.js` → `src/index.js`


---

## ¿Qué problema resuelve este proyecto? ¿Es un problema real en el mercado?

### Problema que resuelve

Las empresas necesitan enviar notificaciones transaccionales por WhatsApp (estado de pedidos, reprogramación de entregas, cambios de dirección, recordatorios) a sus clientes, pero hacerlo de forma descentralizada genera varios problemas:

1. **Duplicación de integraciones**: Cada equipo o módulo termina escribiendo su propio código para llamar a la WhatsApp Cloud API de Meta, gestionar tokens, armar payloads de plantillas y manejar errores.
2. **Acoplamiento con el core del negocio**: El sistema principal queda ligado a un proveedor de mensajería específico, dificultando cambios o pruebas.
3. **Falta de estandarización**: No hay un lugar único que valide quién puede enviar notificaciones, qué plantillas usar o cómo registrar los envíos.
4. **Complejidad operativa**: Mantener un servidor siempre encendido solo para enviar notificaciones es costoso e innecesario para cargas esporádicas.

### ¿Es un problema real en el mercado?

Sí. Cualquier empresa que use WhatsApp Business API o WhatsApp Cloud API como canal de notificaciones enfrenta estos desafíos:

- Meta exige plantillas preaprobadas para mensajes notificativos (no se puede enviar texto libre sin consentimiento previo).
- Existen límites de velocidad (rate limits) y políticas de opt-in que deben respetarse centralizadamente.
- Los equipos de producto quieren mover el orden o contenido de las notificaciones sin tocar el código del núcleo de la aplicación.
- Es común necesitar escalar envíos rápidamente en campañas o picos estacionales sin aprovisionar servidores manualmente.

Es un problema real, válido y frecuente en e-commerce, logística, fintech y servicios con comunicación masiva por WhatsApp.

### ¿Cómo lo resuelve @notifications?

Es un microservicio centralizado que:

- Expone una API única (`POST /whatsapp/send`) para enviar plantillas de WhatsApp con parámetros dinámicos.
- Autentica peticiones mediante JWT para que solo servicios autorizados puedan enviar notificaciones.
- Implementa el webhook de verificación requerido por Meta (`GET /whatsapp/`) para activar el canal.
- Se despliega como AWS Lambda vía Serverless Framework, escalando automáticamente y pagando solo por uso.
- Aisla la lógica de WhatsApp (payloads, plantillas, tokens de Meta) del resto del ecosistema.

Así, el negocio obtiene un canal de notificaciones por WhatsApp confiable, seguro y desacoplado del sistema principal.

---

## 1. ¿Qué es? ¿Qué hace? ¿Para qué sirve?

Es un **microservicio de notificaciones por WhatsApp** desarrollado en **Node.js + Express**, desplegado como **AWS Lambda** mediante el **Serverless Framework**.

Su objetivo es:
- Recibir solicitudes para enviar notificaciones por WhatsApp (plantillas de Meta/WhatsApp Cloud API).
- Autenticar las solicitudes mediante JWT (`/auth/sign`, `/auth/verify`).
- Expón un webhook de verificación para Meta (`/whatsapp/ GET`).
- Enviar notificaciones con parámetros dinámicos (`/whatsapp/send POST`).

Se usa dentro del ecosistema **Blooz** para notificar a clientes finales (estado de pedido, reprogramación de entrega, cambio de dirección, etc.).

---

## 2. Entorno de ejecución

| Aspecto | Valor |
|---|---|
| Lenguaje | JavaScript (Node.js) |
| Runtime (producción AWS Lambda) | `nodejs16.x` |
| Framework web | Express |
| Despliegue | Serverless Framework → AWS Lambda + API Gateway |
| Región | `us-west-2` |
| Stage | `prod` |
| Memoria Lambda | 128 MB |
| Puerto local | `8080` (variable `PORT`) |
| Gestor de paquetes | `npm` |

### Scripts disponibles (`package.json`)

| Script | Comando | Descripción |
|---|---|---|
| `dev` | `nodemon app/app.js` | Ejecución local en modo desarrollo (recarga automática) |
| `start` | `node app/app.js` | Ejecución local en producción |
| `deploy` | `serverless deploy` | Despliegue a AWS Lambda |
| `lint` | `eslint .` | Análisis estático de código |
| `lint:fix` | `eslint --fix . && npm run format:write` | Autocorrección de lint + formateo |
| `format:check` | `npx prettier --check .` | Verifica formato Prettier |
| `format:write` | `npx prettier --write .` | Aplica formato Prettier |

### Variables de entorno (`.env`)

El servicio carga variables mediante `dotenv`. Se requieren:

- `PORT` — puerto del servidor local.
- `JWT_SECRET` — secreto para firmar/verificar tokens JWT.
- `WSP_BUSINESS_ID` — ID de negocio de WhatsApp.
- `WSP_PHONE_NUMBER_ID` — ID del número de teléfono de WhatsApp.
- `WSP_USER_ACCESS_TOKEN` — token de acceso de usuario de Meta.
- `WSP_WABA_ID` — ID de WhatsApp Business Account.
- `WSP_VERSION` — versión de la API de Graph de Meta (ej. `v14.0`).
- `WSP_RECIPIENT_PHONE_NUMBER` — número destinatario (comentado en config).
- `META_VERIFY_TOKEN` — token de verificación del webhook de Meta.

> **Nota de seguridad:** el archivo `.env` contiene tokens reales. No debe subirse a control de versiones (está en `.gitignore`) y los valores deben rotarse si se expusieron.

---

## 3. Estructura del proyecto

```
notifications/
├── .editorconfig              # Configuración de editor (indentación, charset, etc.)
├── .eslintrc.json             # Reglas ESLint (eslint:recommended + prettier)
├── .prettierrc.json           # Config Prettier (2 espacios, comillas simples, punto y coma)
├── .env                       # Variables de entorno (no versionar)
├── package.json               # Dependencias y scripts npm
├── serverless.yml             # Definición de despliegue Serverless (AWS Lambda)
├── app/
│   └── app.js                 # Entry point: exporta handler de serverless-http
├── src/
│   ├── index.js               # Entry point de Express: middlewares + controladores
│   ├── config/
│   │   ├── index.js           # Carga .env y expone configuración (jwt, wsp, meta)
│   │   └── api.js             # Instancia Axios hacia Graph API de Meta (WhatsApp)
│   ├── auth/
│   │   ├── auth.controller.js # Rutas /auth/sign y /auth/verify
│   │   └── auth.service.js    # Firma y verificación de JWT (jsonwebtoken)
│   ├── middlewares/
│   │   └── auth.js            # Middleware jwtMiddleware (protege rutas con Bearer token)
│   └── whatsapp/
│       ├── whatsapp.controller.js  # Rutas /whatsapp/ (GET webhook) y /whatsapp/send (POST)
│       └── whatsapp.service.js     # Lógica de negocio: verifyWebhook, sendNotifWithParams, endCustomerNotifications
├── .serverless/               # Artefactos de despliegue Serverless (state, CloudFormation, zip)
├── .gitignore
└── README.md
```

---

## 4. Arquitectura

### Patrón de capas (por módulo)

Cada dominio (`auth`, `whatsapp`) sigue una separación simple:

- **Controller** (`*.controller.js`): define las rutas de Express y delega al service.
- **Service** (`*.service.js`): contiene la lógica de negocio y llama a APIs externas.
- **Config** (`src/config/`): centraliza variables de entorno y clientes HTTP (Axios).

### Flujo de petición

```
Cliente
  │
  ▼
API Gateway (AWS) ───► serverless-http (app/app.js)
                              │
                              ▼
                          Express app (src/index.js)
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
    /auth/*              /whatsapp/ GET        /whatsapp/send POST
  (auth.controller)   (verifyWebhook)      (jwtMiddleware → sendNotifWithParams)
        │                     │                     │
        ▼                     ▼                     ▼
  auth.service (JWT)   meta.verifyToken   whatsapp.service → wspApi (Axios)
                              │                     │
                              ▼                     ▼
                        challenge             Graph API de Meta (WhatsApp Cloud API)
```

### Endpoints

| Método | Ruta | Descripción | Autenticación |
|---|---|---|---|
| `GET` | `/auth/sign` | Genera un JWT con payload fijo (`sub: 1`, `role: 'customer'`) | No |
| `POST` | `/auth/verify` | Verifica un token JWT enviado en header `Authorization` | No |
| `GET` | `/whatsapp/` | Verificación del webhook de Meta (`hub.verify_token`, `hub.mode`, `hub.challenge`) | No |
| `POST` | `/whatsapp/send` | Envía una notificación de plantilla de WhatsApp con parámetros | Sí (JWT Bearer) |

### Plantillas de WhatsApp soportadas (`endCustomerNotifications`)

- `end_customer_01`
- `end_customer_02`
- `end_customer_03`
- `delivery_rescheduling`
- `modified_address`

Cada una mapea parámetros del cuerpo de la petición a los componentes `body` de la plantilla de WhatsApp (idioma `es`).

### Middleware de autenticación

`jwtMiddleware` (`src/middlewares/auth.js`):
- Requiere header `Authorization: Bearer <token>`.
- Valida el esquema `Bearer` y verifica el JWT con `jwtSecret`.
- En caso de fallo, llama a `next(403)`.

### Despliegue Serverless

`serverless.yml` define una sola función Lambda `app` con handler `app/app.handler`, expuesta mediante API Gateway con:
- `ANY /`
- `ANY /{proxy+}`
- CORS habilitado.
- Runtime `nodejs16.x`, región `us-west-2`, stage `prod`.

Localmente, `serverless-http` adapta la app de Express al formato de handler de Lambda.

---

## 5. Dependencias principales

| Dependencia | Uso |
|---|---|
| `express` | Servidor web y enrutamiento |
| `cors` | Habilitar CORS |
| `jsonwebtoken` | Firma y verificación de JWT |
| `axios` | Cliente HTTP hacia Graph API de Meta |
| `dotenv` | Carga de variables de entorno |
| `serverless-http` | Adaptar Express a AWS Lambda |
| `eslint` / `prettier` | Lint y formateo de código |
| `nodemon` | Recarga automática en desarrollo |

---

## 6. Observaciones y recomendaciones

1. **Secretos expuestos:** el `.env` contiene valores reales de tokens de Meta. Rotar inmediatamente y asegurarse de que esté en `.gitignore`.
2. **Node.js 16.x** está fuera de soporte (EOL). Se recomienda migrar a `nodejs18.x` o `nodejs20.x`.
3. **Manejo de errores:** varios bloques `catch` solo hacen `console.log` y retornan el error; se sugiere estandarizar respuestas de error HTTP.
4. **Payload fijo en `/auth/sign`:** el JWT se genera con un payload hardcodeado (`sub: 1`, `role: 'customer'`), sin recibir datos del cliente.
5. **Middlewares no usados globalmente:** `jwtMiddleware` solo se aplica a `/whatsapp/send`; no hay protección global de rutas.
6. **Tests:** no se detectaron archivos de prueba ni scripts de test en `package.json`.

---

# Onboarding — @notifications (Servicio de WhatsApp)

Documento de integración para nuevos desarrolladores del microservicio de notificaciones por WhatsApp del ecosistema **Blooz**.

---

## 1. Qué es este proyecto

Microservicio en **Node.js + Express** que envía notificaciones por WhatsApp usando la **WhatsApp Cloud API (Meta)** y autentica peticiones mediante **JWT**.

Se despliega como **AWS Lambda** vía **Serverless Framework** (región `us-west-2`, stage `prod`, runtime `nodejs16.x`).

Responsabilidades:
- Firmar y verificar JWT (`/auth/*`).
- Webhook de verificación de Meta (`GET /whatsapp/`).
- Enviar plantillas de notificación a clientes (`POST /whatsapp/send`).

---

## 2. Primeros pasos (entorno local)

### Requisitos
- Node.js (se recomienda versión >= 18; el proyecto declara `nodejs16.x` en Lambda, que ya está en EOL).
- `npm`
- Cuenta de AWS con permisos para Serverless (solo para desplegar).

### Instalación
```bash
cd notifications
npm install
```

### Variables de entorno
Copiar `.env.example` (si existe) o solicitar el `.env` al equipo. **Nunca commitear el `.env`.**

```bash
cp .env.example .env   # si existe el ejemplo
# o crear .env con los valores proporcionados por el equipo
```

### Ejecutar en local
```bash
npm run dev    # nodemon, recarga automática (puerto 8080)
npm start      # node plano
```

La app se levanta en `http://localhost:8080`.

---

## 3. Estructura del código

```
notifications/
├── app/
│   └── app.js              # Entry point: adapta Express a serverless-http (handler de Lambda)
├── src/
│   ├── index.js            # Entry point de Express: middlewares + rutas
│   ├── config/
│   │   ├── index.js        # Carga .env y expone configuración (jwt, wsp, meta)
│   │   └── api.js          # Instancia Axios hacia Graph API de Meta (WhatsApp)
│   ├── auth/
│   │   ├── auth.controller.js  # Rutas /auth/sign y /auth/verify
│   │   └── auth.service.js     # Firma/verificación de JWT (jsonwebtoken)
│   ├── middlewares/
│   │   └── auth.js         # jwtMiddleware: protege rutas con Bearer token
│   └── whatsapp/
│       ├── whatsapp.controller.js  # Rutas /whatsapp/ (GET) y /whatsapp/send (POST)
│       └── whatsapp.service.js     # Lógica: verifyWebhook, sendNotifWithParams, endCustomerNotifications
├── serverless.yml          # Definición de despliegue AWS Lambda + API Gateway
├── .env                    # Variables de entorno (NO versionar)
├── .eslintrc.json          # Reglas ESLint
├── .prettierrc.json        # Formato Prettier
├── .editorconfig           # Configuración de editor
└── package.json            # Dependencias y scripts
```

### Convención de capas (por módulo)
Cada dominio sigue: **Controller** (rutas) → **Service** (lógica de negocio/API externa) → **Config** (variables/env + clientes HTTP).

---

## 4. Endpoints principales

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| `GET` | `/auth/sign` | Genera JWT con payload fijo (`sub: 1`, `role: 'customer'`) | No |
| `POST` | `/auth/verify` | Verifica JWT enviado en header `Authorization` | No |
| `GET` | `/whatsapp/` | Verificación de webhook de Meta (`hub.verify_token`, `hub.mode`, `hub.challenge`) | No |
| `POST` | `/whatsapp/send` | Envía plantilla de WhatsApp con parámetros dinámicos | Sí (JWT Bearer) |

Ejemplo de llamada a `/auth/sign` para obtener token:
```bash
curl http://localhost:8080/auth/sign
```

Ejemplo de envío (requiere token válido en header):
```bash
curl -X POST http://localhost:8080/whatsapp/send \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"template":"end_customer_01","phone_number":"51999999999", ...}'
```

Plantillas soportadas en `endCustomerNotifications`:
`end_customer_01`, `end_customer_02`, `end_customer_03`, `delivery_rescheduling`, `modified_address`.

---

## 5. Variables de entorno críticas

| Variable | Descripción |
|---|---|
| `PORT` | Puerto local (8080) |
| `JWT_SECRET` | Secreto para firmar/verificar JWT |
| `WSP_BUSINESS_ID` | ID de negocio de WhatsApp |
| `WSP_PHONE_NUMBER_ID` | ID del número de teléfono de WhatsApp |
| `WSP_USER_ACCESS_TOKEN` | Token de acceso de usuario de Meta |
| `WSP_WABA_ID` | ID de WhatsApp Business Account |
| `WSP_VERSION` | Versión de Graph API (ej. `v14.0`) |
| `META_VERIFY_TOKEN` | Token de verificación del webhook de Meta |

**Seguridad:** el `.env` contiene tokens reales de Meta. Nunca subirlo a git. Si se expuso, rotar los tokens inmediatamente.

---

## 6. Despliegue (Serverless Framework)

```bash
npm run deploy   # serverless deploy
```

Esto crea/actualiza la Lambda `wsp-notifications` en AWS y la expone vía API Gateway con CORS habilitado en rutas `ANY /` y `ANY /{proxy+}`.

Artefactos de despliegue viven en `.serverless/` (no tocar manualmente).

---

## 7. Convenciones y calidad de código

- **ESLint:** `npm run lint` | Autocorrección: `npm run lint:fix`
- **Prettier:** `npm run format:check` / `npm run format:write`
- **EditorConfig:** 2 espacios, charset UTF-8, comillas simples, punto y coma, final de línea.
- **Node target:** `ecmaVersion 2018` (ES2018), `sourceType: module`.

Antes de abrir un PR, correr `lint` y `format:write`.

---

## 8. Riesgos y limitaciones conocidas (importante)

1. **Node.js 16.x en EOL.** El `serverless.yml` declara `nodejs16.x`. Planear migración a `nodejs18.x` o `nodejs20.x`.
2. **Tokens en `.env`.** Valores reales de Meta commiteados accidentalmente en el pasado; rotar si es necesario.
3. **JWT hardcodeado.** `/auth/sign` genera token con payload fijo (`sub: 1`, `role: 'customer'`), sin recibir datos del cliente.
4. **Manejo de errores débil.** Varios bloques `catch` solo hacen `console.log(error)` y retornan el error; estandarizar respuestas HTTP de error.
5. **Sin tests.** No hay suite de pruebas ni script `test` en `package.json`. Probar endpoints manualmente o con Postman/Insomnia.
6. **Middleware no global.** `jwtMiddleware` solo protege `/whatsapp/send`; no hay protección global de rutas.

---

## 9. Flujo de trabajo sugerido

1. Crear rama desde `main` o `develop`: `git checkout -b feature/descripcion`.
2. Hacer cambios y correr `npm run lint` y `npm run format:write`.
3. Probar localmente con `npm run dev`.
4. Abrir Pull Request y solicitar review al equipo de Blooz.
5. Desplegar solo desde la rama principal tras aprobación.

---

## 10. Contactos y referencias

- Repositorio: `https://github.com/Blooz-Dev/notifications`
- Issues: `https://github.com/Blooz-Dev/notifications/issues`
- Equipo: consultar al líder de infra/backend de Blooz para acceso a AWS y valores del `.env`.

---

# Defensa técnica — Proyecto @notifications (Entrevista de trabajo)

Guía para presentar el microservicio de notificaciones por WhatsApp en una entrevista técnica. Enfocado en **qué es, qué hace, para qué sirve, decisiones de arquitectura, trade-offs y mejoras**.

---

## 1. Elevator pitch (30 segundos)

> "@notifications es un microservicio de notificaciones por WhatsApp desarrollado en Node.js y Express, desplegado como AWS Lambda mediante el Serverless Framework. Su función es centralizar el envío de plantillas de WhatsApp Cloud API (Meta) para notificar a clientes finales del ecosistema Blooz —estado de pedidos, reprogramación de entregas y cambios de dirección—, autenticando las peticiones mediante JWT y exponiendo el webhook de verificación requerido por Meta."

---

## 2. Problema de negocio que resuelve

Antes de este servicio, las notificaciones por WhatsApp probablemente estaban dispersas o acopladas en el monolito principal. Este microservicio:

- **Desacopla** el envío de notificaciones del core del negocio.
- **Estandariza** el uso de plantillas de WhatsApp Business (idioma `es`, componentes `body` con parámetros dinámicos).
- **Centraliza** la autenticación de terceros que consumen el canal de WhatsApp.
- **Reduce** el acoplamiento con la API de Graph de Meta mediante un cliente HTTP dedicado (`src/config/api.js`).

---

## 3. Stack tecnológico y por qué

| Capa | Tecnología | Justificación |
|---|---|---|
| Lenguaje / Runtime | Node.js 16.x (Lambda) | Ecosistema maduro, rápido para I/O-bound (HTTP a Meta) |
| Framework web | Express | Minimalista, fácil de adaptar a serverless-http |
| Serverless | Serverless Framework + AWS Lambda + API Gateway | Despliegue declarativo, escalado automático, bajo costo ocioso |
| Autenticación | JSON Web Token (jsonwebtoken) | Stateless, ideal para APIs entre servicios internos |
| Cliente HTTP | Axios | Promesas, interceptores, timeout y configuración de headers |
| Variables de entorno | dotenv | Separación de configuración y código |
| Calidad | ESLint + Prettier + EditorConfig | Estilo consistente en el equipo |

---

## 4. Arquitectura y flujo de datos

### Patrón por módulos
Cada dominio sigue una separación simple de responsabilidades:

- **Controller** (`*.controller.js`): define rutas y válida entrada.
- **Service** (`*.service.js`): lógica de negocio y llamada a APIs externas.
- **Config** (`src/config/`): variables de entorno e instancias de cliente HTTP.

### Flujo de una notificación

```
Cliente / Servicio interno
      │
      ▼
POST /whatsapp/send  ──► jwtMiddleware (valida Bearer JWT)
      │
      ▼
whatsapp.controller  ──► whatsapp.service.sendNotifWithParams()
      │                              │
      ▼                              ▼
endCustomerNotifications()      wspApi (Axios → Graph API Meta)
      │                              │
      ▼                              ▼
Payload template (es) ─────────────► WhatsApp Cloud API
      │
      ▼
Respuesta al cliente
```

Flujo del webhook de Meta:
```
Meta (WhatsApp)
      │ GET /whatsapp/?hub.verify_token=...
      ▼
whatsapp.service.verifyWebhook() valida token y modo 'subscribe'
      ▼
Devuelve hub.challenge para completar la suscripción
```

---

## 5. Endpoints y responsabilidades

| Método | Ruta | Responsabilidad | Auth |
|---|---|---|---|
| `GET` | `/auth/sign` | Emite JWT con payload fijo (`sub: 1`, `role: 'customer'`) | No |
| `POST` | `/auth/verify` | Valida un JWT enviado en header `Authorization` | No |
| `GET` | `/whatsapp/` | Webhook de verificación de Meta (`hub.verify_token`, `hub.challenge`) | No |
| `POST` | `/whatsapp/send` | Envía plantilla de WhatsApp con parámetros dinámicos | Sí (JWT Bearer) |

Plantillas soportadas en `endCustomerNotifications`:
`end_customer_01`, `end_customer_02`, `end_customer_03`, `delivery_rescheduling`, `modified_address`.

---

## 6. Decisiones de diseño y trade-offs

### ¿Por qué serverless-http?
La app de Express se encapsula con `serverless-http` para poder correr el mismo código tanto en local (`npm start`) como en AWS Lambda sin reescribir el servidor. Esto evita mantener dos codebases.

### ¿Por qué JWT stateless?
El servicio no persiste sesiones. Cada petición lleva su token, lo que permite escalar horizontalmente sin compartir estado entre instancias de Lambda.

### Separación de capas por dominio
No es una arquitectura hexagonal completa, pero sí una separación clara de responsabilidades que facilita mantenimiento y prueba unitaria de los services.

### Trade-off conocido: payload hardcodeado en `/auth/sign`
El JWT se genera con `sub: 1` y `role: 'customer'` sin recibir datos del cliente. Es un punto a mejorar si se necesita autenticación multi-usuario real.

---

## 7. Desafíos técnicos encontrados (y cómo se podrían resolver)

1. **Runtime Node.js 16.x en EOL.** El `serverless.yml` declara `nodejs16.x`, que ya no recibe soporte. Propuesta: migrar a `nodejs18.x` o `nodejs20.x` y probar compatibilidad.
2. **Manejo de errores débil.** Varios bloques `catch` solo hacen `console.log` y retornan el error crudo. Propuesta: estandarizar respuestas HTTP de error (códigos y cuerpos consistentes).
3. **Sin tests automatizados.** No hay suite de pruebas ni script `test`. Propuesta: agregar Jest/Supertest para endpoints críticos (`/auth/sign`, `/whatsapp/send`).
4. **Secretos en `.env`.** Tokens reales de Meta estuvieron expuestos. Propuesta: usar AWS Secrets Manager o Parameter Store en producción y nunca versionar `.env`.
5. **Middleware no global.** `jwtMiddleware` solo protege `/whatsapp/send`. Si el servicio crece, convendría aplicar auth a nivel de router o API Gateway.

---

## 8. Valor agregado para el negocio

- **Tiempo de mercado:** micorservicio ligero, desplegable independientemente del monolito.
- **Escalabilidad:** Lambda escala automáticamente según volumen de notificaciones.
- **Observabilidad centralizada:** todos los envíos de WhatsApp pasan por un solo punto, facilitando logs y monitoreo.
- **Reutilización:** cualquier equipo interno puede integrarse consumiendo `/whatsapp/send` con un JWT válido.

---

## 9. Roadmap de mejoras (si fuera a liderar el proyecto)

1. Migrar runtime a Node 18/20 y actualizar dependencias.
2. Migrar secretos a AWS Secrets Manager.
3. Implementar tests unitarios y de integración (Jest + Supertest).
4. Estandarizar middleware de errores y respuestas HTTP.
5. Agregar paginación/filtros si se consulta historial de envíos.
6. Documentar API con OpenAPI/Swagger.

---

## 10. Cierre para la entrevista

> "Es un servicio pequeño pero con responsabilidades claras: autenticación, webhook de Meta y envío de plantillas de WhatsApp. Está construido con decisiones pragmáticas —Express + serverless-http en Lambda— que permiten desplegar rápido y escalar sin gestionar servidores. Conozco sus limitaciones actuales (Node 16 EOL, falta de tests, manejo de errores) y tengo un plan concreto para madurarlo: migrar runtime, secretos en Secrets Manager, tests automatizados y estandarización de errores. Creo que es una base sólida sobre la cual se puede construir un canal de notificaciones confiable para el negocio."

---

*Documento listo para copiar y adaptar al estilo del entrevistador.*

---

# Defensa técnica — Proyecto @notifications (Decisiones técnicas y porqué)

Guía para hablar de este proyecto como **autor** en una entrevista de trabajo. Enfocado en decisiones técnicas, trade-offs y aprendizajes.

---

## 1. Contexto y problema que resolví

Necesitaba un canal centralizado para enviar notificaciones por WhatsApp dentro del ecosistema **Blooz**. Antes, la lógica de notificación probablemente estaba acoplada o dispersa. El problema era:

- Tener un único punto de envío de plantillas de WhatsApp Cloud API (Meta).
- Autenticar a los servicios internos que consumen este canal.
- Cumplir con el webhook de verificación que exige Meta para activar el canal.
- Desplegarlo de forma barata y escalable sin gestionar servidores.

---

## 2. Solución que construí

Un microservicio en **Node.js + Express** que:
- Expón `POST /whatsapp/send` para enviar plantillas con parámetros dinámicos.
- Expón `GET /whatsapp/` para el webhook de verificación de Meta.
- Expón `GET /auth/sign` y `POST /auth/verify` para autenticación JWT entre servicios.
- Se despliega como **AWS Lambda** vía **Serverless Framework**.

---

## 3. Decisiones técnicas y porqué las tomé

### A) Node.js + Express
**Decisión:** Usar JavaScript con Express en lugar de otro lenguaje o framework más pesado (NestJS, Spring, etc.).
**Porqué:**
- Rapidez de desarrollo para un microservicio de I/O-bound (varias llamadas HTTP a Meta).
- Express es minimalista y fácil de adaptar a distintos entornos (local y Lambda).
- El equipo ya conocía JavaScript, lo que redujo la curva de aprendizaje.

### B) Serverless Framework + AWS Lambda + API Gateway
**Decisión:** Desplegar como funciones Lambda en vez de un servidor tradicional (EC2, ECS, VM).
**Porqué:**
- Costo cero ocioso: solo pago cuando hay peticiones.
- Escalado automático: si llegan muchas notificaciones a la vez, AWS escala las instancias.
- Menor carga operativa: no parchear SO, no manejar servidores, no configurar balanceador manualmente.
- Serverless Framework permite definir infraestructura como código (`serverless.yml`) y desplegar con un comando.

### C) serverless-http para adaptar Express a Lambda
**Decisión:** No reescribir la app como handler puro de AWS Lambda, sino envolver la app de Express con `serverless-http`.
**Porqué:**
- Puedo correr el mismo código en local (`node app/app.js`) y en producción (Lambda) sin duplicar lógica.
- Mantengo las rutas, middlewares y controladores de Express intactos.
- Facilita pruebas locales y migración futura si decido salir de serverless.

### D) Separación por capas dentro de cada dominio (Controller → Service → Config)
**Decisión:** Organizar `src/auth/`, `src/whatsapp/` y `src/config/` siguiendo esta capa.
**Porqué:**
- **Controller:** solo define rutas y recibe/request. No sabe de lógica de negocio.
- **Service:** contiene la lógica de negocio y llama a APIs externas. Es testeable aislado.
- **Config:** centraliza variables de entorno y clientes HTTP (Axios). Un solo punto para cambiar URLs o tokens.
- Esto evita mezclar lógica de enrutamiento con lógica de negocio y facilita mantenimiento.

### E) Autenticación con JWT (jsonwebtoken), stateless
**Decisión:** Usar JSON Web Tokens firmados con un secreto (`JWT_SECRET`) en lugar de sesiones en servidor o API keys simples.
**Porqué:**
- Stateless: no necesito almacenar sesiones ni compartir estado entre instancias de Lambda.
- Ideal para comunicación entre servicios internos (servicio A llama a @notifications con su token).
- Fácil de revocar o rotar cambiando el `JWT_SECRET`.

### F) Axios con instancia centralizada (`src/config/api.js`)
**Decisión:** Crear una instancia de Axios con `baseURL`, `timeout` y headers de Authorization hardcodeados desde config.
**Porqué:**
- Toda llamada a la Graph API de Meta pasa por el mismo cliente con los mismos headers (`Bearer <token>`, `Content-Type`).
- `timeout: 1000` evita que una llamada cuelgue indefinidamente y afecte la Lambda.
- Centralizarlo evita duplicar headers y tokens en cada service.

### G) Variables de entorno con dotenv
**Decisión:** Cargar configuración mediante `.env` y `dotenv.config()` en `src/config/index.js`.
**Porqué:**
- Separa configuración de código. Puedo cambiar puerto, tokens o IDs sin tocar el código.
- Facilita diferentes entornos (local, staging, prod) sin recompilar.

---

## 4. Flujo técnico de una petición (endpoints)

```
Cliente interno
      │
      ▼
POST /whatsapp/send  ──► jwtMiddleware: valida header Authorization: Bearer <JWT>
      │
      ▼
whatsapp.controller  ──► whatsapp.service.sendNotifWithParams(body)
      │                              │
      ▼                              ▼
endCustomerNotifications(template)   wspApi.post('/', payload)
      │                              │
      └──────────────────────────────┴────► Graph API de Meta (WhatsApp Cloud API)
                                            (plantilla, idioma es, parámetros body)
```

Flujo del webhook de Meta:
```
Meta: GET /whatsapp/?hub.verify_token=...&hub.mode=subscribe&hub.challenge=...
      ▼
whatsapp.service.verifyWebhook(query) valida token y modo
      ▼
Responde con hub.challenge para completar la suscripción
```

Plantillas soportadas en `endCustomerNotifications`: `end_customer_01`, `end_customer_02`, `end_customer_03`, `delivery_rescheduling`, `modified_address`.

---

## 5. Desafíos encontrados y cómo los enfrenté

| Desafío | Qué hice / Qué haría |
|---|---|
| Conectar con la API de Meta sin que la Lambda se cuelgue | Configuré `timeout: 1000` en Axios y try/catch en `sendNotifWithParams`. |
| Autenticar servicios internos sin servidor de sesiones | Implementé JWT stateless con `signToken` y `verifyToken`. |
| Cumplir webhook de Meta | Creé endpoint `GET /whatsapp/` que valida `hub.verify_token` y devuelve `hub.challenge`. |
| Múltiples plantillas con distintos parámetros | Usé un `switch` en `endCustomerNotifications` que mapea cada template a su lista de parámetros `body`. |
| Ejecutar Express tanto en local como en Lambda | Envolví la app con `serverless-http` y exporté `module.exports.handler`. |

---

## 6. Trade-offs y limitaciones que reconozco (honestidad técnica)

1. **Node.js 16.x en EOL.** El `serverless.yml` declara `nodejs16.x`, que ya no recibe soporte. Si volviera a empezar, usaría `nodejs18.x` o `nodejs20.x`.
2. **JWT con payload hardcodeado.** En `/auth/sign` el token se genera con `sub: 1`, `role: 'customer'` sin recibir datos del cliente. Funciona para el caso actual, pero no escala para multi-usuario real.
3. **Manejo de errores débil.** Varios bloques `catch` solo hacen `console.log(error)` y retornan el error crudo. Me faltó estandarizar respuestas HTTP de error (códigos y cuerpos consistentes).
4. **Sin tests automatizados.** No hay suite de pruebas. Probarea endpoints manualmente; me faltó agregar Jest/Supertest.
5. **Secretos en `.env`.** Tokens reales de Meta estuvieron en el archivo `.env`. En producción los movería a AWS Secrets Manager o Parameter Store.

---

## 7. Qué haría diferente si volviera a construir el proyecto hoy

1. **Migrar runtime** a Node 18/20 y actualizar dependencias (`axios`, `jsonwebtoken`, etc.).
2. **Migrar secretos** a AWS Secrets Manager y eliminar `.env` del repositorio.
3. **Agregar tests** con Jest + Supertest para `/auth/sign`, `/auth/verify`, `/whatsapp/send` y el webhook.
4. **Estandarizar errores** con un middleware centralizado que devuelva `{ error, message, statusCode }`.
5. **Hacer el JWT dinámico**, recibiendo `sub` y `role` del cuerpo de la petición en `/auth/sign`.
6. **Documentar la API** con OpenAPI/Swagger para que otros equipos se integren más rápido.
7. **Agregar logs estructurados** (por ejemplo, con Pino) para facilitar depuración en CloudWatch.

---

## 8. Aprendizajes clave del proyecto

- **Serverless es excelente para eventos esporádicos** (envío de notificaciones), pero hay que cuidar el cold start y el timeout de Lambda.
- **Separar capas (Controller/Service/Config) desde el día uno** ahorra mucho refactor cuando el proyecto crece.
- **No versionar nunca archivos con secretos** (`.env` con tokens reales).
- **Un timeout en el cliente HTTP es obligatorio** cuando llamas a APIs externas desde serverless.
- **Es mejor ser honesto sobre las limitaciones** que presentar el proyecto como perfecto; eso demuestra madurez técnica.

---

## 9. Cierre para la entrevista (resumen de 1 minuto)

> "Construí @notifications, un microservicio de notificaciones por WhatsApp en Node.js y Express, desplegado como AWS Lambda con Serverless Framework. Tomé decisiones pragmáticas: Express adaptado con `serverless-http` para reusar código en local y Lambda, JWT stateless para autenticar servicios internos, separación por capas Controller/Service/Config para mantener el código ordenado, y Axios centralizado con timeout para llamar a la Graph API de Meta de forma segura. Sé que tiene áreas de mejora —migrar de Node 16, agregar tests, manejar errores estandarizados y mover secretos a Secrets Manager—, y tengo un plan claro para cada una. En general, es una base sólida, barata de operar y fácil de escalar para el canal de WhatsApp del negocio."

---

*Documento listo para copiar y adaptar a tu estilo personal.*

---

# Defensa técnica — Decisiones técnicas detalladas (por decisión)

Guía para defender cada decisión técnica del proyecto @notifications en una entrevista de trabajo. Cada decisión incluye qué se hizo, por qué, evidencia en el código, qué decir en la entrevista y un límite honesto.

---

## Decisión técnica: Adaptador serverless-http para correr Express sobre AWS Lambda

### Qué se hizo
En `app/app.js` se importa la aplicación de Express desde `src/index.js` y se exporta `module.exports.handler = serverless(app)`, usando el paquete `serverless-http`. Así el mismo código de Express funciona tanto en local (`node app/app.js`) como como handler de Lambda sin reescribir el servidor.

### Por qué
Evitar mantener dos codebases (uno para Express local y otro para AWS Lambda). Con este adaptador, el despliegue mediante Serverless Framework es directo y el desarrollo local es idéntico al entorno de producción.

### Evidencia en el código
- `app/app.js:1-11` importa `serverless`, la `app` de `../src` y exporta el handler.

### Qué decir en la entrevista
"Creé un adaptador con `serverless-http` para que la app de Express sea el handler de Lambda. Así no dupliqué lógica entre local y nube; el mismo servidor Express atiende peticiones en desarrollo y en AWS."

### Límite honesto (muestra madurez)
"Esta solución acopla la app a Express y al runtime de Node 16.x declarado en `serverless.yml`. Si el proyecto crece o necesita otro runtime, evaluaría migrar a un handler nativo de Lambda o a una arquitectura basada en contenedores."

---

## Decisión técnica: Autenticación stateless con JSON Web Token (JWT)

### Qué se hizo
Se creó `src/auth/auth.service.js` con `signToken` y `verifyToken` usando `jsonwebtoken`, y un middleware `jwtMiddleware` en `src/middlewares/auth.js` que valida el header `Authorization: Bearer <token>`. Se aplica solo a la ruta `POST /whatsapp/send`.

### Por qué
No queríamos manejar sesiones ni estado entre instancias de Lambda. Un JWT stateless permite que cualquier servicio interno autentique peticiones sin que el servidor tenga que guardar sesiones en memoria o base de datos.

### Evidencia en el código
- `src/auth/auth.controller.js:16-24` expone `/auth/sign` y `/auth/verify`.
- `src/middlewares/auth.js:3-22` implementa el middleware de verificación.

### Qué decir en la entrevista
"Implementé autenticación basada en JWT porque es stateless y encaja perfecto con AWS Lambda. El cliente obtiene un token en `/auth/sign` y lo envía en cada petición protegida; el servidor solo lo verifica sin mantener sesiones."

### Límite honesto (muestra madurez)
"Hoy el payload del token está hardcodeado (`sub: 1`, `role: 'customer'`), lo cual es un prototipo. En una versión real recibiría los datos del usuario y usaría claims reales, además de agregar expiración y rotación de claves."

---

## Decisión técnica: Separación en capas por dominio (Controller → Service → Config)

### Qué se hizo
Cada módulo (`auth`, `whatsapp`) tiene su propio controller (define rutas Express), su service (lógica de negocio y llamadas externas), y la configuración centralizada vive en `src/config/` (variables de entorno e instancia de Axios).

### Por qué
Separar responsabilidades hace que el código sea más fácil de leer, testear y mantener. Si cambia la API de Meta, solo toca `whatsapp.service.js` o `config/api.js`, sin tocar las rutas.

### Evidencia en el código
- `src/whatsapp/whatsapp.controller.js` define rutas.
- `src/whatsapp/whatsapp.service.js` tiene `sendNotifWithParams` y `endCustomerNotifications`.
- `src/config/index.js` y `src/config/api.js` centralizan `env` y el cliente HTTP.

### Qué decir en la entrevista
"Organicé el proyecto en capas por dominio: el controller solo maneja HTTP, el service tiene la lógica de negocio y el config aísla variables de entorno y clientes externos. Eso hace que los cambios sean localizados y no haya lógica de negocio pegada a las rutas."

### Límite honesto (muestra madurez)
"No es una arquitectura hexagonal completa ni hay inyección de dependencias formal. Si el proyecto crece, agregaría interfaces para los services y los separaría en paquetes independientes para poder testearlos sin montar Express."

---

## Decisión técnica: Instancia centralizada de Axios hacia la Graph API de Meta (WhatsApp Cloud API)

### Qué se hizo
En `src/config/api.js` se crea una instancia de Axios con `baseURL` apuntando a `graph.facebook.com`, `timeout` de 1000 ms y headers de `Content-Type` y `Authorization: Bearer` con el token de acceso de usuario.

### Por qué
Centralizar la configuración del cliente HTTP evita repetir headers, URLs y tokens en cada llamada. También facilita cambiar la versión de la API o el endpoint desde un solo lugar (`src/config/index.js`).

### Evidencia en el código
- `src/config/api.js:1-11` define la instancia Axios.
- `src/config/index.js:6-13` expone `wsp` con `version`, `phoneNumberId`, `userAccessToken`, etc.

### Qué decir en la entrevista
"Centralicé el cliente de WhatsApp en una instancia de Axios con los headers y la base URL preconfigurados. Así los servicios solo se preocupan por armar el payload y no por cómo autenticarse contra Meta."

### Límite honesto (muestra madurez)
"El timeout es fijo (1000 ms) y el token viene directamente de las variables de entorno. En producción movería el secreto a AWS Secrets Manager y haría el timeout configurable o con reintentos exponenciales ante fallos de red."

---

## Decisión técnica: Webhook de verificación de Meta para WhatsApp

### Qué se hizo
En `src/whatsapp/whatsapp.service.js` se implementó `verifyWebhook(query)`, que compara `hub.verify_token` con `META_VERIFY_TOKEN` y `hub.mode` con `'subscribe'`, devolviendo `hub.challenge` si coinciden.

### Por qué
Meta requiere este handshake para activar el webhook que notifica eventos de WhatsApp. Implementarlo correctamente es requisito obligatorio para integrar el canal.

### Evidencia en el código
- `src/whatsapp/whatsapp.controller.js:13-17` expone `GET /whatsapp/`.
- `src/whatsapp/whatsapp.service.js:8-18` implementa la lógica de verificación.

### Qué decir en la entrevista
"Implementé el endpoint de verificación de Meta porque es el primer paso para habilitar el webhook de WhatsApp. Sin este challenge-response, Meta no entrega los eventos al servidor."

### Límite honesto (muestra madurez)
"Actualmente solo responde al challenge y no procesa eventos entrantes de mensajes. Si el proyecto necesita recibir respuestas de los clientes, agregaría un controlador de webhook POST para manejar notificaciones de estado y mensajes entrantes."

---

## Decisión técnica: Plantillas de WhatsApp con switch y componentes body dinámicos

### Qué se hizo
En `src/whatsapp/whatsapp.service.js` la función `endCustomerNotifications(params)` usa un `switch` sobre `params.template` (`end_customer_01`, `end_customer_02`, `end_customer_03`, `delivery_rescheduling`, `modified_address`) para armar el array de parámetros de texto y devolver el payload final con `messaging_product: 'whatsapp'`, `to`, `type: 'template'` y el nombre de la plantilla en español.

### Por qué
Cada plantilla de Meta recibe un conjunto distinto de parámetros en orden específico. El switch mapea los campos del cuerpo de la petición a los componentes `body` que espera cada plantilla aprobada.

### Evidencia en el código
- `src/whatsapp/whatsapp.service.js:32-213` implementa `endCustomerNotifications` con los 5 casos de plantilla.

### Qué decir en la entrevista
"Creé un mapeador de plantillas que traduce los parámetros de entrada al formato que exige WhatsApp Cloud API. Así el frontend o el backend solo envían los datos y el servicio se encarga de armar el payload correcto para cada plantilla aprobada."

### Límite honesto (muestra madurez)
"El switch crece linealmente con cada plantilla nueva y está hardcodeado en el servicio. Si se suman muchas plantillas, lo cambiaría por un archivo de configuración JSON o una estrategia de polimorfismo donde cada plantilla tenga su propio mapeador, evitando tocar el mismo archivo cada vez."

---

# Defensa técnica — Preguntas y respuestas frecuentes (Q&A)

Guía para responder preguntas típicas de una entrevista técnica sobre el proyecto @notifications. Cada pregunta incluye respuesta recomendada, evidencia en el código y un límite honesto.

---

## 1. ¿Cómo se autentican las peticiones al servicio de notificaciones?

**Respuesta recomendada:**
Se usa autenticación stateless con JSON Web Token (JWT). El cliente obtiene un token llamando a `GET /auth/sign` y debe enviarlo en el header `Authorization: Bearer <token>` en las rutas protegidas, como `POST /whatsapp/send`. El middleware `jwtMiddleware` valida que exista el header, que el esquema sea Bearer y que el token sea válido con `jwt.verify` usando `JWT_SECRET`.

**Evidencia:**
- `src/middlewares/auth.js:3-22` — middleware `jwtMiddleware` que revisa `req.headers.authorization` y llama a `verifyToken`.
- `src/auth/auth.controller.js:16-24` — rutas `/auth/sign` y `/auth/verify`.
- `src/auth/auth.service.js:4-10` — `signToken` y `verifyToken` con `jsonwebtoken`.

**Límite honesto:**
"Hoy el payload del token está hardcodeado (`{ sub: 1, role: 'customer' }`) sin recibir datos del cliente, y no hay expiración ni rotación de claves. En producción cambiaría eso para usar claims reales y `JWT_SECRET` gestionado por AWS Secrets Manager."

---

## 2. ¿Cómo se envía una notificación de WhatsApp desde este servicio?

**Respuesta recomendada:**
El cliente llama a `POST /whatsapp/send` con un body que incluye `phone_number`, `template` y los parámetros de texto (`client_final`, `group_sass`, etc.). La ruta está protegida por `jwtMiddleware`. Luego `whatsapp.service.sendNotifWithParams` arma el payload con `endCustomerNotifications` según el tipo de plantilla y lo envía vía Axios a la Graph API de Meta (`https://graph.facebook.com/{version}/{phoneNumberId}/messages`).

**Evidencia:**
- `src/whatsapp/whatsapp.controller.js:19-22` — ruta `POST /send` con `jwtMiddleware` y `sendNotifWithParams`.
- `src/whatsapp/whatsapp.service.js:20-30` — `sendNotifWithParams` que llama a `wspApi.post`.
- `src/whatsapp/whatsapp.service.js:32-213` — `endCustomerNotifications` con el switch de plantillas.
- `src/config/api.js:1-11` — instancia Axios con `baseURL` y headers de autorización de Meta.

**Límite honesto:**
"El switch de plantillas está hardcodeado y crece con cada template nueva. Además, los errores de la API de Meta solo se hacen `console.log` y se retorna el error sin estandarizar la respuesta HTTP al cliente."

---

## 3. ¿Cómo se desplegó este proyecto en AWS?

**Respuesta recomendada:**
Con Serverless Framework. `serverless.yml` define una sola función Lambda llamada `app` con handler `app/app.handler`, runtime `nodejs16.x`, región `us-west-2`, stage `prod` y memoria 128 MB. La función se expone mediante API Gateway con dos rutas `ANY /` y `ANY /{proxy+}` y CORS habilitado. Localmente se usa `serverless-http` para que la misma app de Express funcione como handler de Lambda.

**Evidencia:**
- `serverless.yml:1-19` — definición del servicio, proveedor, función y eventos HTTP.
- `app/app.js:1-11` — `module.exports.handler = serverless(app)`.
- `package.json:9` — script `deploy: serverless deploy`.

**Límite honesto:**
"El runtime es Node.js 16.x, que ya está fuera de soporte (EOL). Migraría a `nodejs18.x` o `nodejs20.x` y probaría compatibilidad antes de redeployear."

---

## 4. ¿Cómo está organizado el código internamente?

**Respuesta recomendada:**
Sigue una separación por capas dentro de cada dominio. `src/index.js` es el entry point de Express que registra los controladores. Cada módulo (`auth`, `whatsapp`) tiene su controller (define rutas Express), su service (lógica de negocio y llamadas externas), y la configuración centralizada vive en `src/config/` (variables de entorno vía dotenv e instancia de Axios hacia Meta).

**Evidencia:**
- `src/index.js:9-15` — `app.use(express.json())`, `cors`, y registro de `authController` y `whatsappController`.
- `src/whatsapp/whatsapp.controller.js` — rutas de WhatsApp.
- `src/whatsapp/whatsapp.service.js` — lógica de negocio.
- `src/config/index.js` — carga de `.env` y configuración de `wsp` y `meta`.
- `src/config/api.js` — cliente Axios centralizado.

**Límite honesto:**
"No es una arquitectura hexagonal completa ni hay inyección de dependencias formal. Los servicios importan directamente el config. Si crece, separaría los services en paquetes independientes para poder testearlos sin montar Express."

---

## 5. ¿Cómo funciona el webhook de verificación de Meta?

**Respuesta recomendada:**
Meta requiere un handshake para activar el webhook. El endpoint `GET /whatsapp/` recibe los query params `hub.verify_token`, `hub.mode` y `hub.challenge`. La función `verifyWebhook` compara `hub.verify_token` con `META_VERIFY_TOKEN` y `hub.mode` con `'subscribe'`; si coinciden, devuelve `hub.challenge` para completar la suscripción.

**Evidencia:**
- `src/whatsapp/whatsapp.controller.js:13-17` — ruta `GET /` que llama a `verifyWebhook(query)`.
- `src/whatsapp/whatsapp.service.js:8-18` — implementación de `verifyWebhook`.
- `src/config/index.js:14-16` — `meta.verifyToken` desde `META_VERIFY_TOKEN`.

**Límite honesto:**
"Este endpoint solo maneja el challenge de verificación. No procesa eventos entrantes de mensajes ni notificaciones de estado de entrega; para eso haría falta un controlador POST adicional."

---

## 6. ¿Cómo se manejan las variables de entorno y qué contienen?

**Respuesta recomendada:**
Se cargan con `dotenv` en `src/config/index.js` y se exportan como un objeto configurado. Contienen `PORT`, `JWT_SECRET` y todas las credenciales de WhatsApp Meta: `WSP_BUSINESS_ID`, `WSP_PHONE_NUMBER_ID`, `WSP_USER_ACCESS_TOKEN`, `WSP_WABA_ID`, `WSP_VERSION` y `META_VERIFY_TOKEN`.

**Evidencia:**
- `src/config/index.js:1-17` — `require('dotenv').config()` y export del objeto de configuración.
- `.env` — valores reales de puerto, JWT y tokens de Meta.

**Límite honesto:**
"El `.env` contiene tokens reales de Meta y no debe versionarse; además, en producción movería esos secretos a AWS Secrets Manager o Parameter Store en lugar de dejarlos en variables de entorno del servidor."

---

## 7. ¿Qué pasa si ocurre un error al enviar la notificación a WhatsApp?

**Respuesta recomendada:**
`sendNotifWithParams` envuelve la llamada a `wspApi.post` en un `try/catch`. Si falla, hace `console.log(error.message)` y retorna el error al controlador, que lo envía tal cual al cliente con `res.send(response)`. No hay estandarización de códigos HTTP ni cuerpos de error consistentes.

**Evidencia:**
- `src/whatsapp/whatsapp.service.js:20-30` — bloque `try/catch` de la petición a Meta.
- `src/whatsapp/whatsapp.controller.js:19-22` — `res.send(response)` sin validar si `response` es un error.

**Límite honesto:**
"El manejo de errores es débil: solo se hace `console.log` y se retorna el error crudo. Implementaría un middleware global de errores y respuestas HTTP estandarizadas (código 400/500 con mensaje amigable)."

---

## 8. ¿Cómo correrías el proyecto en local y cuáles son los scripts disponibles?

**Respuesta recomendada:**
Con `npm install` para instalar dependencias, crear un `.env` con las variables requeridas y ejecutar `npm run dev` (nodemon sobre `app/app.js` en puerto 8080) o `npm start` para modo producción. También hay scripts de lint (eslint), format (prettier) y deploy (serverless deploy).

**Evidencia:**
- `package.json:7-9` — scripts `dev`, `start` y `deploy`.
- `package.json:26-31` — `devDependencies` de eslint, prettier y eslint-plugin-prettier.

**Límite honesto:**
"No hay script de test ni suite de pruebas automatizadas. Todo se valida manualmente con curl o Postman, lo cual es un riesgo si el proyecto crece."

---

## 9. ¿Por qué usaron serverless-http en lugar de un handler nativo de Lambda?

**Respuesta recomendada:**
Para reutilizar la misma aplicación de Express tanto en local como en AWS Lambda. `serverless-http` adapta la app de Express al formato de handler que espera AWS Lambda, evitando mantener dos codebases separados y permitiendo desarrollar y probar localmente de forma idéntica a producción.

**Evidencia:**
- `app/app.js:1-11` — import de `serverless` y export del handler.
- `serverless.yml:9-10` — `handler: app/app.handler`.

**Límite honesto:**
"Esto acopla el proyecto a Express y al runtime de Node. Si en el futuro necesitan otro framework o runtime, tendrían que reescribir el entry point o migrar a contenedores."

---

## 10. ¿Qué plantillas de WhatsApp soporta el servicio y cómo se definen?

**Respuesta recomendada:**
Soporta cinco plantillas: `end_customer_01`, `end_customer_02`, `end_customer_03`, `delivery_rescheduling` y `modified_address`. La función `endCustomerNotifications` usa un `switch` sobre `params.template` para armar el array de parámetros de tipo texto y devuelve el payload final con `messaging_product: 'whatsapp'`, `to`, `type: 'template'` y lenguaje `es`.

**Evidencia:**
- `src/whatsapp/whatsapp.service.js:35-193` — bloques `case` de cada plantilla con sus parámetros.
- `src/whatsapp/whatsapp.service.js:196-213` — estructura final del payload de WhatsApp.

**Límite honesto:**
"Cada plantilla nueva requiere editar este mismo archivo y agregar un `case`. Para escalar, movería el mapeo a un archivo de configuración JSON o usaría una estrategia de polimorfismo con un mapeador por plantilla."

---

# PLUS. MI ROL EN EL PROYECTO Y APRENDIZAJES

## Mi rol

En el proyecto Blooz notifications fungí como Desarrollador Backend, responsable de la creación y mantenimiento del servicio de notificaciones vía WhatsApp para la plataforma de entrega.

Entre mis responsabilidades destacan:

- Desarrollo de API serverless con Node.js 16.x, Express y Serverless Framework desplegada en AWS Lambda (región us-west-2).
- Integración con la WhatsApp Business API (Meta Graph API) para el envío de notificaciones template a clientes finales.
- Implementación de webhooks de verificación de WhatsApp (challenge token de Meta).
- Construcción de plantillas de notificación dinámicas para diferentes flujos: entrega, reagendamiento, modificación de dirección y onboarding de clientes.
- Autenticación y autorización de rutas con JWT (jsonwebtoken) y middleware de protección de endpoints.
- Consumo de APIs externas mediante Axios con manejo de errores y timeouts.
- Gestión de variables de entorno con dotenv y configuración por etapa (serverless.yml).
- Habilitación de CORS para integración con el frontend y otros servicios internos.

## Aprendizajes

Durante este proyecto consolidé y adquirí los siguientes conocimientos:

- Arquitectura serverless: despliegue de funciones en AWS Lambda mediante Serverless Framework, manejo de eventos HTTP (proxy) y configuración de runtime Node.js 16.x.
- WhatsApp Business API: envío de mensajes template con parámetros dinámicos, verificación de webhooks y estructura de payloads de Meta.
- Autenticación JWT: firma y verificación de tokens, protección de rutas mediante middleware Bearer Token.
- Diseño de APIs RESTful: organización de controladores y servicios separados, rutas con Express y manejo de respuestas estandarizadas.
- Variables de entorno y configuración segura: uso de dotenv y serverless.yml para manejo de secrets y tokens de acceso sin exponer credenciales en el código.
- Manejo de errores en servicios externos: try/catch en llamadas a APIs de terceros y retorno controlado de fallos.
- Calidad de código: uso de ESLint y Prettier para mantener consistencia y estilo en el código backend.

---

# rol seccion complementaria

## Mi rol

Fui el desarrollador responsable del microservicio @notifications dentro del ecosistema Blooz. Diseñé, implementé y despliegué el servicio de notificaciones por WhatsApp desde cero, cubriendo backend, integración con APIs externas, autenticación y despliegue en la nube.

Lo que hice en el proyecto

- Arquitectura del servicio: Definí la estructura en capas por dominio (Controller → Service → Config) para separar rutas de Express, lógica de negocio y configuración de variables de entorno.
- Endpoints: Implementé GET /auth/sign, POST /auth/verify, GET /whatsapp/ (webhook de Meta) y POST /whatsapp/send protegido con JWT.
- Autenticación: Creé el servicio de JWT (signToken, verifyToken) y el middleware jwtMiddleware para proteger rutas sensibles sin manejar sesiones en servidor.
- Integración con WhatsApp Cloud API: Construí la instancia de Axios centralizada (src/config/api.js) y el mapeador de plantillas (endCustomerNotifications) para enviar notificaciones con parámetros dinámicos en español.
- Despliegue serverless: Configuré serverless.yml para desplegar la app como AWS Lambda (Node.js 16.x, región us-west-2, stage prod) mediante API Gateway con CORS, usando serverless-http para reutilizar el mismo código de Express en local y en nube.
- Configuración y seguridad: Manejo de variables de entorno con dotenv y configuración de ESLint, Prettier y EditorConfig para mantener estándares de código.

Aprendizajes clave

- Serverless y AWS Lambda: Aprendí a empaquetar una app de Express como función Lambda con serverless-http, entender los límites de cold start, memoria (128 MB) y cómo expón endpoints vía API Gateway.
- Autenticación stateless: Entendí por qué JWT es adecuado para arquitecturas serverless (no hay sesiones en memoria, cada petición es independiente) y sus límites cuando el payload está hardcodeado.
- Integración con APIs de terceros: Trabajé con la WhatsApp Cloud API de Meta, incluyendo el webhook de verificación (hub.verify_token, hub.challenge) y el envío de plantillas preaprobadas con componentes de texto.
- Manejo de secretos y entorno: Comprendí la importancia de no versionar .env, los riesgos de tener tokens reales expuestos y la necesidad de migrar secretos a AWS Secrets Manager en producción.
- Calidad de código: Apliqué ESLint, Prettier y EditorConfig para mantener consistencia en un proyecto pequeño, y aprendí que sin pruebas automatizadas el mantenimiento se vuelve riesgoso a medida que crece.

Qué haría diferente hoy (madurez técnica)

- Migrar el runtime de Node.js 16.x (EOL) a Node 18 o 20.
- Sustituir el .env por AWS Secrets Manager o Parameter Store para los tokens de Meta.
- Agregar un suite de pruebas con Jest y Supertest para los endpoints críticos.
- Estandarizar el manejo de errores con respuestas HTTP consistentes (códigos 400/500 y cuerpo uniforme).
- Reemplazar el switch hardcodeado de plantillas por un archivo de configuración o estrategia de polimorfismo para escalar sin tocar el servicio cada vez que se suma una plantilla nueva.

