import { Router } from 'express';
import {
    listarProductos,
    obtenerProductoPorId,
    crearProducto,
} from '../controllers/productos.controller.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';

const router = Router();

router.get('/', listarProductos);
router.get('/:id', obtenerProductoPorId);
router.post('/', requireAdmin, crearProducto);

export default router;