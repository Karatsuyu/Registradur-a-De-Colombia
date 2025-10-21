-- Base de datos para la Registraduría Nacional de Colombia
-- Sistema de gestión de personas y documentos de identidad
-- PostgreSQL Version

-- Crear la base de datos (ejecutar como superusuario postgres)
-- CREATE DATABASE registraduria_nacional;
-- \c registraduria_nacional;

-- Eliminar tablas si existen (para desarrollo)
DROP TABLE IF EXISTS documentos_personas CASCADE;
DROP TABLE IF EXISTS personas CASCADE;
DROP TABLE IF EXISTS ciudades CASCADE;
DROP TABLE IF EXISTS departamentos CASCADE;
DROP TABLE IF EXISTS paises CASCADE;
DROP TABLE IF EXISTS tipos_documento CASCADE;
DROP TABLE IF EXISTS estados_documento CASCADE;

-- Tabla de países
CREATE TABLE paises (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    codigo_iso VARCHAR(3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de departamentos
CREATE TABLE departamentos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    pais_id INTEGER NOT NULL,
    codigo VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pais_id) REFERENCES paises(id),
    UNIQUE (nombre, pais_id)
);

-- Tabla de ciudades
CREATE TABLE ciudades (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    departamento_id INTEGER NOT NULL,
    codigo VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id),
    UNIQUE (nombre, departamento_id)
);

