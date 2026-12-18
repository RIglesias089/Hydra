import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

//Hacemos un apartado para las tablas de cada tipo
const TABLAS_POR_TIPO = {
    termo: 'producto_termo',
    camisas_figs: 'producto_camisasfigs',
    pantalones_figs: 'producto_pantalonesfigs',
    estetoscopios: 'producto_estetoscopios',
};

//orden permitido
const ORDENES_PERMITIDOS = {
    recientes: 'fecha_creacion DESC',
    precio_asc: 'precio ASC',
    precio_desc: 'precio DESC',
    nombre: 'nombre ASC',
};

function resolverTabla(tipo) {
    return TABLAS_POR_TIPO[tipo] ?? null;
}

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

//endpoints para la base de datos bajo la tabla productos
router.get('/', async (req, res, next) => {
    try {
        const { tipo, edicion_limitada, en_existencia, orden } = req.query;
        const condiciones = [];
        const valores = [];

        let tablaOrigen = 'productos';
        if (tipo) {
            const tabla = resolverTabla(tipo);
            if (!tabla) {
                return res.status(400).json({ error: 'Tipo de producto no válido' });
            }
            tablaOrigen = tabla;
        }

        if (edicion_limitada !== undefined) {
            valores.push(edicion_limitada === 'true');
            condiciones.push(`edicion_limitada = $${valores.length}`);
        }

        if (en_existencia !== undefined) {
            valores.push(en_existencia === 'true');
            condiciones.push(`en_existencia = $${valores.length}`);
        }

        const whereClause = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
        const orderBy = ORDENES_PERMITIDOS[orden] ?? 'fecha_creacion DESC';

        const { rows } = await pool.query(
            `SELECT tableoid::regclass AS origen_tabla, *
       FROM ${tablaOrigen}
       ${whereClause}
       ORDER BY ${orderBy}`,
            valores
        );

        res.json({ total: rows.length, data: rows });
    } catch (err) {
        next(err);
    }
});

export default router;