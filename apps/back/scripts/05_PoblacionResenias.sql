BEGIN;
INSERT INTO resenas (
    fecha_resena, nombre, apellido, calificacion,
    tipo_objetivo, producto_id, objetivo_nombre, comentario, aprobada
)
SELECT CURRENT_DATE - INTERVAL '14 days', 'Valeria', 'Hernandez', 5,
       'producto', p.id, p.nombre,
       'No gotea en la mochila y aguanta hielo todo el turno de guardia.', TRUE
FROM productos p
WHERE p.nombre = 'Owala SmoothSip Black Cherry'
  AND NOT EXISTS (
      SELECT 1 FROM resenas r
      WHERE r.nombre = 'Valeria' AND r.apellido = 'Hernandez'
        AND r.comentario = 'No gotea en la mochila y aguanta hielo todo el turno de guardia.'
  )
LIMIT 1;

INSERT INTO resenas (
    fecha_resena, nombre, apellido, calificacion,
    tipo_objetivo, producto_id, objetivo_nombre, comentario, aprobada
)
SELECT CURRENT_DATE - INTERVAL '10 days', 'Diego', 'Morales', 5,
       'producto', p.id, p.nombre,
       'La tela de FIGS es super comoda y el tiempo de entrega por pedido se cumplio.', TRUE
FROM productos p
WHERE p.nombre = 'Zamora Jogger Scrub Pant'
  AND NOT EXISTS (
      SELECT 1 FROM resenas r
      WHERE r.nombre = 'Diego' AND r.apellido = 'Morales'
        AND r.comentario = 'La tela de FIGS es super comoda y el tiempo de entrega por pedido se cumplio.'
  )
LIMIT 1;

INSERT INTO resenas (
    fecha_resena, nombre, apellido, calificacion,
    tipo_objetivo, producto_id, objetivo_nombre, comentario, aprobada
)
SELECT CURRENT_DATE - INTERVAL '7 days', 'Camila', 'Rivas', 5,
       'producto', p.id, p.nombre,
       'Poder apartarlo con el 45% me ayudo mucho en el internado.', TRUE
FROM productos p
WHERE p.nombre = 'Estetoscopio Original Morado Lila'
  AND NOT EXISTS (
      SELECT 1 FROM resenas r
      WHERE r.nombre = 'Camila' AND r.apellido = 'Rivas'
        AND r.comentario = 'Poder apartarlo con el 45% me ayudo mucho en el internado.'
  )
LIMIT 1;

INSERT INTO resenas (
    fecha_resena, nombre, apellido, calificacion,
    tipo_objetivo, producto_id, objetivo_nombre, comentario, aprobada
)
SELECT v.fecha_resena, v.nombre, v.apellido, v.calificacion, v.tipo_objetivo, v.producto_id, v.objetivo_nombre, v.comentario, v.aprobada
FROM (
    VALUES
        (CURRENT_DATE - INTERVAL '5 days', 'Mateo', 'Castro', 5, 'servicio', NULL::BIGINT, 'Servicio de reserva', 'Atencion clara por WhatsApp y confirmacion rapida del pedido.', TRUE),
        (CURRENT_DATE - INTERVAL '3 days', 'Sofia', 'Mejia', 4, 'sitio', NULL::BIGINT, 'Sitio web Hydra', 'Muy facil revisar las categorias y armar el carrito antes de reservar.', TRUE),
        (CURRENT_DATE - INTERVAL '1 day', 'Andrea', 'Portillo', 5, 'servicio', NULL::BIGINT, 'Servicio de reserva', 'Resena pendiente de revision en el panel admin.', FALSE)
) AS v(fecha_resena, nombre, apellido, calificacion, tipo_objetivo, producto_id, objetivo_nombre, comentario, aprobada)
WHERE NOT EXISTS (
    SELECT 1 FROM resenas r
    WHERE r.nombre = v.nombre AND r.apellido = v.apellido AND r.comentario = v.comentario
);

INSERT INTO mensajes_contacto (nombre, correo, asunto, mensaje)
SELECT v.nombre, v.correo, v.asunto, v.mensaje
FROM (
    VALUES
        ('Dr. Jose Guzman', 'j.guzman@ejemplo.sv', 'Pedido grupal clinica', 'Consultando disponibilidad de 4 conjuntos FIGS en Navy para el equipo.'),
        ('Paola Navas', 'paola.navas@ejemplo.sv', 'Edicion limitada Owala', 'Avisenme si vuelve a entrar Owala x Wicked Elphaba.')
) AS v(nombre, correo, asunto, mensaje)
WHERE NOT EXISTS (SELECT 1 FROM mensajes_contacto m WHERE m.correo = v.correo AND m.mensaje = v.mensaje);

INSERT INTO consentimientos_cookies (version_politica, esenciales, preferencias, analitica, huella_cliente)
SELECT v.version_politica, v.esenciales, v.preferencias, v.analitica, v.huella_cliente
FROM (
    VALUES
        ('2026-12', TRUE, TRUE, FALSE, 'seed-hash-001'),
        ('2026-12', TRUE, TRUE, TRUE, 'seed-hash-002')
) AS v(version_politica, esenciales, preferencias, analitica, huella_cliente)
WHERE NOT EXISTS (SELECT 1 FROM consentimientos_cookies c WHERE c.huella_cliente = v.huella_cliente);
COMMIT;