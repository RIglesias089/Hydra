BEGIN;
INSERT INTO producto_termo (
    nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia,
    capacidad_ml, material
)
SELECT v.nombre, v.descripcion, v.stock, v.imagen_url, v.edicion_limitada, v.precio, v.en_existencia,
       v.capacidad_ml, v.material
FROM (
    VALUES
        ('Owala SmoothSip Black Cherry', 'Termo SmoothSip 100% original (12 oz / 24 oz en catalogo)', 6, 'https://cdn.hydra.sv/termos/owala-smoothsip-black-cherry.webp', FALSE, 45.00, TRUE, 355, 'Acero inoxidable'),
        ('Owala SmoothSip Candy Coated', 'Termo SmoothSip edicion Candy Coated', 5, 'https://cdn.hydra.sv/termos/owala-smoothsip-candy-coated.webp', FALSE, 42.00, TRUE, 591, 'Acero inoxidable'),
        ('Owala SmoothSip Vanilla Seed', 'Termo SmoothSip tono Vanilla Seed', 4, 'https://cdn.hydra.sv/termos/owala-smoothsip-vanilla-seed.webp', FALSE, 40.00, TRUE, 355, 'Acero inoxidable'),
        ('Owala SmoothSip Very Very Dark', 'Termo SmoothSip negro mate Very Very Dark', 7, 'https://cdn.hydra.sv/termos/owala-smoothsip-very-very-dark.webp', FALSE, 40.00, TRUE, 591, 'Acero inoxidable'),
        ('Owala SmoothSip Rose', 'Termo SmoothSip tono Rose', 3, 'https://cdn.hydra.sv/termos/owala-smoothsip-rose.webp', FALSE, 40.00, TRUE, 355, 'Acero inoxidable'),
        ('Owala SmoothSip Daybreak', 'Termo SmoothSip tono Daybreak', 4, 'https://cdn.hydra.sv/termos/owala-smoothsip-daybreak.webp', FALSE, 40.00, TRUE, 591, 'Acero inoxidable'),
        ('Owala SmoothSip Crochet Queen', 'Termo SmoothSip tono Crochet Queen', 2, 'https://cdn.hydra.sv/termos/owala-smoothsip-crochet-queen.webp', FALSE, 40.00, TRUE, 355, 'Acero inoxidable'),
        ('Owala SmoothSip High Nail', 'Termo SmoothSip tono High Nail', 5, 'https://cdn.hydra.sv/termos/owala-smoothsip-high-nail.webp', FALSE, 40.00, TRUE, 591, 'Acero inoxidable'),
        ('Owala SmoothSip Beachy Breeze', 'Termo SmoothSip tono Beachy Breeze', 4, 'https://cdn.hydra.sv/termos/owala-smoothsip-beachy-breeze.webp', FALSE, 40.00, TRUE, 591, 'Acero inoxidable'),
        ('Owala SmoothSip Read My Lips', 'Termo SmoothSip linea Ceramica Read My Lips', 3, 'https://cdn.hydra.sv/termos/owala-smoothsip-read-my-lips.webp', FALSE, 41.00, TRUE, 355, 'Ceramica'),
        ('Owala SmoothSip Golden Rose', 'Termo SmoothSip linea Ceramica Golden Rose', 3, 'https://cdn.hydra.sv/termos/owala-smoothsip-golden-rose.webp', FALSE, 41.00, TRUE, 591, 'Ceramica'),
        ('Owala SmoothSip Sleek', 'Termo SmoothSip linea Ceramica Sleek', 4, 'https://cdn.hydra.sv/termos/owala-smoothsip-sleek.webp', FALSE, 41.00, TRUE, 591, 'Ceramica'),
        ('Stanley Coffee & Tea 14 oz', 'Termo Stanley para cafe y te formato 14 oz', 5, 'https://cdn.hydra.sv/termos/stanley-14oz.webp', FALSE, 45.00, TRUE, 414, 'Acero inoxidable'),
        ('Stanley Coffee & Tea 20 oz', 'Termo Stanley para cafe y te formato 20 oz', 6, 'https://cdn.hydra.sv/termos/stanley-20oz.webp', FALSE, 50.00, TRUE, 591, 'Acero inoxidable'),
        ('Stanley Coffee & Tea 30 oz', 'Termo Stanley para cafe y te formato 30 oz', 4, 'https://cdn.hydra.sv/termos/stanley-30oz.webp', FALSE, 58.00, TRUE, 887, 'Acero inoxidable'),
        ('Stanley Coffee & Tea 40 oz', 'Termo Stanley para cafe y te formato 40 oz', 3, 'https://cdn.hydra.sv/termos/stanley-40oz.webp', FALSE, 65.00, TRUE, 1183, 'Acero inoxidable'),
        ('Owala FreeSip 24 oz Rose', 'Botella Owala FreeSip 24 oz tono Rose', 5, 'https://cdn.hydra.sv/termos/owala-24oz-rose.webp', FALSE, 50.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala FreeSip 32 oz', 'Botella Owala FreeSip 32 oz', 4, 'https://cdn.hydra.sv/termos/owala-32oz.webp', FALSE, 58.00, TRUE, 946, 'Acero inoxidable'),
        ('Owala FreeSip 40 oz', 'Botella Owala FreeSip 40 oz', 2, 'https://cdn.hydra.sv/termos/owala-40oz.webp', FALSE, 65.00, TRUE, 1183, 'Acero inoxidable'),
        ('Owala x Disney Cenicienta', 'Edicion limitada Owala x Disney Cenicienta', 2, 'https://cdn.hydra.sv/termos/owala-disney-cenicienta.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Disney Moana', 'Edicion limitada Owala x Disney Moana', 2, 'https://cdn.hydra.sv/termos/owala-disney-moana.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Disney Rapunzel', 'Edicion limitada Owala x Disney Rapunzel', 1, 'https://cdn.hydra.sv/termos/owala-disney-rapunzel.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Disney Tiana', 'Edicion limitada Owala x Disney Tiana', 2, 'https://cdn.hydra.sv/termos/owala-disney-tiana.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Disney Bella', 'Edicion limitada Owala x Disney Bella', 1, 'https://cdn.hydra.sv/termos/owala-disney-bella.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Disney Sirenita', 'Edicion limitada Owala x Disney Sirenita', 2, 'https://cdn.hydra.sv/termos/owala-disney-sirenita.webp', TRUE, 62.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Marvel Capitan America', 'Edicion limitada Owala x Marvel Capitan America', 2, 'https://cdn.hydra.sv/termos/owala-marvel-cap.webp', TRUE, 64.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Marvel Spiderman', 'Edicion limitada Owala x Marvel Spiderman', 2, 'https://cdn.hydra.sv/termos/owala-marvel-spiderman.webp', TRUE, 64.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Marvel Iron Man', 'Edicion limitada Owala x Marvel Iron Man', 1, 'https://cdn.hydra.sv/termos/owala-marvel-ironman.webp', TRUE, 64.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Wicked Elphaba', 'Edicion limitada Owala x Wicked Elphaba', 2, 'https://cdn.hydra.sv/termos/owala-wicked-elphaba.webp', TRUE, 65.00, TRUE, 710, 'Acero inoxidable'),
        ('Owala x Wicked Glinda', 'Edicion limitada Owala x Wicked Glinda', 2, 'https://cdn.hydra.sv/termos/owala-wicked-glinda.webp', TRUE, 65.00, TRUE, 710, 'Acero inoxidable')
) AS v(nombre, descripcion, stock, imagen_url, edicion_limitada, precio, en_existencia, capacidad_ml, material)
WHERE NOT EXISTS (SELECT 1 FROM producto_termo t WHERE t.nombre = v.nombre);
COMMIT;