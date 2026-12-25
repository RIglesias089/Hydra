import { randomBytes } from 'node:crypto';
import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';

const TABLAS_PRODUCTO = new Set([
    'producto_termo',
    'producto_camisasfigs',
    'producto_pantalonesfigs',
    'producto_estetoscopios',
]);
const ESTADOS_RESERVA = new Set(['pendiente', 'confirmada', 'cancelada', 'entregada']);

function resolverTablaProducto(origenTabla) {
    if (typeof origenTabla !== 'string') return null;
    const nombreTabla = origenTabla.split('.').at(-1).replaceAll('"', '');
    return TABLAS_PRODUCTO.has(nombreTabla) ? nombreTabla : null;
}

function validarTexto(value, maxLength) {
    return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength;
}

function esNumeroIngresado(value) {
    return (typeof value === 'number' || typeof value === 'string') && String(value).trim() !== '';
}

function crearCodigoReserva() {
    return `HYD-${randomBytes(8).toString('hex').toUpperCase()}`;
}

export async function crearReserva(req, res, next) {
    let cliente;
    let transaccionIniciada = false;
    try {
        const body = req.body ?? {};
        const {
            cliente_nombre,
            cliente_apellido,
            cliente_correo,
            cliente_telefono = null,
            notas = null,
            items,
        } = body;

        if (!validarTexto(cliente_nombre, 100) || !validarTexto(cliente_apellido, 100) ||
            !validarTexto(cliente_correo, 150) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente_correo.trim())) {
            throw new HttpError(400, 'nombre, apellido y correo válidos son obligatorios');
        }
        if (cliente_telefono !== null && (typeof cliente_telefono !== 'string' || cliente_telefono.length > 40)) {
            throw new HttpError(400, 'cliente_telefono debe ser texto de hasta 40 caracteres');
        }
        if (notas !== null && typeof notas !== 'string') {
            throw new HttpError(400, 'notas debe ser texto o null');
        }
        if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
            throw new HttpError(400, 'items debe incluir entre 1 y 50 productos');
        }

        const productosAgrupados = new Map();
        for (const item of items) {
            const tabla = resolverTablaProducto(item?.origen_tabla);
            const id = Number(item?.producto_id);
            const cantidad = Number(item?.cantidad);
            if (!tabla || !esNumeroIngresado(item?.producto_id) || !Number.isSafeInteger(id) || id <= 0 ||
                !esNumeroIngresado(item?.cantidad) || !Number.isSafeInteger(cantidad) || cantidad <= 0) {
                throw new HttpError(400, 'Cada item requiere producto_id, origen_tabla y cantidad válidos');
            }

            const key = `${tabla}:${id}`;
            const existente = productosAgrupados.get(key);
            const cantidadTotal = (existente?.cantidad ?? 0) + cantidad;
            if (!Number.isSafeInteger(cantidadTotal)) {
                throw new HttpError(400, 'La cantidad total de un producto excede el límite permitido');
            }
            productosAgrupados.set(key, { tabla, id, cantidad: cantidadTotal });
        }

        const productos = [...productosAgrupados.values()].sort(
            (a, b) => a.tabla.localeCompare(b.tabla) || a.id - b.id
        );

        cliente = await pool.connect();
        await cliente.query('BEGIN');
        transaccionIniciada = true;
        const codigo = crearCodigoReserva();
        const reservaRes = await cliente.query(
            `INSERT INTO reservas (
                codigo_reserva, cliente_nombre, cliente_apellido, cliente_correo,
                cliente_telefono, estado, subtotal, notas
             )
             VALUES ($1, $2, $3, $4, $5, 'pendiente', 0, $6)
             RETURNING id, codigo_reserva, estado, creado_en`,
            [
                codigo,
                cliente_nombre.trim(),
                cliente_apellido.trim(),
                cliente_correo.trim().toLowerCase(),
                cliente_telefono?.trim() || null,
                notas?.trim() || null,
            ]
        );
        const reserva = reservaRes.rows[0];
        let subtotalCentavos = 0;

        for (const producto of productos) {
            const productoRes = await cliente.query(
                `SELECT id, nombre, precio, stock, en_existencia
                 FROM ${producto.tabla}
                 WHERE id = $1
                 FOR UPDATE`,
                [producto.id]
            );
            const productoDb = productoRes.rows[0];
            if (!productoDb) {
                throw new HttpError(404, `No se encontró el producto ${producto.id}`);
            }
            if (!productoDb.en_existencia || productoDb.stock < producto.cantidad) {
                throw new HttpError(409, `Stock insuficiente para ${productoDb.nombre}`);
            }

            const precioCentavos = Math.round(Number(productoDb.precio) * 100);
            subtotalCentavos += precioCentavos * producto.cantidad;
            if (!Number.isSafeInteger(subtotalCentavos) || subtotalCentavos > 9999999999) {
                throw new HttpError(400, 'El subtotal excede el límite permitido');
            }

            await cliente.query(
                `UPDATE ${producto.tabla}
                 SET stock = stock - $2, en_existencia = (stock - $2) > 0
                 WHERE id = $1`,
                [producto.id, producto.cantidad]
            );
            await cliente.query(
                `INSERT INTO reserva_items (
                    reserva_id, producto_id, origen_tabla, nombre_snapshot, precio_unitario, cantidad
                 )
                 VALUES ($1, $2, $3, $4, $5, $6)`,
                [
                    reserva.id,
                    producto.id,
                    producto.tabla,
                    productoDb.nombre,
                    productoDb.precio,
                    producto.cantidad,
                ]
            );
        }

        const subtotal = (subtotalCentavos / 100).toFixed(2);
        await cliente.query(
            `UPDATE reservas SET subtotal = $2 WHERE id = $1`,
            [reserva.id, subtotal]
        );
        await cliente.query('COMMIT');
        transaccionIniciada = false;

        return res.status(201).json({
            ok: true,
            mensaje: 'Reserva creada',
            data: { ...reserva, subtotal, items: productos.length },
        });
    } catch (err) {
        if (cliente && transaccionIniciada) {
            await cliente.query('ROLLBACK').catch((rollbackError) => {
                console.error('Error al revertir la transacción de reserva:', rollbackError);
            });
        }
        return next(err);
    } finally {
        cliente?.release();
    }
}

