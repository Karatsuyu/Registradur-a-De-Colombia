-- Vistas para reportes - PostgreSQL Version

-- Vista para el Reporte de Usuarios
-- Nombre del país, ciudad de residencia, nombre de la persona, tipo de documento y número de documento

CREATE OR REPLACE VIEW vista_reporte_usuarios AS
SELECT 
    p.id as persona_id,
    CONCAT(p.nombres, ' ', p.apellidos) AS nombre_completo,
    pais.nombre AS pais_residencia,
    ciudad.nombre AS ciudad_residencia,
    td.nombre AS tipo_documento,
    dp.numero_documento,
    ed.nombre AS estado_documento,
    p.correo,
    p.telefono
FROM personas p
INNER JOIN documentos_personas dp ON p.id = dp.persona_id
INNER JOIN tipos_documento td ON dp.tipo_documento_id = td.id
INNER JOIN estados_documento ed ON dp.estado_id = ed.id
INNER JOIN paises pais ON p.pais_residencia_id = pais.id
INNER JOIN ciudades ciudad ON p.ciudad_residencia_id = ciudad.id
ORDER BY p.apellidos, p.nombres;

-- Vista para el Reporte Departamental
-- Nombre del departamento, nombre de la persona y sexo

CREATE OR REPLACE VIEW vista_reporte_departamental AS
SELECT 
    p.id as persona_id,
    dept.nombre AS departamento_residencia,
    CONCAT(p.nombres, ' ', p.apellidos) AS nombre_completo,
    p.sexo,
    ciudad.nombre AS ciudad_residencia,
    p.fecha_registro
FROM personas p
INNER JOIN departamentos dept ON p.departamento_residencia_id = dept.id
INNER JOIN ciudades ciudad ON p.ciudad_residencia_id = ciudad.id
ORDER BY dept.nombre, p.apellidos, p.nombres;

-- Vista detallada de personas con toda su información
CREATE OR REPLACE VIEW vista_personas_completa AS
SELECT 
    p.id,
    p.nombres,
    p.apellidos,
    CONCAT(p.nombres, ' ', p.apellidos) AS nombre_completo,
    p.telefono,
    p.direccion,
    p.correo,
    p.tipo_sangre,
    p.fecha_nacimiento,
    p.sexo,
    
    -- Nacimiento
    pais_nac.nombre AS pais_nacimiento,
    dept_nac.nombre AS departamento_nacimiento,
    ciudad_nac.nombre AS ciudad_nacimiento,
    
    -- Residencia
    pais_res.nombre AS pais_residencia,
    dept_res.nombre AS departamento_residencia,
    ciudad_res.nombre AS ciudad_residencia,
    
    -- Padres
    p.nombre_padre,
    p.identificacion_padre,
    p.nombre_madre,
    p.identificacion_madre,
    
    p.fecha_registro
FROM personas p
INNER JOIN paises pais_nac ON p.pais_nacimiento_id = pais_nac.id
INNER JOIN departamentos dept_nac ON p.departamento_nacimiento_id = dept_nac.id
INNER JOIN ciudades ciudad_nac ON p.ciudad_nacimiento_id = ciudad_nac.id
INNER JOIN paises pais_res ON p.pais_residencia_id = pais_res.id
INNER JOIN departamentos dept_res ON p.departamento_residencia_id = dept_res.id
INNER JOIN ciudades ciudad_res ON p.ciudad_residencia_id = ciudad_res.id;
