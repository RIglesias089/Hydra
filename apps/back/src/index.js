//creamos el servidor en express
import 'dotenv/config';
import express from 'express';
import routes from './routes/index.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use('/api', routes);

//habilitamos cors para poder usarlo
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173/'
}));

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
    console.log(`Hydra API escuchando en http://localhost:${PORT}`);
});