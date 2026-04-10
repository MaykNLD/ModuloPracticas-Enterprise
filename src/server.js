require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');
const workoutService = require('./services/workoutService');
const userService = require('./services/userService');

const app = express();
const PORT = process.env.PORT || 3000;

/**
 * Archivo Bootstrap central (Punto de entrada).
 * 
 * Este archivo implementa un patrón "Factory" rudimentario para decidir qué
 * repositorios inyectar en tiempo de ejecución basado en la disponibilidad
 * de la base de datos, logrando Graceful Degradation (Offline-First).
 */
const bootstrap = async () => {
    // Intentar conectar a la base de datos primero
    const isConnected = await connectDB();

    if (isConnected) {
        // Modo Producción: Base de datos disponible. Inyectamos repositorios reales (Mongoose)
        console.log('[Mode] Modo Producción — MongoDB activo');
        workoutService.init(require('./repositories/workoutRepository.mongo'));
        userService.init(require('./repositories/userRepository.mongo'));
        await workoutService.seedWorkouts();
    } else {
        // Fallback / Modo Offline: Si la DB falla (eg. reclutador sin Docker),  
        // inyectamos repositorios en memoria (Mock). El servidor NO muere.
        console.log('[Mode] ⚡ Modo Offline Activado — Usando repositorios en memoria (sin MongoDB ni VTEX reales)');
        workoutService.init(require('./repositories/workoutRepository.mock'));
        userService.init(require('./repositories/userRepository.mock'));
    }

    app.use(express.json());

    app.get('/health', (req, res) => {
        res.json({
            status: 'UP',
            mode: isConnected ? 'production' : 'offline-demo',
            timestamp: new Date().toISOString()
        });
    });

    app.use('/api/v1', apiRoutes);

    app.use((req, res) => {
        res.status(404).json({ status: 'ERROR', message: `Ruta ${req.originalUrl} no encontrada` });
    });

    app.listen(PORT, () => {
        console.log(`[Server] Corriendo en http://localhost:${PORT}`);
        console.log(`[Routes] GET    /api/v1/workouts`);
        console.log(`[Routes] POST   /api/v1/workouts`);
        console.log(`[Routes] PUT    /api/v1/workouts/:id`);
        console.log(`[Routes] DELETE /api/v1/workouts/:id`);
        console.log(`[Routes] GET    /api/v1/pedido/:id   (VTEX connector)`);
        console.log(`[Routes] POST   /api/v1/users`);
        console.log(`[Routes] PUT    /api/v1/users/:id`);
        console.log(`[Health] GET    /health`);
    });
};

bootstrap();
