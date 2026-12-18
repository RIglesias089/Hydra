import { Router } from 'express';
import productosRoutes from './producto.routes.js';
// import reservasRoutes from './reservas.routes.js';

const router = Router();

// Endpoint rápido de verificación (opcional)
router.get('/health', (req, res) => {
    res.json({ ok: true, service: 'hydra-api' });
});

// Montaje de recursos (en apps/back/index.js ya se monta bajo '/api')
router.use('/productos', productosRoutes);
// router.use('/reservas', reservasRoutes);

export default router;