import pool from '../config/db.js';

const TIPOS_PRODUCTO = {
    termo: { tabla: 'producto_termo', campos: ['capacidad_ml', 'material'] },
    camisas_figs: { tabla: 'producto_camisasfigs', campos: ['talla', 'color'] },
    pantalones_figs: { tabla: 'producto_pantalonesfigs', campos: ['talla', 'corte'] },
    estetoscopios: { tabla: 'producto_estetoscopios', campos: ['marca', 'color', 'reserva_porcentaje'] },
};

const ORDENES_PERMITIDOS = {
    recientes: 'fecha_creacion DESC',
    precio_asc: 'precio ASC',
    precio_desc: 'precio DESC',
    nombre: 'nombre ASC',
};

function esBooleano(value) {
    return typeof value === 'boolean';
}

function resolverTipo(tipo) {
    return TIPOS_PRODUCTO[tipo] ?? null;
}

export async function probarConexionDb(req, res, next) {
    try {
        const { rows } = await pool.query(
            `SELECT current_database() AS db, current_schema() AS schema, NOW() AS servidor_hora`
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
            const config = resolverTipo(tipo);
            if (!config) {
                return res.status(400).json({ ok: false, error: 'Tipo de producto inválido' });
            }
            tablaOrigen = config.tabla;
        }

        for (const [parametro, columna] of [
            ['edicion_limitada', 'edicion_limitada'],
            ['en_existencia', 'en_existencia'],
        ]) {
            const valor = req.query[parametro];
            if (valor !== undefined) {
                if (valor !== 'true' && valor !== 'false') {
                    return res.status(400).json({ ok: false, error: `${parametro} debe ser true o false` });
                }
                valores.push(valor === 'true');
                condiciones.push(`${columna} = $${valores.length}`);
            }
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
            stock = 0,
            imagen_url = null,
            edicion_limitada = false,
            precio,
            en_existencia = false,
        } = req.body;

        const config = resolverTipo(tipo);
        if (!config) {
            return res.status(400).json({ ok: false, error: 'Tipo de producto inválido' });
        }

        const precioValido = (typeof precio === 'number' || typeof precio === 'string') &&
            String(precio).trim() !== '';
        const stockValido = (typeof stock === 'number' || typeof stock === 'string') &&
            String(stock).trim() !== '';
        const precioNum = Number(precio);
        const stockNum = Number(stock);
        if (typeof nombre !== 'string' || !nombre.trim() || nombre.trim().length > 120 ||
            !precioValido || !Number.isFinite(precioNum) || precioNum < 0 || precioNum > 99999999.99) {
            return res.status(400).json({
                ok: false,
                error: 'nombre (máximo 120 caracteres) y precio numérico válido son obligatorios',
            });
        }
        if (!stockValido || !Number.isInteger(stockNum) || stockNum < 0 || stockNum > 2147483647) {
            return res.status(400).json({ ok: false, error: 'stock debe ser un entero mayor o igual a 0' });
        }
        if (!esBooleano(edicion_limitada) || !esBooleano(en_existencia)) {
            return res.status(400).json({ ok: false, error: 'edicion_limitada y en_existencia deben ser booleanos' });
        }
        if (descripcion !== null && descripcion !== undefined && typeof descripcion !== 'string') {
            return res.status(400).json({ ok: false, error: 'descripcion debe ser texto o null' });
        }
        if (imagen_url !== null && typeof imagen_url !== 'string') {
            return res.status(400).json({ ok: false, error: 'imagen_url debe ser texto o null' });
        }

        const camposTipo = [];
        for (const campo of config.campos) {
            const value = req.body[campo];
            const esCampoNumerico = campo === 'capacidad_ml' || campo === 'reserva_porcentaje';
            if (value !== undefined && value !== null &&
                (esCampoNumerico
                    ? (typeof value !== 'number' && typeof value !== 'string')
                    : typeof value !== 'string')) {
                return res.status(400).json({ ok: false, error: `${campo} tiene un formato inválido` });
            }
            if (campo === 'capacidad_ml' && value !== undefined && value !== null &&
                ((typeof value !== 'number' && typeof value !== 'string') ||
                    String(value).trim() === '' ||
                    !Number.isInteger(Number(value)) || Number(value) <= 0 || Number(value) > 2147483647)) {
                return res.status(400).json({ ok: false, error: 'capacidad_ml debe ser un entero mayor a 0' });
            }
            if (campo === 'reserva_porcentaje' && value !== undefined && value !== null &&
                ((typeof value !== 'number' && typeof value !== 'string') ||
                    String(value).trim() === '' ||
                    !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100)) {
                return res.status(400).json({ ok: false, error: 'reserva_porcentaje debe estar entre 0 y 100' });
            }
            camposTipo.push(value === undefined ? null : value);
        }

        const columnas = [
            'nombre', 'descripcion', 'stock', 'imagen_url', 'edicion_limitada', 'precio', 'en_existencia',
            ...config.campos,
        ];
        const valores = [
            nombre.trim(), descripcion ?? null, stockNum, imagen_url, edicion_limitada, precioNum, en_existencia,
            ...camposTipo,
        ];
        const placeholders = valores.map((_, index) => `$${index + 1}`).join(', ');
        const { rows } = await pool.query(
            `INSERT INTO ${config.tabla} (${columnas.join(', ')})
             VALUES (${placeholders})
             RETURNING tableoid::regclass::text AS origen_tabla, *`,
            valores
        );

        return res.status(201).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}
