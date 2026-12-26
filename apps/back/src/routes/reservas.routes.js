import { Router } from 'express';
import {
    actualizarEstadoReserva,
    consultarReserva,
    crearReserva,
    listarReservasAdmin,
} from '../controllers/reservas.controller.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';

const router = Router();

router.post('/', crearReserva);
router.get('/admin', requireAdmin, listarReservasAdmin);
router.patch('/admin/:id/estado', requireAdmin, actualizarEstadoReserva);
router.get('/:codigo', consultarReserva);

export default router;
