BEGIN;
INSERT INTO producto_pantalonesfigs (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia,
    talla, corte
)
SELECT v.nombre, v.descripcion, v.stock, v.imagen_url, v.edicion_limitada, v.precio, v.en_existencia,
       v.talla, v.corte
FROM (
    VALUES
        ('Kade Cargo Scrub Pant', 'Pantalon FIGS Kade para dama. Sujeto a pedido.', 8, 'https://cdn.hydra.sv/figs/kade-black.webp', FALSE, 54.00, TRUE, 'M', 'Cargo recto'),
        ('Zamora Jogger Scrub Pant', 'Jogger FIGS Zamora para dama. Sujeto a pedido.', 10, 'https://cdn.hydra.sv/figs/zamora-navy.webp', FALSE, 56.00, TRUE, 'S', 'Jogger'),
        ('Isabel Wide Leg Scrub Pant', 'Pantalon FIGS Isabel para dama. Sujeto a pedido.', 6, 'https://cdn.hydra.sv/figs/isabel-moss.webp', FALSE, 55.00, TRUE, 'M', 'Wide leg'),
        ('Yola Skinny Scrub Pant', 'Pantalon FIGS Yola para dama. Sujeto a pedido.', 7, 'https://cdn.hydra.sv/figs/yola-deep-purple.webp', FALSE, 54.00, TRUE, 'XS', 'Slim / Skinny'),
        ('Livingston Basic Scrub Pant', 'Pantalon FIGS Livingston para dama. Sujeto a pedido.', 6, 'https://cdn.hydra.sv/figs/livingston-sagewater.webp', FALSE, 53.00, TRUE, 'L', 'Recto clasico'),
        ('Maxim Scrub Pant', 'Pantalon FIGS Maxim para caballero. Sujeto a pedido.', 8, 'https://cdn.hydra.sv/figs/maxim-charcoal.webp', FALSE, 56.00, TRUE, 'L', 'Recto'),
        ('Cairo Scrub Pant', 'Pantalon FIGS Cairo para caballero. Sujeto a pedido.', 6, 'https://cdn.hydra.sv/figs/cairo-royal-blue.webp', FALSE, 56.00, TRUE, 'M', 'Cargo'),
        ('Tansen Jogger Scrub Pant', 'Jogger FIGS Tansen para caballero. Sujeto a pedido.', 7, 'https://cdn.hydra.sv/figs/tansen-black.webp', FALSE, 58.00, TRUE, 'L', 'Jogger'),
        ('Pisco Scrub Pant', 'Pantalon FIGS Pisco para caballero. Sujeto a pedido.', 5, 'https://cdn.hydra.sv/figs/pisco-dark-harbor.webp', FALSE, 55.00, TRUE, 'XL', 'Clasico')
) AS v(nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, talla, corte)
WHERE NOT EXISTS (SELECT 1 FROM producto_pantalonesfigs t WHERE t.nombre = v.nombre);
COMMIT;