//creamos el servidor en express

import express from 'express';
const app = express()

app.get('/', (req, res) => {
    res.send("Bienvenido a nuestra API");
});

const PORT = 4000

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
