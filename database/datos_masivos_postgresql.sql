-- Inserción masiva de datos para pruebas (200 personas)
-- Usa una secuencia para números de documento únicos y un DO block para generar datos aleatorios

-- Crear secuencia única para documentos
CREATE SEQUENCE IF NOT EXISTS doc_seq START 1000000;

-- Asegurar que existan algunos valores base (no duplicar si ya existen)
INSERT INTO paises (nombre, codigo_iso) VALUES
('Uruguay','URY') ON CONFLICT (nombre) DO NOTHING;

-- Inserciones seguras para departamentos y ciudades (se asume que paises y departamentos ya existen)
INSERT INTO departamentos (nombre, pais_id, codigo) SELECT 'ExampleDept', id, 'X01' FROM paises WHERE nombre='Uruguay' ON CONFLICT (nombre, pais_id) DO NOTHING;
INSERT INTO ciudades (nombre, departamento_id, codigo) SELECT 'ExampleCity', d.id, 'X0101' FROM departamentos d JOIN paises p ON d.pais_id = p.id WHERE p.nombre='Uruguay' AND d.nombre='ExampleDept' ON CONFLICT (nombre, departamento_id) DO NOTHING;

-- Bloque PL/pgSQL para generar 200 personas y documentos asociados
DO $$
DECLARE
    first_names TEXT[] := ARRAY[
        'Juan','María','Carlos','Ana','Luis','Laura','Pedro','Lucía','Miguel','Sofía',
        'Diego','Valentina','Andrés','Isabella','Jorge','Camila','Ander','Daniela','Óscar','Paula',
        'Samuel','Elena','Fernando','Adriana','Ricardo','Juliana','Martín','Natalia','Héctor','Gabriela'
    ];
    last_names TEXT[] := ARRAY[
        'González','Rodríguez','García','Martínez','López','Pérez','Sánchez','Ramírez','Vargas','Castro',
        'Torres','Ramos','Molina','Cruz','Ortiz','Silva','Flores','Herrera','Gutiérrez','Díaz'
    ];
    blood_types TEXT[] := ARRAY['A+','A-','B+','B-','AB+','AB-','O+','O-'];
    sexes TEXT[] := ARRAY['Masculino','Femenino'];

    paises INT[] := (SELECT array_agg(id) FROM paises);
    departamentos INT[] := (SELECT array_agg(id) FROM departamentos);
    ciudades INT[] := (SELECT array_agg(id) FROM ciudades);
    tipos INT[] := (SELECT array_agg(id) FROM tipos_documento);
    estados INT[] := (SELECT array_agg(id) FROM estados_documento);

    i INT;
    pid INT;
    fn TEXT;
    ln TEXT;
    telefono TEXT;
    direccion TEXT;
    correo TEXT;
    t_sangre TEXT;
    fecha_nac DATE;
    sexo TEXT;
    pais_nac INT;
    depto_nac INT;
    ciudad_nac INT;
    pais_res INT;
    depto_res INT;
    ciudad_res INT;
    nombre_padre TEXT;
    identificacion_padre TEXT;
    nombre_madre TEXT;
    identificacion_madre TEXT;
    ndocs INT;
    numdoc TEXT;
    exp_date DATE;
    venc_date DATE;