-- Tabla de tipos de documento
CREATE TABLE tipos_documento (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de estados de documento
CREATE TABLE estados_documento (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla principal de personas
CREATE TABLE personas (
    id SERIAL PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    direccion VARCHAR(255),
    correo VARCHAR(100),
    tipo_sangre VARCHAR(5) CHECK (tipo_sangre IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    fecha_nacimiento DATE NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sexo VARCHAR(10) CHECK (sexo IN ('Masculino', 'Femenino')) NOT NULL,
    
    -- Lugar de nacimiento
    pais_nacimiento_id INTEGER NOT NULL,
    departamento_nacimiento_id INTEGER NOT NULL,
    ciudad_nacimiento_id INTEGER NOT NULL,
    
    -- Lugar de residencia
    pais_residencia_id INTEGER NOT NULL,
    departamento_residencia_id INTEGER NOT NULL,
    ciudad_residencia_id INTEGER NOT NULL,
    
    -- Información de padres
    nombre_padre VARCHAR(200),
    identificacion_padre VARCHAR(50),
    nombre_madre VARCHAR(200),
    identificacion_madre VARCHAR(50),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (pais_nacimiento_id) REFERENCES paises(id),
    FOREIGN KEY (departamento_nacimiento_id) REFERENCES departamentos(id),
    FOREIGN KEY (ciudad_nacimiento_id) REFERENCES ciudades(id),
    FOREIGN KEY (pais_residencia_id) REFERENCES paises(id),
    FOREIGN KEY (departamento_residencia_id) REFERENCES departamentos(id),
    FOREIGN KEY (ciudad_residencia_id) REFERENCES ciudades(id)
);

-- Crear índices para optimizar búsquedas
CREATE INDEX idx_personas_nombres ON personas(nombres);
CREATE INDEX idx_personas_apellidos ON personas(apellidos);
CREATE INDEX idx_personas_fecha_nacimiento ON personas(fecha_nacimiento);

-- Tabla de documentos de personas (una persona puede tener múltiples documentos)
CREATE TABLE documentos_personas (
    id SERIAL PRIMARY KEY,
    persona_id INTEGER NOT NULL,
    tipo_documento_id INTEGER NOT NULL,
    numero_documento VARCHAR(50) NOT NULL UNIQUE, -- El número debe ser único
    estado_id INTEGER NOT NULL,
    fecha_expedicion DATE,
    fecha_vencimiento DATE,
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (persona_id) REFERENCES personas(id) ON DELETE CASCADE,
    FOREIGN KEY (tipo_documento_id) REFERENCES tipos_documento(id),
    FOREIGN KEY (estado_id) REFERENCES estados_documento(id)
);

-- Crear índices para documentos
CREATE INDEX idx_documentos_numero ON documentos_personas(numero_documento);
CREATE INDEX idx_documentos_persona_tipo ON documentos_personas(persona_id, tipo_documento_id);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para personas
CREATE TRIGGER update_personas_updated_at
    BEFORE UPDATE ON personas
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger para documentos_personas
CREATE TRIGGER update_documentos_personas_updated_at
    BEFORE UPDATE ON documentos_personas
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Inserción de datos iniciales

-- Tipos de documento
INSERT INTO tipos_documento (nombre, codigo, descripcion) VALUES
('Número Único de Identidad', 'NUI', 'Documento de identidad nacional para ciudadanos colombianos'),
('Pasaporte', 'PAS', 'Documento de viaje internacional'),
('Número Único de Extranjería', 'NUE', 'Documento de identidad para extranjeros residentes'),
('Tarjeta Andina', 'TA', 'Documento migratorio andino'),
('Permiso Especial de Residencia', 'PER', 'Permiso temporal de residencia');

-- Estados de documento
INSERT INTO estados_documento (nombre, descripcion) VALUES
('Activo', 'Documento válido y en uso'),
('Vencido', 'Documento caducado'),
('Suspendido', 'Documento temporalmente inactivo'),
('Cancelado', 'Documento cancelado definitivamente'),
('En trámite', 'Documento en proceso de expedición');

-- Países (algunos ejemplos)
INSERT INTO paises (nombre, codigo_iso) VALUES
('Colombia', 'COL'),
('Venezuela', 'VEN'),
('Ecuador', 'ECU'),
('Perú', 'PER'),
('Brasil', 'BRA'),
('Argentina', 'ARG'),
('Chile', 'CHL'),
('México', 'MEX'),
('Estados Unidos', 'USA'),
('España', 'ESP');

-- Departamentos de Colombia
INSERT INTO departamentos (nombre, pais_id, codigo) VALUES
('Antioquia', 1, '05'),
('Atlántico', 1, '08'),
('Bogotá D.C.', 1, '11'),
('Bolívar', 1, '13'),
('Boyacá', 1, '15'),
('Caldas', 1, '17'),
('Caquetá', 1, '18'),
('Cauca', 1, '19'),
('Cesar', 1, '20'),
('Córdoba', 1, '23'),
('Cundinamarca', 1, '25'),
('Chocó', 1, '27'),
('Huila', 1, '41'),
('La Guajira', 1, '44'),
('Magdalena', 1, '47'),
('Meta', 1, '50'),
('Nariño', 1, '52'),
('Norte de Santander', 1, '54'),
('Quindío', 1, '63'),
('Risaralda', 1, '66'),
('Santander', 1, '68'),
('Sucre', 1, '70'),
('Tolima', 1, '73'),
('Valle del Cauca', 1, '76'),
('Arauca', 1, '81'),
('Casanare', 1, '85'),
('Putumayo', 1, '86'),
('San Andrés', 1, '88'),
('Amazonas', 1, '91'),
('Guainía', 1, '94'),
('Guaviare', 1, '95'),
('Vaupés', 1, '97'),
('Vichada', 1, '99');

-- Ciudades principales de Colombia
INSERT INTO ciudades (nombre, departamento_id, codigo) VALUES
-- Antioquia
('Medellín', 1, '05001'),
('Envigado', 1, '05266'),
('Itagüí', 1, '05360'),
('Bello', 1, '05088'),
-- Atlántico
('Barranquilla', 2, '08001'),
('Soledad', 2, '08758'),
-- Bogotá D.C.
('Bogotá', 3, '11001'),
-- Bolívar
('Cartagena', 4, '13001'),
-- Valle del Cauca
('Cali', 24, '76001'),
('Palmira', 24, '76520'),
('Buenaventura', 24, '76109'),
-- Santander
('Bucaramanga', 21, '68001'),
('Floridablanca', 21, '68276'),
-- Cundinamarca
('Soacha', 11, '25754'),
('Chía', 11, '25175'),
('Zipaquirá', 11, '25899');
