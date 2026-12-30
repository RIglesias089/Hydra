proceso para iniciar correctamente el frontend temporalmente:
```shell
npm install
```

Configura `apps/front/.env` copiando `.env`. `VITE_API_URL` debe apuntar a la base de rutas de la API (por ejemplo, `http://localhost:4000/api`). Las credenciales de Neon y `ADMIN_TOKEN` pertenecen únicamente al backend y no deben agregarse a variables `VITE_*`.

luego corremos el frontend:
```shell
npm run dev
```

El catálogo de termos, el detalle de producto, las reseñas aprobadas y el envío de reservas usan los endpoints del backend.