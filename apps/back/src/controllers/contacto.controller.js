import pool from '../config/db.js';

export async function crearMensajeContacto(req, res, next) {
    try {
        const { nombre, correo, asunto = 'Consulta general', mensaje } = req.body ?? {};
        if (typeof nombre !== 'string' || !nombre.trim() || nombre.trim().length > 100 ||
            typeof correo !== 'string' || !correo.trim() || correo.trim().length > 150 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim()) ||
            typeof asunto !== 'string' || !asunto.trim() || asunto.trim().length > 150 ||
            typeof mensaje !== 'string' || !mensaje.trim()) {
            return res.status(400).json({
                ok: false,
                error: 'nombre, correo válido, asunto y mensaje son obligatorios',
            });
        }

        const { rows } = await pool.query(
            `INSERT INTO mensajes_contacto (nombre, correo, asunto, mensaje)
             VALUES ($1, $2, $3, $4)
             RETURNING id, creado_en`,
            [nombre.trim(), correo.trim().toLowerCase(), asunto.trim(), mensaje.trim()]
        );
        return res.status(201).json({
            ok: true,
            mensaje: 'Mensaje recibido',
            data: rows[0],
        });
    } catch (err) {
        return next(err);
    }
}

export async function listarMensajesContactoAdmin(req, res, next) {
    try {
        const { rows } = await pool.query(
            `SELECT id, nombre, correo, asunto, mensaje, creado_en
             FROM mensajes_contacto
             ORDER BY creado_en DESC
             LIMIT 100`
        );
        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}
