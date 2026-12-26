import { Router } from 'express';
import { obtenerHome } from '../controllers/home.controller.js';
import { probarConexionDb } from '../controllers/productos.controller.js';
import resenasRoutes from './resenas.routes.js';
import productosRoutes from './producto.routes.js';
import reservasRoutes from './reservas.routes.js';
import contactoRoutes from './contacto.routes.js';
import consentimientosRoutes from './consentimientos.routes.js';

const router = Router();

router.get('/health', (req, res) => {
    res.json({ ok: true, service: 'hydra-api' });
});

router.get('/home', obtenerHome);
router.get('/db-check', probarConexionDb);
router.use('/productos', productosRoutes);
router.use('/resenas', resenasRoutes);
router.use('/reservas', reservasRoutes);
router.use('/contacto', contactoRoutes);
router.use('/consentimientos-cookies', consentimientosRoutes);

export default router;