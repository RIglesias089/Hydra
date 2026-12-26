import pool from '../config/db.js';

const GUIA_RESERVAS = [
    { paso: 1, titulo: 'Elige tu producto', detalle: 'Filtra por termos, estetoscopios o uniformes.' },
    { paso: 2, titulo: 'Arma tu carrito', detalle: 'Revisa cantidades y disponibilidad en stock.' },
    { paso: 3, titulo: 'Confirma tu reserva', detalle: 'Recibe un codigo de seguimiento sin cobro directo.' },
];

export async function obtenerHome(req, res, next) {
    try {
        const [destacadosRes, resenasRes] = await Promise.all([
            pool.query(
                `SELECT id, nombre, precio, imagen_url, edicion_limitada, en_existencia,
                        tableoid::regclass::text AS origen_tabla
                 FROM productos
                 WHERE en_existencia = true
                 ORDER BY edicion_limitada DESC, fecha_creacion DESC
                 LIMIT 12`
            ),
            pool.query(
                `SELECT id, fecha_resena, nombre, apellido, calificacion,
                        tipo_objetivo, producto_id, objetivo_nombre, comentario, creado_en
                 FROM resenas
                 WHERE aprobada = true
                 ORDER BY creado_en DESC
                 LIMIT 10`
            ),
        ]);

        return res.status(200).json({
            ok: true,
            data: {
                destacados: destacadosRes.rows,
                resenas: resenasRes.rows,
                guia_reservas: GUIA_RESERVAS,
            },
        });
    } catch (err) {
        return next(err);
    }
}
