//creamos el servidor en express
import {Router} from 'express';
import pool from './config/db.js';
import express from 'express';

//constantes
const router = Router();
const app = express()

//Puerto de ejecucion de el servidor
const PORT = 4000

app.get('/', (req, res) => {
    res.send("Bienvenido a nuestra API");
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

//Prueba de la BD

router.get('/productos', async (req, res, next) => {
    try {
        const result = await pool.query(
            'SELECT * FROM productos WHERE activo = TRUE ORDER BY id DESC'
        );
        res.json({
            ok: true,
            total: result.rowCount,
            data: result.rows,
        });
    } catch (err) {
        next(err);
    }
});

export default router;

