import { Router } from 'express';
import {
    listarOpcionesResena,
    listarResenasPublicas,
    listarResenasAdmin,
    crearResena,
    aprobarResena,
    eliminarResena,
} from '../controllers/resenas.controller.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';

const router = Router();

router.get('/', listarResenasPublicas);
router.get('/opciones', listarOpcionesResena);
router.post('/', crearResena);

router.get('/admin', requireAdmin, listarResenasAdmin);
router.patch('/:id/aprobar', requireAdmin, aprobarResena);
router.delete('/:id', requireAdmin, eliminarResena);

export default router;