# Hydra API

API REST con Express y PostgreSQL (`pg`), preparada para el esquema de Neon del proyecto.

## Configuración

Crea `apps/back/.env` (no subas este archivo al repositorio):

```env
DATABASE_URL=postgresql://usuario:contraseña@host-neon/base?sslmode=require
PORT=4000
FRONTEND_URL=http://localhost:5173
ADMIN_TOKEN=define-un-token-largo-y-aleatorio
```

`FRONTEND_URL` admite varios orígenes separados por comas. `ADMIN_TOKEN` protege las rutas administrativas. No se requiere modificar el frontend para validar la conexión a la base.

```sh
cd apps/back
npm install
npm run dev
```

La comprobación de conexión está en `GET /api/db-check`; `GET /api/health` solo comprueba que la API responde.

`database/01_tablas.sql` documenta el esquema completo para una base nueva. No es una migración: `CREATE TABLE IF NOT EXISTS` no modifica tablas antiguas. La base Neon existente debe tener las columnas y restricciones indicadas en ese archivo antes de usar la API. No ejecutes semillas sobre la base existente sin revisar primero su contenido.

## Rutas

Todas las respuestas usan JSON. Las rutas administrativas requieren el encabezado `x-admin-token` con el valor de `ADMIN_TOKEN`.

### Inicio y productos

- `GET /api/home`: productos disponibles, reseñas aprobadas y guía de reserva.
- `GET /api/productos`: lista de productos; filtros `tipo`, `edicion_limitada`, `en_existencia` y `orden`.
- `GET /api/productos/:id`: detalle del producto.
- `POST /api/productos` (admin): crea un producto con `tipo` (`termo`, `camisas_figs`, `pantalones_figs` o `estetoscopios`) y sus campos comunes/de categoría.

Los productos de la herencia PostgreSQL se consultan desde la tabla padre y la respuesta incluye `origen_tabla` para distinguir cada tabla hija.

### Reseñas

- `GET /api/resenas`: reseñas aprobadas; acepta `limite` (1–30).
- `GET /api/resenas/opciones`: productos y objetivos generales válidos para reseñar.
- `POST /api/resenas`: crea una reseña pendiente; requiere nombre, apellido, calificación, tipo de objetivo y comentario; para objetivo `producto`, también `producto_id`.
- `GET /api/resenas/admin` (admin): lista pendientes por omisión; `?pendientes=false` lista todas.
- `PATCH /api/resenas/:id/aprobar` (admin).
- `DELETE /api/resenas/:id` (admin).

### Reservas

- `POST /api/reservas`: crea una reserva pendiente. El cuerpo incluye `cliente_nombre`, `cliente_apellido`, `cliente_correo`, opcionalmente `cliente_telefono`/`notas`, y `items`, una lista de `{ "producto_id", "origen_tabla", "cantidad" }`.
- `GET /api/reservas/:codigo`: consulta únicamente código, estado, subtotal y fecha.
- `GET /api/reservas/admin` (admin): lista reservas; acepta filtro `estado`.
- `PATCH /api/reservas/admin/:id/estado` (admin): cambia el estado con `{ "estado": "confirmada" }`.

La creación bloquea y valida el stock dentro de una transacción, guarda el precio/nombre histórico del artículo y descuenta las unidades al reservar. Si falta stock, la operación completa se revierte. Transiciones válidas: `pendiente` → `confirmada` o `cancelada`; `confirmada` → `cancelada` o `entregada`. Cancelar devuelve el stock; estados cancelados y entregados son terminales.

### Contacto y consentimiento

- `POST /api/contacto`: guarda un mensaje con nombre, correo, asunto opcional y mensaje.
- `GET /api/contacto/admin` (admin): lista los mensajes recibidos.
- `POST /api/consentimientos-cookies`: registra `version_politica`, `esenciales: true` y los booleanos `preferencias`/`analitica`; `huella_cliente` es opcional.
- `GET /api/consentimientos-cookies/admin` (admin): lista los consentimientos.
