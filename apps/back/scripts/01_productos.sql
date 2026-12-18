--Poblacion de Termos
INSERT INTO producto_termo (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, capacidad_ml, material
) VALUES
      -- Owala SmoothSip
      ('Owala SmoothSip - Black Cherry', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 24 oz $50', 0, NULL, FALSE, 45.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Candy Coated', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45; Cerámica $50', 0, NULL, FALSE, 42.00, FALSE, 355, 'Acero inoxidable / Cerámica'),
      ('Owala SmoothSip - Vanilla Seed', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Very Very Dark', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45; Cerámica $50', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable / Cerámica'),
      ('Owala SmoothSip - Rose', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Daybreak', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Crochet Queen', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - High Nail', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Beachy Breeze', 'Catálogo Hydra. Acero inoxidable: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 40.00, FALSE, 355, 'Acero inoxidable'),
      ('Owala SmoothSip - Read My Lips', 'Catálogo Hydra. Cerámica: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 41.00, FALSE, 355, 'Cerámica'),
      ('Owala SmoothSip - Golden Rose', 'Catálogo Hydra. Cerámica: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 41.00, FALSE, 355, 'Cerámica'),
      ('Owala SmoothSip - Sleek', 'Catálogo Hydra. Cerámica: 12 oz $40, 20 oz $45', 0, NULL, FALSE, 41.00, FALSE, 355, 'Cerámica'),

      -- Owala (tamaños 24 oz, 32 oz, 40 oz)
      ('Owala Clásico', 'Catálogo Hydra. Desde $50-$65 según oz (24 oz, 32 oz, 40 oz)', 0, NULL, FALSE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Cenicienta', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Moana', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Rapunzel', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Tiana', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Bella', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Disney - Sirenita', 'Catálogo Hydra. Edición especial Disney', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Marvel - Capitán América', 'Catálogo Hydra. Edición especial Marvel', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Marvel - Spider-Man', 'Catálogo Hydra. Edición especial Marvel', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala x Marvel - Iron Man', 'Catálogo Hydra. Edición especial Marvel', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala Wicked - Elphaba', 'Catálogo Hydra. Edición especial Wicked', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),
      ('Owala Wicked - Glinda', 'Catálogo Hydra. Edición especial Wicked', 0, NULL, TRUE, 50.00, FALSE, 710, 'Acero inoxidable'),

      -- Stanley Coffee & Tea
      ('Stanley Coffee & Tea', 'Catálogo Hydra. Desde $45-$65 según oz (14 oz, 20 oz, 30 oz, 40 oz)', 0, NULL, FALSE, 45.00, FALSE, 591, 'Acero inoxidable');

-- Figs, camisas
INSERT INTO producto_camisasfigs (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, talla, color
) VALUES
      -- Dama
      ('Catarina Scrub Top', 'FIGS Dama. Solo por pedido (1 a 1.5 semanas). Precio pendiente de confirmar en catálogo', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Varios'),
      ('Casma Scrub Top', 'FIGS Dama. Filipina clásica de Figs. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Varios'),
      ('Rafaela Oversized Scrub Top', 'FIGS Dama. Tallas y colores limitados. Solo por pedido', 0, NULL, TRUE, 0.00, FALSE, 'S', 'Limitado'),
      ('Montex Scrub Top', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Varios'),
      ('Everly Slim Scrub Top', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Varios'),
      ('Elisa Slim Scrub Top', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Varios'),

      -- Caballero
      ('Leon Scrub Top', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Varios'),
      ('Chisec Scrub Top', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Varios'),
      ('Maxim Scrub Top', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Varios');

--Figs, Pantalones
INSERT INTO producto_pantalonesfigs (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, talla, corte
) VALUES
      -- Dama
      ('Kade Cargo Scrub Pant', 'FIGS Dama. Solo por pedido. Precio pendiente de confirmar en catálogo', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Recto'),
      ('Zamora Jogger Scrub Pant', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Jogger'),
      ('Isabel Wide Leg Scrub Pant', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Wide Leg'),
      ('Yola Skinny Scrub Pant', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Slim/Skinny'),
      ('Livingston Basic Scrub Pant', 'FIGS Dama. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'S', 'Recto'),

      -- Caballero
      ('Cairo Cargo Scrub Pant', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Recto'),
      ('Tansen Jogger Scrub Pant', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Jogger'),
      ('Pisco Basic Scrub Pant', 'FIGS Caballero. Solo por pedido', 0, NULL, FALSE, 0.00, FALSE, 'M', 'Recto');

--Estetoscopios
INSERT INTO producto_estetoscopios (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, marca, color, reserva_porcentaje
) VALUES
      ('Estetoscopio Littmann - Rojo', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Rojo', 45.00),
      ('Estetoscopio Littmann - Amarillo', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Amarillo', 45.00),
      ('Estetoscopio Littmann - Navy', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Navy', 45.00),
      ('Estetoscopio Littmann - Morado Uva', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Morado Uva', 45.00),
      ('Estetoscopio Littmann - Fucsia', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Fucsia', 45.00),
      ('Estetoscopio Littmann - Azul Cielo', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Azul Cielo', 45.00),
      ('Estetoscopio Littmann - Gris', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Gris', 45.00),
      ('Estetoscopio Littmann - Azul', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Azul', 45.00),
      ('Estetoscopio Littmann - Negro', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Negro', 45.00),
      ('Estetoscopio Littmann - Morado Lila', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Morado Lila', 45.00),
      ('Estetoscopio Littmann - Rosado', 'Reserva con 45%. Entrega en 1 semana si se pide antes del miércoles', 0, NULL, FALSE, 0.00, FALSE, '3M Littmann', 'Rosado', 45.00);
```[cite: 5, 6, 7, 8, 9, 17, 21, 24, 26, 29, 30, 34, 35, 36]

--verificacion de productos
SELECT COUNT(*) AS total_productos FROM productos;