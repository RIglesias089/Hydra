import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import express from 'express';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { default: routes } = await import('./routes/index.js');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

const allowedOrigins = (
    process.env.FRONTEND_URL || 'http://localhost:5173'
)
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error('Origen no permitido por CORS'));
        },
    })
);

app.use(express.json());
app.use('/api', routes);

app.use((req, res) => {
    res.status(404).json({ ok: false, error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
    console.error(err);
    const status = err.message === 'Origen no permitido por CORS'
        ? 403
        : (Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 500
            ? err.statusCode
            : 500);
    res.status(status).json({
        ok: false,
        error: status < 500 ? err.message : 'Error interno del servidor',
    });
});

const server = app.listen(PORT, () => {
    console.log(`Hydra API escuchando en http://localhost:${PORT}`);
});

server.on('error', (err) => {
    console.error('Error al iniciar el servidor HTTP:', err);
});