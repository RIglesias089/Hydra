import { Router } from 'express';
import { probarConexionDb } from '../controllers/productos.controller.js';
import productosRoutes from './producto.routes.js';

const router = Router();

router.get('/health', (req, res) => {
    res.json({ ok: true, service: 'hydra-api' });
});

router.get('/db-check', probarConexionDb);
router.use('/productos', productosRoutes);

export default router;