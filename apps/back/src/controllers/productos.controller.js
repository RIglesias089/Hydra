import pool from '../config/db.js';

const TABLAS_POR_TIPO = {
    termo: 'producto_termo',
    camisas_figs: 'producto_camisasfigs',
    pantalones_figs: 'producto_pantalonesfigs',
    estetoscopios: 'producto_estetoscopios',
};

const ORDENES_PERMITIDOS = {
    recientes: 'fecha_creacion DESC',
    precio_asc: 'precio ASC',
    precio_desc: 'precio DESC',
    nombre: 'nombre ASC',
};

function resolverTabla(tipo) {
    return TABLAS_POR_TIPO[tipo] ?? null;
}

export async function probarConexionDb(req, res, next) {
    try {
        const { rows } = await pool.query(
            `SELECT
         current_database() AS db,
         current_schema() AS schema,
         NOW() AS servidor_hora`
        );

        return res.status(200).json({
            ok: true,
            mensaje: 'Conexión a Neon correcta',
            ...rows[0],
        });
    } catch (err) {
        return next(err);
    }
}

export async function listarProductos(req, res, next) {
    try {
        const { tipo, edicion_limitada, en_existencia, orden } = req.query;
        const condiciones = [];
        const valores = [];

        let tablaOrigen = 'productos';
        if (tipo !== undefined) {
            const tabla = resolverTabla(tipo);
            if (!tabla) {
                return res.status(400).json({ ok: false, error: 'Tipo de producto inválido' });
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
            `SELECT tableoid::regclass::text AS origen_tabla, *
             FROM ${tablaOrigen}
                      ${whereClause}
             ORDER BY ${orderBy}`,
            valores
        );

        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}

export async function obtenerProductoPorId(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ ok: false, error: 'ID inválido' });
        }

        const { rows } = await pool.query(
            `SELECT tableoid::regclass::text AS origen_tabla, *
             FROM productos
             WHERE id = $1`,
            [id]
        );

        if (!rows.length) {
            return res.status(404).json({ ok: false, error: 'Producto no encontrado' });
        }

        return res.status(200).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}

export async function crearProducto(req, res, next) {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ ok: false, error: 'El cuerpo JSON es obligatorio' });
        }

        const {
            tipo,
            nombre,
            descripcion,
            stock,
            imagen_url,
            edicion_limitada,
            precio,
            en_existencia,
        } = req.body;

        const tablaDestino = resolverTabla(tipo);
        if (!tablaDestino) {
            return res.status(400).json({ ok: false, error: 'Tipo de producto inválido' });
        }

        const precioNum = Number(precio);
        if (
            !nombre ||
            typeof nombre !== 'string' ||
            !nombre.trim() ||
            Number.isNaN(precioNum) ||
            precioNum < 0
        ) {
            return res.status(400).json({
                ok: false,
                error: 'nombre y precio numérico válido son obligatorios',
            });
        }

        const stockNum = stock === undefined ? 0 : Number(stock);
        if (!Number.isInteger(stockNum) || stockNum < 0) {
            return res.status(400).json({
                ok: false,
                error: 'stock debe ser un entero mayor o igual a 0',
            });
        }

        const { rows } = await pool.query(
            `INSERT INTO ${tablaDestino} (
         nombre,
         descripcion,
         stock,
         imagen_url,
         edicion_limitada,
         precio,
         en_existencia
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING tableoid::regclass::text AS origen_tabla, *`,
            [
                nombre.trim(),
                descripcion ?? null,
                stockNum,
                imagen_url ?? null,
                Boolean(edicion_limitada),
                precioNum,
                en_existencia === undefined ? true : Boolean(en_existencia),
            ]
        );

        return res.status(201).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}