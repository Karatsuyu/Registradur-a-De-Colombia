-- Datos de ejemplo para testing del sistema - PostgreSQL Version
-- Ejecutar después de schema_postgresql.sql y views_postgresql.sql

-- Ejemplo 1: Persona de Bogotá
INSERT INTO personas (
    nombres, apellidos, telefono, direccion, correo, tipo_sangre,
    fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
    ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
    ciudad_residencia_id, nombre_padre, identificacion_padre,
    nombre_madre, identificacion_madre
) VALUES (
    'Juan Carlos', 'Rodríguez Pérez', '3001234567', 'Calle 100 #15-20',
    'juan.rodriguez@email.com', 'O+', '1990-05-15', 'Masculino',
    1, 3, 7, 1, 3, 7,
    'Carlos Rodríguez', '12345678', 'María Pérez', '87654321'
);

-- Documentos para Juan Carlos
INSERT INTO documentos_personas (
    persona_id, tipo_documento_id, numero_documento, estado_id,
    fecha_expedicion, fecha_vencimiento, observaciones
) VALUES 
(1, 1, '1015789456', 1, '2010-05-15', NULL, 'Número Único de Identidad'),
(1, 2, 'AB123456', 1, '2020-01-10', '2030-01-10', 'Pasaporte vigente');

-- Ejemplo 2: Persona de Medellín
INSERT INTO personas (
    nombres, apellidos, telefono, direccion, correo, tipo_sangre,
    fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
    ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
    ciudad_residencia_id, nombre_padre, identificacion_padre,
    nombre_madre, identificacion_madre
) VALUES (
    'María Alejandra', 'González Martínez', '3109876543', 'Carrera 70 #50-30',
    'maria.gonzalez@email.com', 'A+', '1985-08-22', 'Femenino',
    1, 1, 1, 1, 1, 1,
    'Jorge González', '23456789', 'Ana Martínez', '98765432'
);

-- Documentos para María Alejandra
INSERT INTO documentos_personas (
    persona_id, tipo_documento_id, numero_documento, estado_id,
    fecha_expedicion, fecha_vencimiento, observaciones
) VALUES 
(2, 1, '43789123', 1, '2005-08-22', NULL, 'Cédula de ciudadanía');

-- Ejemplo 3: Extranjero con permiso de residencia (Venezolano)
-- Nota: Necesitamos verificar que existan los departamentos de Venezuela primero
-- Por ahora usaremos Cali para residencia

INSERT INTO personas (
    nombres, apellidos, telefono, direccion, correo, tipo_sangre,
    fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
    ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
    ciudad_residencia_id, nombre_padre, identificacion_padre,
    nombre_madre, identificacion_madre
) VALUES (
    'Carlos Alberto', 'Ramírez Sánchez', '3158765432', 'Avenida 19 #120-45',
    'carlos.ramirez@email.com', 'B+', '1988-03-10', 'Masculino',
    2, 1, 1, 1, 24, 9,
    'Alberto Ramírez', 'V-12345678', 'Carmen Sánchez', 'V-87654321'
);

-- Documentos para Carlos Alberto (Venezolano con PER)
INSERT INTO documentos_personas (
    persona_id, tipo_documento_id, numero_documento, estado_id,
    fecha_expedicion, fecha_vencimiento, observaciones
) VALUES 
(3, 3, 'NUE789456123', 1, '2019-06-15', NULL, 'Número Único de Extranjería'),
(3, 5, 'PER123456789', 1, '2020-03-01', '2022-03-01', 'Permiso Especial de Residencia');

-- Ejemplo 4: Persona de Cali
INSERT INTO personas (
    nombres, apellidos, telefono, direccion, correo, tipo_sangre,
    fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
    ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
    ciudad_residencia_id, nombre_padre, identificacion_padre,
    nombre_madre, identificacion_madre
) VALUES (
    'Laura Camila', 'Torres Vargas', '3201234567', 'Calle 5 #32-10',
    'laura.torres@email.com', 'AB-', '1995-11-30', 'Femenino',
    1, 24, 9, 1, 24, 9,
    'Roberto Torres', '34567890', 'Patricia Vargas', '90876543'
);

-- Documentos para Laura Camila
INSERT INTO documentos_personas (
    persona_id, tipo_documento_id, numero_documento, estado_id,
    fecha_expedicion, fecha_vencimiento, observaciones
) VALUES 
(4, 1, '1144789456', 1, '2013-11-30', NULL, 'Cédula de ciudadanía'),
(4, 2, 'CD987654', 1, '2021-05-20', '2031-05-20', 'Pasaporte para viajes');

-- Ejemplo 5: Persona de Barranquilla
INSERT INTO personas (
    nombres, apellidos, telefono, direccion, correo, tipo_sangre,
    fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
    ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
    ciudad_residencia_id, nombre_padre, identificacion_padre,
    nombre_madre, identificacion_madre
) VALUES (
    'Andrés Felipe', 'Castro López', '3156789012', 'Carrera 50 #80-20',
    'andres.castro@email.com', 'O-', '1992-07-18', 'Masculino',
    1, 2, 5, 1, 2, 5,
    'Felipe Castro', '45678901', 'Diana López', '10987654'
);

-- Documentos para Andrés Felipe
INSERT INTO documentos_personas (
    persona_id, tipo_documento_id, numero_documento, estado_id,
    fecha_expedicion, fecha_vencimiento, observaciones
) VALUES 
(5, 1, '72123456', 1, '2010-07-18', NULL, 'Cédula de ciudadanía');

-- Verificar los datos insertados
SELECT 
    CONCAT(p.nombres, ' ', p.apellidos) as nombre_completo,
    p.fecha_nacimiento,
    p.sexo,
    c.nombre as ciudad,
    d.nombre as departamento
FROM personas p
JOIN ciudades c ON p.ciudad_residencia_id = c.id
JOIN departamentos d ON p.departamento_residencia_id = d.id;

-- Verificar documentos
SELECT 
    CONCAT(p.nombres, ' ', p.apellidos) as persona,
    td.nombre as tipo_documento,
    dp.numero_documento,
    ed.nombre as estado
FROM documentos_personas dp
JOIN personas p ON dp.persona_id = p.id
JOIN tipos_documento td ON dp.tipo_documento_id = td.id
JOIN estados_documento ed ON dp.estado_id = ed.id;
