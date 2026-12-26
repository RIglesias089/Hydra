import pool from '../config/db.js';

const OBJETIVOS_GENERALES = {
    sitio: 'Sitio web Hydra',
    servicio: 'Servicio de reserva',
};

export async function listarOpcionesResena(req, res, next) {
    try {
        const { rows } = await pool.query(
            `SELECT id, nombre, tableoid::regclass::text AS origen_tabla
       FROM productos
       ORDER BY nombre ASC`
        );

        return res.status(200).json({
            ok: true,
            data: {
                generales: [
                    { tipo_objetivo: 'sitio', label: 'Sitio web Hydra' },
                    { tipo_objetivo: 'servicio', label: 'Servicio de reserva' },
                ],
                productos: rows,
            },
        });
    } catch (err) {
        return next(err);
    }
}

export async function listarResenasPublicas(req, res, next) {
    try {
        const limiteSolicitado = req.query.limite === undefined ? 10 : Number(req.query.limite);
        if (!Number.isInteger(limiteSolicitado) || limiteSolicitado < 1) {
            return res.status(400).json({ ok: false, error: 'limite debe ser un entero positivo' });
        }
        const limite = Math.min(limiteSolicitado, 30);
        const { rows } = await pool.query(
            `SELECT id, fecha_resena, nombre, apellido, calificacion,
              tipo_objetivo, producto_id, objetivo_nombre, comentario
       FROM resenas
       WHERE aprobada = true
       ORDER BY creado_en DESC
       LIMIT $1`,
            [limite]
        );

        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}

export async function listarResenasAdmin(req, res, next) {
    try {
        const soloPendientes = req.query.pendientes !== 'false';
        const where = soloPendientes ? 'WHERE aprobada = false' : '';
        const { rows } = await pool.query(
            `SELECT * FROM resenas ${where} ORDER BY creado_en DESC LIMIT 100`
        );
        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}

export async function crearResena(req, res, next) {
    try {
        const body = req.body ?? {};
        const { nombre, apellido, calificacion, tipo_objetivo, producto_id, comentario } = body;

        if (typeof nombre !== 'string' || !nombre.trim() || nombre.trim().length > 80 ||
            typeof apellido !== 'string' || !apellido.trim() || apellido.trim().length > 80 ||
            typeof comentario !== 'string' || !comentario.trim()) {
            return res.status(400).json({
                ok: false,
                error: 'nombre, apellido y comentario son obligatorios',
            });
        }

        const score = Number(calificacion);
        if ((typeof calificacion !== 'number' && typeof calificacion !== 'string') ||
            String(calificacion).trim() === '' || !Number.isInteger(score) || score < 1 || score > 5) {
            return res.status(400).json({
                ok: false,
                error: 'calificacion debe ser un entero entre 1 y 5',
            });
        }

        if (!['producto', 'sitio', 'servicio'].includes(tipo_objetivo)) {
            return res.status(400).json({
                ok: false,
                error: 'tipo_objetivo debe ser producto, sitio o servicio',
            });
        }

        let productoIdFinal = null;
        let objetivoNombreFinal = OBJETIVOS_GENERALES[tipo_objetivo];

        if (tipo_objetivo === 'producto') {
            const idNum = Number(producto_id);
            if ((typeof producto_id !== 'number' && typeof producto_id !== 'string') ||
                String(producto_id).trim() === '' || !Number.isSafeInteger(idNum) || idNum <= 0) {
                return res.status(400).json({ ok: false, error: 'producto_id inválido' });
            }

            const prodRes = await pool.query(`SELECT id, nombre FROM productos WHERE id = $1`, [idNum]);
            if (!prodRes.rows.length) {
                return res.status(404).json({ ok: false, error: 'El producto seleccionado no existe' });
            }

            productoIdFinal = prodRes.rows[0].id;
            objetivoNombreFinal = prodRes.rows[0].nombre;
        }

        const { rows } = await pool.query(
            `INSERT INTO resenas (
         nombre, apellido, calificacion, tipo_objetivo,
         producto_id, objetivo_nombre, comentario
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
            [
                nombre.trim(),
                apellido.trim(),
                score,
                tipo_objetivo,
                productoIdFinal,
                objetivoNombreFinal,
                comentario.trim(),
            ]
        );

        return res.status(201).json({
            ok: true,
            mensaje: 'Reseña enviada y pendiente de aprobación',
            data: rows[0],
        });
    } catch (err) {
        return next(err);
    }
}

export async function aprobarResena(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ ok: false, error: 'ID inválido' });
        }

        const { rows } = await pool.query(
            `UPDATE resenas SET aprobada = true WHERE id = $1 RETURNING *`,
            [id]
        );
        if (!rows.length) {
            return res.status(404).json({ ok: false, error: 'Reseña no encontrada' });
        }

        return res.status(200).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}

export async function eliminarResena(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ ok: false, error: 'ID inválido' });
        }

        const { rows } = await pool.query(
            `DELETE FROM resenas WHERE id = $1 RETURNING id`,
            [id]
        );
        if (!rows.length) {
            return res.status(404).json({ ok: false, error: 'Reseña no encontrada' });
        }

        return res.status(200).json({ ok: true, eliminada: rows[0] });
    } catch (err) {
        return next(err);
    }
}