export async function consultarReserva(req, res, next) {
    try {
        const codigo = req.params.codigo.trim();
        const { rows } = await pool.query(
            `SELECT codigo_reserva, estado, subtotal, creado_en, actualizado_en
             FROM reservas
             WHERE codigo_reserva = $1`,
            [codigo]
        );
        if (!rows.length) {
            return res.status(404).json({ ok: false, error: 'Reserva no encontrada' });
        }
        return res.status(200).json({ ok: true, data: rows[0] });
    } catch (err) {
        return next(err);
    }
}

export async function listarReservasAdmin(req, res, next) {
    try {
        const estado = req.query.estado;
        if (estado !== undefined && !ESTADOS_RESERVA.has(estado)) {
            return res.status(400).json({ ok: false, error: 'Estado de reserva inválido' });
        }
        const valores = estado === undefined ? [] : [estado];
        const where = estado === undefined ? '' : 'WHERE estado = $1';
        const { rows } = await pool.query(
            `SELECT * FROM reservas ${where} ORDER BY creado_en DESC LIMIT 100`,
            valores
        );
        return res.status(200).json({ ok: true, total: rows.length, data: rows });
    } catch (err) {
        return next(err);
    }
}

export async function actualizarEstadoReserva(req, res, next) {
    let cliente;
    let transaccionIniciada = false;
    try {
        const id = Number(req.params.id);
        const nuevoEstado = req.body?.estado;
        if (!Number.isSafeInteger(id) || id <= 0) {
            throw new HttpError(400, 'ID inválido');
        }
        if (!ESTADOS_RESERVA.has(nuevoEstado)) {
            throw new HttpError(400, 'Estado de reserva inválido');
        }

        cliente = await pool.connect();
        await cliente.query('BEGIN');
        transaccionIniciada = true;
        const reservaRes = await cliente.query(
            `SELECT id, estado FROM reservas WHERE id = $1 FOR UPDATE`,
            [id]
        );
        const reserva = reservaRes.rows[0];
        if (!reserva) {
            throw new HttpError(404, 'Reserva no encontrada');
        }
        const transiciones = {
            pendiente: new Set(['confirmada', 'cancelada']),
            confirmada: new Set(['cancelada', 'entregada']),
            cancelada: new Set(),
            entregada: new Set(),
        };
        if (!transiciones[reserva.estado].has(nuevoEstado)) {
            throw new HttpError(409, `No se puede cambiar de ${reserva.estado} a ${nuevoEstado}`);
        }

        if (nuevoEstado === 'cancelada') {
            const { rows: items } = await cliente.query(
                `SELECT producto_id, origen_tabla, cantidad FROM reserva_items
                 WHERE reserva_id = $1 ORDER BY origen_tabla, producto_id`,
                [id]
            );
            for (const item of items) {
                const tabla = resolverTablaProducto(item.origen_tabla);
                if (!tabla) {
                    throw new Error(`Origen de producto inválido en reserva ${id}`);
                }
                const restockRes = await cliente.query(
                    `UPDATE ${tabla}
                     SET stock = stock + $2, en_existencia = true
                     WHERE id = $1`,
                    [item.producto_id, item.cantidad]
                );
                if (restockRes.rowCount !== 1) {
                    throw new Error(`No se pudo devolver el stock del producto ${item.producto_id}`);
                }
            }
        }

        const { rows } = await cliente.query(
            `UPDATE reservas
             SET estado = $2, actualizado_en = NOW()
             WHERE id = $1
             RETURNING *`,
            [id, nuevoEstado]
        );
        await cliente.query('COMMIT');
        transaccionIniciada = false;
        return res.status(200).json({ ok: true, data: rows[0] });
    } catch (err) {
        if (cliente && transaccionIniciada) {
            await cliente.query('ROLLBACK').catch((rollbackError) => {
                console.error('Error al revertir la actualización de reserva:', rollbackError);
            });
        }
        return next(err);
    } finally {
        cliente?.release();
    }
}
