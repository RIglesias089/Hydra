import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// Prueba directa de conexión a Neon (ideal para verificar antes de operar CRUD)
router.get('/test-db', async (req, res, next) => {
    try {
        const result = await pool.query(
            'SELECT current_database() AS db, NOW() AS servidor_hora'
        );

        res.status(200).json({
            ok: true,
            mensaje: 'Conexión a Neon correcta',
            ...result.rows[0],
        });
    } catch (err) {
        next(err);
    }
});

// Listar productos activos desde Neon
router.get('/', async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT id, nombre, descripcion, precio, stock, imagen_url, activo, created_at
       FROM productos
       WHERE activo = TRUE
       ORDER BY id DESC`
        );

        res.status(200).json({
            ok: true,
            total: result.rowCount,
            data: result.rows,
        });
    } catch (err) {
        next(err);
    }
});

export default router;