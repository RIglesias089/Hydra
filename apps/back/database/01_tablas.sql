-- Tabla base de productos
CREATE TABLE IF NOT EXISTS productos (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    descripcion TEXT,
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    imagen_url TEXT,
    edicion_limitada BOOLEAN NOT NULL DEFAULT FALSE,
    precio NUMERIC(10, 2) NOT NULL CHECK (precio >= 0),
    fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    en_existencia BOOLEAN NOT NULL DEFAULT FALSE
);

--Tablas hijas por herencia de productos
CREATE TABLE IF NOT EXISTS producto_termo (
    capacidad_ml INTEGER CHECK (capacidad_ml > 0),
    material VARCHAR(80)
) INHERITS (productos);

CREATE TABLE IF NOT EXISTS producto_camisasfigs (
    talla VARCHAR(20),
    color VARCHAR(40)
) INHERITS (productos);

CREATE TABLE IF NOT EXISTS producto_pantalonesfigs (
    talla VARCHAR(20),
    corte VARCHAR(40)
) INHERITS (productos);

CREATE TABLE IF NOT EXISTS producto_estetoscopios (
    marca VARCHAR(80),
    color VARCHAR(60),
    reserva_porcentaje NUMERIC(5, 2) CHECK (
        reserva_porcentaje IS NULL
        OR (reserva_porcentaje >= 0 AND reserva_porcentaje <= 100)
    )
) INHERITS (productos);

--Resenias
CREATE TABLE IF NOT EXISTS resenas (
    id BIGSERIAL PRIMARY KEY,
    fecha_resena DATE NOT NULL DEFAULT CURRENT_DATE,
    nombre VARCHAR(80) NOT NULL,
    apellido VARCHAR(80) NOT NULL,
    calificacion SMALLINT NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    tipo_objetivo VARCHAR(20) NOT NULL CHECK (tipo_objetivo IN ('producto', 'sitio', 'servicio')),
    producto_id BIGINT NULL,
    objetivo_nombre VARCHAR(150) NOT NULL,
    comentario TEXT NOT NULL,
    aprobada BOOLEAN NOT NULL DEFAULT FALSE,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_resena_objetivo CHECK (
        (tipo_objetivo = 'producto' AND producto_id IS NOT NULL)
        OR
        (tipo_objetivo IN ('sitio', 'servicio') AND producto_id IS NULL)
    )
);

--Mensajes de contacto 
CREATE TABLE IF NOT EXISTS mensajes_contacto (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(150) NOT NULL,
    asunto VARCHAR(150) NOT NULL DEFAULT 'Consulta general',
    mensaje TEXT NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

--Reservas / pedidos 
CREATE TABLE IF NOT EXISTS reservas (
    id BIGSERIAL PRIMARY KEY,
    codigo_reserva VARCHAR(32) NOT NULL UNIQUE,
    cliente_nombre VARCHAR(100) NOT NULL,
    cliente_apellido VARCHAR(100) NOT NULL,
    cliente_correo VARCHAR(150) NOT NULL,
    cliente_telefono VARCHAR(40),
    estado VARCHAR(24) NOT NULL DEFAULT 'pendiente' CHECK (
        estado IN ('pendiente', 'confirmada', 'cancelada', 'entregada')
    ),
    subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (subtotal >= 0),
    notas TEXT,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reserva_items (
    id BIGSERIAL PRIMARY KEY,
    reserva_id BIGINT NOT NULL REFERENCES reservas(id) ON DELETE CASCADE,
    producto_id BIGINT NOT NULL,
    origen_tabla VARCHAR(60) NOT NULL,
    nombre_snapshot VARCHAR(120) NOT NULL,
    precio_unitario NUMERIC(10, 2) NOT NULL CHECK (precio_unitario >= 0),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);

--Tablas de consentimiento de cookies
CREATE TABLE IF NOT EXISTS consentimientos_cookies (
    id BIGSERIAL PRIMARY KEY,
    version_politica VARCHAR(32) NOT NULL,
    esenciales BOOLEAN NOT NULL DEFAULT TRUE,
    preferencias BOOLEAN NOT NULL DEFAULT TRUE,
    analitica BOOLEAN NOT NULL DEFAULT FALSE,
    huella_cliente VARCHAR(128),
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


--Indices de consulta y filtrado
CREATE INDEX IF NOT EXISTS idx_productos_edicion_limitada
    ON productos (edicion_limitada, fecha_creacion DESC);

CREATE INDEX IF NOT EXISTS idx_productos_en_existencia
    ON productos (en_existencia);

CREATE INDEX IF NOT EXISTS idx_resenas_aprobadas
    ON resenas (aprobada, creado_en DESC);

CREATE INDEX IF NOT EXISTS idx_resenas_producto_id
    ON resenas (producto_id);

CREATE INDEX IF NOT EXISTS idx_mensajes_contacto_creado
    ON mensajes_contacto (creado_en DESC);

CREATE INDEX IF NOT EXISTS idx_reservas_estado_creado
    ON reservas (estado, creado_en DESC);

CREATE INDEX IF NOT EXISTS idx_reserva_items_reserva_id
    ON reserva_items (reserva_id);

CREATE INDEX IF NOT EXISTS idx_reserva_items_producto_id
    ON reserva_items (producto_id);