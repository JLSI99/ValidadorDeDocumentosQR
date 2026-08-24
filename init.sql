CREATE TABLE documentos(
    id_documento   VARCHAR(50) PRIMARY KEY,
    nombre_propietario VARCHAR(100) NOT NULL,
    estado VARCHAR(20) NOT NULL
);

INSERT into documentos (id_documento, nombre_propietario, estado) VALUES
('DOC-123','Juan Pérez', 'VÁLIDO'),
('DOC-456','María Gómez', 'VÁLIDO'),
('DOC-789','Carlos López', 'VÁLIDO');