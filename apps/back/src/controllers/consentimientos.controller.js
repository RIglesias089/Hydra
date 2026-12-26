import pool from '../config/db.js';

export async function registrarConsentimiento(req, res, next) {
    try {
        const {
            version_politica,
            esenciales = true,
            preferencias = true,
            analitica = false,
            huella_cliente = null,
        } = req.body ?? {};

        if (typeof version_politica !== 'string' || !version_politica.trim() ||
            version_politica.trim().length > 32) {
            return res.status(400).json({ ok: false, error: 'version_politica es obligatoria' });
        }
        if (esenciales !== true || typeof preferencias !== 'boolean' || typeof analitica !== 'boolean') {
            return res.status(400).json({
                ok: false,
                error: 'esenciales debe ser true y preferencias/analitica deben ser booleanos',
            });
        }
        if (huella_cliente !== null &&
            (typeof huella_cliente !== 'string' || huella_cliente.length > 128)) {
            return res.status(400).json({ ok: false, error: 'huella_cliente debe tener hasta 128 caracteres' });
        }

        const { rows } = await pool.query(
            `INSERT INTO consentimientos_cookies (
                version_politica, esenciales, preferencias, analitica, huella_cliente
             )
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, version_politica, esenciales, preferencias, analitica, creado_en`,
            [version_politica.trim(), esenciales, preferencias, analitica, huella_cliente]
        );
        return res.status(201).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}

export async function listarConsentimientosAdmin(req, res, next) {
    try {
        const { rows } = await pool.query(
            `SELECT id, version_politica, esenciales, preferencias, analitica, huella_cliente, creado_en
             FROM consentimientos_cookies
             ORDER BY creado_en DESC
             LIMIT 100`
        );
        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}
