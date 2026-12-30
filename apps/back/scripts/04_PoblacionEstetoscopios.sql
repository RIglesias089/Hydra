BEGIN;
INSERT INTO producto_estetoscopios (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia,
    marca, color, reserva_porcentaje
)
SELECT v.nombre, v.descripcion, v.stock, v.imagen_url, v.edicion_limitada, v.precio, v.en_existencia,
       v.marca, v.color, v.reserva_porcentaje
FROM (
    VALUES
        ('Estetoscopio Original Amarillo', 'Estetoscopio 100% original. Reservable con el 45%.', 4, 'https://cdn.hydra.sv/estetoscopios/amarillo.webp', FALSE, 120.00, TRUE, '3M Littmann', 'Amarillo', 45.00),
        ('Estetoscopio Original Negro', 'Estetoscopio 100% original. Reservable con el 45%.', 6, 'https://cdn.hydra.sv/estetoscopios/negro.webp', FALSE, 120.00, TRUE, '3M Littmann', 'Negro', 45.00),
        ('Estetoscopio Original Morado Lila', 'Estetoscopio 100% original. Reservable con el 45%.', 3, 'https://cdn.hydra.sv/estetoscopios/morado-lila.webp', FALSE, 125.00, TRUE, '3M Littmann', 'Morado Lila', 45.00),
        ('Estetoscopio Original Rosado', 'Estetoscopio 100% original. Reservable con el 45%.', 4, 'https://cdn.hydra.sv/estetoscopios/rosado.webp', FALSE, 125.00, TRUE, '3M Littmann', 'Rosado', 45.00),
        ('Estetoscopio Original Navy', 'Estetoscopio 100% original. Reservable con el 45%.', 5, 'https://cdn.hydra.sv/estetoscopios/navy.webp', FALSE, 120.00, TRUE, '3M Littmann', 'Navy', 45.00),
        ('Estetoscopio Original Morado Uva', 'Estetoscopio 100% original. Reservable con el 45%.', 3, 'https://cdn.hydra.sv/estetoscopios/morado-uva.webp', FALSE, 125.00, TRUE, '3M Littmann', 'Morado Uva', 45.00)
) AS v(nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, marca, color, reserva_porcentaje)
WHERE NOT EXISTS (SELECT 1 FROM producto_estetoscopios t WHERE t.nombre = v.nombre);
COMMIT;