import { Router } from 'express';
import {
    listarConsentimientosAdmin,
    registrarConsentimiento,
} from '../controllers/consentimientos.controller.js';
import { requireAdmin } from '../middlewares/requireAdmin.js';

const router = Router();

router.post('/', registrarConsentimiento);
router.get('/admin', requireAdmin, listarConsentimientosAdmin);

export default router;
