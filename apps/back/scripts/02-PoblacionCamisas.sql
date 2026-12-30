BEGIN;
INSERT INTO producto_camisasfigs (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia,
    talla, color
)
SELECT v.nombre, v.descripcion, v.stock, v.imagen_url, v.edicion_limitada, v.precio, v.en_existencia,
       v.talla, v.color
FROM (
    VALUES
        ('Catarina Scrub Top', 'Filipina clasica FIGS para dama. Sujeta a pedido (1 a 1.5 semanas).', 10, 'https://cdn.hydra.sv/figs/catarina-black.webp', FALSE, 48.00, TRUE, 'M', 'Black'),
        ('Casma Scrub Top', 'Filipina FIGS Casma para dama. Sujeta a pedido.', 8, 'https://cdn.hydra.sv/figs/casma-navy.webp', FALSE, 48.00, TRUE, 'S', 'Navy'),
        ('Rafaela Oversized Scrub Top', 'Filipina oversize FIGS para dama. Tallas y colores limitados.', 5, 'https://cdn.hydra.sv/figs/rafaela-burgundy.webp', TRUE, 52.00, TRUE, 'M', 'Burgundy'),
        ('Montex Scrub Top', 'Filipina FIGS Montex para dama. Sujeta a pedido.', 6, 'https://cdn.hydra.sv/figs/montex-ceil-blue.webp', FALSE, 49.00, TRUE, 'L', 'Ceil Blue'),
        ('Everly Slim Scrub Top', 'Filipina corte slim FIGS Everly para dama.', 7, 'https://cdn.hydra.sv/figs/everly-mauve.webp', FALSE, 49.00, TRUE, 'XS', 'Mauve'),
        ('Elisa Slim Scrub Top', 'Filipina corte slim FIGS Elisa para dama.', 6, 'https://cdn.hydra.sv/figs/elisa-optic-white.webp', TRUE, 50.00, TRUE, 'S', 'Optic White'),
        ('Leon Scrub Top', 'Filipina FIGS Leon para caballero. Sujeta a pedido.', 9, 'https://cdn.hydra.sv/figs/leon-charcoal.webp', FALSE, 50.00, TRUE, 'L', 'Charcoal'),
        ('Chisec Scrub Top', 'Filipina FIGS Chisec para caballero. Sujeta a pedido.', 7, 'https://cdn.hydra.sv/figs/chisec-dark-harbor.webp', FALSE, 50.00, TRUE, 'M', 'Dark Harbor')
) AS v(nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, talla, color)
WHERE NOT EXISTS (SELECT 1 FROM producto_camisasfigs t WHERE t.nombre = v.nombre);
COMMIT;