BEGIN
    IF paises IS NULL OR array_length(paises,1) IS NULL THEN
        RAISE EXCEPTION 'No hay datos en la tabla paises. Ejecuta schema_postgresql.sql primero.';
    END IF;

    IF departamentos IS NULL OR array_length(departamentos,1) IS NULL THEN
        RAISE EXCEPTION 'No hay datos en la tabla departamentos. Ejecuta schema_postgresql.sql primero.';
    END IF;

    IF ciudades IS NULL OR array_length(ciudades,1) IS NULL THEN
        RAISE EXCEPTION 'No hay datos en la tabla ciudades. Ejecuta schema_postgresql.sql primero.';
    END IF;

    IF tipos IS NULL OR array_length(tipos,1) IS NULL THEN
        RAISE EXCEPTION 'No hay datos en la tabla tipos_documento. Ejecuta schema_postgresql.sql primero.';
    END IF;

    IF estados IS NULL OR array_length(estados,1) IS NULL THEN
        RAISE EXCEPTION 'No hay datos en la tabla estados_documento. Ejecuta schema_postgresql.sql primero.';
    END IF;

    FOR i IN 1..200 LOOP
        fn := first_names[(floor(random()*array_length(first_names,1)) + 1)::int];
        ln := last_names[(floor(random()*array_length(last_names,1)) + 1)::int] || ' ' || last_names[(floor(random()*array_length(last_names,1)) + 1)::int];

        telefono := '3' || (100000000 + (trunc(random()*900000000))::int)::text; -- teléfono tipo móvil colombiano
        direccion := (trunc(random()*9999))::text || ' Calle ' || (trunc(random()*200))::text;
        correo := lower(fn || '.' || split_part(ln,' ',1) || i::text) || '@example.test';
        t_sangre := blood_types[(floor(random()*array_length(blood_types,1)) + 1)::int];
        fecha_nac := (date '1950-01-01' + (trunc(random() * 20000))::int); -- entre 1950 y ~2004
        sexo := sexes[(floor(random()*array_length(sexes,1)) + 1)::int];

        pais_nac := paises[(floor(random()*array_length(paises,1)) + 1)::int];
        depto_nac := departamentos[(floor(random()*array_length(departamentos,1)) + 1)::int];
        ciudad_nac := ciudades[(floor(random()*array_length(ciudades,1)) + 1)::int];

        pais_res := paises[(floor(random()*array_length(paises,1)) + 1)::int];
        depto_res := departamentos[(floor(random()*array_length(departamentos,1)) + 1)::int];
        ciudad_res := ciudades[(floor(random()*array_length(ciudades,1)) + 1)::int];

        nombre_padre := first_names[(floor(random()*array_length(first_names,1)) + 1)::int] || ' ' || last_names[(floor(random()*array_length(last_names,1)) + 1)::int];
        identificacion_padre := (100000000 + (trunc(random()*900000000))::int)::text;
        nombre_madre := first_names[(floor(random()*array_length(first_names,1)) + 1)::int] || ' ' || last_names[(floor(random()*array_length(last_names,1)) + 1)::int];
        identificacion_madre := (100000000 + (trunc(random()*900000000))::int)::text;

        -- Insert persona
        INSERT INTO personas (
            nombres, apellidos, telefono, direccion, correo, tipo_sangre, fecha_nacimiento, sexo,
            pais_nacimiento_id, departamento_nacimiento_id, ciudad_nacimiento_id,
            pais_residencia_id, departamento_residencia_id, ciudad_residencia_id,
            nombre_padre, identificacion_padre, nombre_madre, identificacion_madre
        ) VALUES (
            fn, ln, telefono, direccion, correo, t_sangre, fecha_nac, sexo,
            pais_nac, depto_nac, ciudad_nac,
            pais_res, depto_res, ciudad_res,
            nombre_padre, identificacion_padre, nombre_madre, identificacion_madre
        ) RETURNING id INTO pid;

        -- Insertar 1 o 2 documentos por persona
        ndocs := 1 + (trunc(random()*2))::int; -- 1 o 2
        FOR n IN 1..ndocs LOOP
            numdoc := 'DOC' || nextval('doc_seq')::text;
            exp_date := (date '2010-01-01' + (trunc(random() * 4000))::int);
            venc_date := exp_date + ((365 * (5 + (trunc(random()*10))::int)) || ' days')::interval;

            INSERT INTO documentos_personas (
                persona_id, tipo_documento_id, numero_documento, estado_id, fecha_expedicion, fecha_vencimiento
            ) VALUES (
                pid, tipos[(floor(random()*array_length(tipos,1)) + 1)::int], numdoc, estados[(floor(random()*array_length(estados,1)) + 1)::int], exp_date, venc_date
            );
        END LOOP;
    END LOOP;

    RAISE NOTICE 'Inserción masiva completada: 200 personas con documentos creados.';
END
$$;

-- FIN
