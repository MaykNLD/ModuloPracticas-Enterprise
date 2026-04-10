# ModuloPracticas-Enterprise

![Estado](https://img.shields.io/badge/estado-activo-brightgreen)
![Stack](https://img.shields.io/badge/stack-Node.js%20%7C%20Express%20%7C%20MongoDB-blue)
![Versión](https://img.shields.io/badge/versión-2.0.0-informational)
![Arquitectura](https://img.shields.io/badge/patrón-Repository%20Pattern-orange)
![Offline](https://img.shields.io/badge/offline--ready-✓-success)

## ¿Qué hace este proyecto?

API Gateway de tipo enterprise que conecta la plataforma de e-commerce **VTEX** con **MongoDB**, exponiendo un CRUD RESTful completo. Diseñado para ejecutarse en cualquier entorno, con o sin base de datos activa, gracias a su arquitectura de degradación elegante (Graceful Degradation).

---

## Para el reclutador técnico

> Este proyecto demuestra:
> - **Repository Pattern**: separación total entre lógica de negocio y acceso a datos, con repositorios intercambiables en tiempo de arranque
> - **Graceful Degradation / Offline-First**: la API arranca y responde en cualquier PC sin MongoDB ni credenciales VTEX, usando repositorios en memoria con la misma interfaz
> - **Dependency Injection**: los servicios no instancian sus dependencias, las reciben desde el punto de arranque (`server.js`), lo que facilita el testing y el desacoplamiento
> - **API Gateway Pattern**: actúa de intermediario entre el cliente HTTP y la plataforma VTEX, protegiendo credenciales y normalizando respuestas
> - Arquitectura en capas estricta: `Controller → Service → Repository → DataSource`

---

## Diseño Enterprise: Repository Pattern + Graceful Degradation

El núcleo técnico de este proyecto es que **el servidor nunca puede crashear por falta de infraestructura**.

Al arrancar, `server.js` intenta conectar con MongoDB. Según el resultado:

```
connectDB() → true  →  inyecta MongoRepository   → datos reales
connectDB() → false →  inyecta MockRepository    → datos en memoria
```

Los controladores y servicios son completamente agnósticos al origen de los datos. Esto garantiza:
- Cero `process.exit()` por fallos de red o DB
- Cero exposición de credenciales privadas (VTEX, MongoDB)
- El reclutador puede probar todos los endpoints sin configurar nada

---

## Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Runtime | Node.js | 18.x |
| Framework HTTP | Express.js | 4.18.x |
| ODM / Base de datos | Mongoose + MongoDB | 8.x |
| HTTP Client (VTEX) | Axios | 1.6.x |
| Variables de entorno | dotenv | 16.x |
| Contenedorización | Docker + Docker Compose | — |

---

## Arquitectura del Proyecto

```
src/
├── config/
│   └── db.js                        # Conexión Mongoose — retorna booleano (no crashea)
├── controllers/
│   ├── workoutController.js          # CRUD Workouts — solo Request/Response
│   ├── userController.js             # CRUD Users — solo Request/Response
│   └── vtexController.js             # Gateway VTEX — con fallback automático
├── models/
│   ├── Workout.js                    # Schema Mongoose
│   └── User.js                       # Schema Mongoose
├── repositories/
│   ├── workoutRepository.mongo.js    # Implementación real (Mongoose)
│   ├── workoutRepository.mock.js     # Implementación en memoria
│   ├── userRepository.mongo.js       # Implementación real (Mongoose)
│   └── userRepository.mock.js        # Implementación en memoria
├── routes/
│   └── api.js                        # Router versionado /api/v1
├── services/
│   ├── workoutService.js             # Lógica de negocio — recibe repositorio por inyección
│   └── userService.js                # Lógica de negocio — recibe repositorio por inyección
└── server.js                         # Bootstrap: conecta DB → inyecta repos → arranca servidor
```

---

## Ejecución Rápida — Sin Docker (Offline Demo)

No necesitas MongoDB, Docker ni credenciales de VTEX. La API usa datos en memoria automáticamente.

> **⚠️ Atención usuarios de Windows (PowerShell):** Si descargas este proyecto en una carpeta que contiene corchetes en su nombre (ej: `[Proyectos]`), PowerShell fallará al ejecutar `npm install`. Para evitarlo, usa la terminal **Símbolo del sistema (CMD)** o renombra la carpeta sin usar corchetes.

```cmd
git clone https://github.com/MaykNLD/ModuloPracticas-Enterprise.git
cd ModuloPracticas-Enterprise
npm install
npm start
```

Verás en consola:
```
[Mode] ⚡ Modo Offline Activado — Usando repositorios en memoria (sin MongoDB ni VTEX reales)
[Server] Corriendo en http://localhost:3000
```

---

## Ejecución con Docker (Opción Enterprise)

Para probar con MongoDB real:

```bash
cp .env.example .env
docker-compose up --build
```

Verás en consola:
```
[DB] MongoDB conectado: mongo
[Mode] Modo Producción — MongoDB activo
[Server] Corriendo en http://localhost:3000
```

---

## Endpoints

### Workouts (CRUD Completo)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/workouts` | Listar todos |
| GET | `/api/v1/workouts/:id` | Obtener uno por ID |
| POST | `/api/v1/workouts` | Crear nuevo |
| PUT | `/api/v1/workouts/:id` | Actualizar |
| DELETE | `/api/v1/workouts/:id` | Eliminar |

### Users
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/users` | Crear usuario(s) |
| PUT | `/api/v1/users/:id` | Actualizar usuario |

### VTEX Connector
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/pedido/:id` | Pedido real o payload simulado según entorno |

### Health Check
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Estado del servidor + modo activo |

---

## Variables de Entorno

```env
PORT=3000
MONGO_URI=mongodb://mongo:27017/modulopracticas

# Credenciales VTEX (opcionales — sin ellas se activa el modo demo)
VTEX_APP_KEY=tu_vtex_app_key
VTEX_APP_TOKEN=tu_vtex_app_token
VTEX_ACCOUNT_NAME=tu_account_vtex
```

> ⚠️ Nunca subas `.env` con credenciales reales. El proyecto incluye `.env.example` como template seguro.

---

## Autor

**Michael Lascano** — [GitHub](https://github.com/MaykNLD)
