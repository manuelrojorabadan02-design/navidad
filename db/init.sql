-- Crea la tabla regalos con al menos 5 campos y datos iniciales
CREATE TABLE IF NOT EXISTS regalos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio NUMERIC(8,2),
  destinatario VARCHAR(100),
  fecha_entrega DATE
);

INSERT INTO regalos (nombre, descripcion, precio, destinatario, fecha_entrega) VALUES
('Suéter Navideño', 'Suéter con renos y luces LED', 29.99, 'Ana', '2025-12-24'),
('Caja de Galletas', 'Caja surtida de galletas caseras', 12.50, 'Carlos', '2025-12-20'),
('Juego de Mesa', 'Juego familiar para 4 jugadores', 39.90, 'Familia', '2025-12-25'),
('Calendario Adviento', '24 sorpresas para diciembre', 18.00, 'María', '2025-12-01'),
('Tarjeta Regalo', 'Tarjeta regalo 50€', 50.00, 'Javier', '2025-12-24');
