--Tablas Bases
CREATE TABLE IF NOT EXISTS productos (
                                         id BIGSERIAL PRIMARY KEY,
                                         nombre VARCHAR(120) NOT NULL,
    descripcion TEXT,
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    imagen_url TEXT,
    edicion_limitada BOOLEAN NOT NULL DEFAULT FALSE,
    precio NUMERIC(10, 2) NOT NULL CHECK (precio >= 0),
    fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    en_existencia BOOLEAN NOT NULL DEFAULT FALSE
    );

--Tablas que heredan de Productos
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
    reserva_porcentaje NUMERIC(5, 2)
    ) INHERITS (productos);

-- Indices para filtrar
CREATE INDEX IF NOT EXISTS idx_productos_edicion_limitada
    ON productos (edicion_limitada, fecha_creacion DESC);

CREATE INDEX IF NOT EXISTS idx_productos_en_existencia
    ON productos (en_existencia);