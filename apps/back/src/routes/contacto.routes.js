import { Router } from 'express';
import {
    crearMensajeContacto,
    listarMensajesContactoAdmin,
} from '../controllers/contacto.controller.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';

const router = Router();

router.post('/', crearMensajeContacto);
router.get('/admin', requireAdmin, listarMensajesContactoAdmin);

export default router;
