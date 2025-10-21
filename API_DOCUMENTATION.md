# Documentación de la API REST

## Base URL
```
http://localhost:3000/api
```

## 📋 Índice
1. [Personas](#personas)
2. [Documentos](#documentos)
3. [Catálogos](#catálogos)
4. [Reportes](#reportes)

---

## Personas

### Obtener todas las personas
```http
GET /personas
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre_completo": "Juan Carlos Rodríguez Pérez",
      "nombres": "Juan Carlos",
      "apellidos": "Rodríguez Pérez",
      "telefono": "3001234567",
      "correo": "juan.rodriguez@email.com",
      "fecha_nacimiento": "1990-05-15",
      "sexo": "Masculino",
      "pais_residencia": "Colombia",
      "departamento_residencia": "Bogotá D.C.",
      "ciudad_residencia": "Bogotá"
    }
  ],
  "count": 1
}
```

### Crear una persona
```http
POST /personas
```

**Body (JSON):**
```json
{
  "nombres": "Juan Carlos",
  "apellidos": "Rodríguez Pérez",
  "telefono": "3001234567",
  "direccion": "Calle 100 #15-20",
  "correo": "juan.rodriguez@email.com",
  "tipo_sangre": "O+",
  "fecha_nacimiento": "1990-05-15",
  "sexo": "Masculino",
  "pais_nacimiento_id": 1,
  "departamento_nacimiento_id": 3,
  "ciudad_nacimiento_id": 7,
  "pais_residencia_id": 1,
  "departamento_residencia_id": 3,
  "ciudad_residencia_id": 7,
  "nombre_padre": "Carlos Rodríguez",
  "identificacion_padre": "12345678",
  "nombre_madre": "María Pérez",
  "identificacion_madre": "87654321"
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Persona creada exitosamente",
  "data": {
    "id": 1
  }
}
```

### Obtener persona por ID
```http
GET /personas/:id
```

**Parámetros:**
- `id` (path) - ID de la persona

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre_completo": "Juan Carlos Rodríguez Pérez",
    "nombres": "Juan Carlos",
    "apellidos": "Rodríguez Pérez",
    ...
  }
}
```

### Buscar personas
```http
GET /personas/search?q={término}
```

**Query Parameters:**
- `q` (string, requerido) - Término de búsqueda

**Ejemplo:**
```
GET /personas/search?q=Juan
```

### Actualizar persona
```http
PUT /personas/:id
```

**Body:** Mismo formato que POST

### Eliminar persona
```http
DELETE /personas/:id
```

---

## Documentos

### Crear documento
```http
POST /documentos
```

**Body (JSON):**
```json
{
  "persona_id": 1,
  "tipo_documento_id": 1,
  "numero_documento": "1015789456",
  "estado_id": 1,
  "fecha_expedicion": "2010-05-15",
  "fecha_vencimiento": null,
  "observaciones": "Número Único de Identidad"
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Documento creado exitosamente",
  "data": {
    "id": 1
  }
}
```

**Error (409) - Documento duplicado:**
```json
{
  "success": false,
  "message": "El número de documento ya existe en el sistema"
}
```

### Obtener documentos de una persona
```http
GET /documentos/persona/:personaId
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "persona_id": 1,
      "tipo_documento_id": 1,
      "tipo_documento_nombre": "Número Único de Identidad",
      "tipo_documento_codigo": "NUI",
      "numero_documento": "1015789456",
      "estado_id": 1,
      "estado_nombre": "Activo",
      "fecha_expedicion": "2010-05-15",
      "fecha_vencimiento": null
    }
  ],
  "count": 1
}
```

### Verificar si un documento existe
```http
GET /documentos/check/:numeroDocumento
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "exists": true,
  "data": {
    "id": 1,
    "persona_id": 1
  }
}
```

### Actualizar estado de documento
```http
PATCH /documentos/:id/estado
```

**Body (JSON):**
```json
{
  "estado_id": 2
}
```

### Eliminar documento
```http
DELETE /documentos/:id
```

---

## Catálogos

### Obtener todos los países
```http
GET /catalogos/paises
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Colombia",
      "codigo_iso": "COL"
    }
  ]
}
```

### Obtener departamentos por país
```http
GET /catalogos/departamentos/pais/:paisId
```

**Ejemplo:**
```
GET /catalogos/departamentos/pais/1
```

### Obtener ciudades por departamento
```http
GET /catalogos/ciudades/departamento/:departamentoId
```

**Ejemplo:**
```
GET /catalogos/ciudades/departamento/1
```

### Obtener tipos de documento
```http
GET /catalogos/tipos-documento
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Número Único de Identidad",
      "codigo": "NUI",
      "descripcion": "Documento de identidad nacional para ciudadanos colombianos"
    }
  ]
}
```

### Obtener estados de documento
```http
GET /catalogos/estados-documento
```

### Obtener todas las ubicaciones
```http
GET /catalogos/locations/all
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "paises": [...],
    "departamentos": [...],
    "ciudades": [...]
  }
}
```

---

## Reportes

### Reporte de Usuarios
```http
GET /reportes/usuarios
```

**Query Parameters (opcionales):**
- `pais_residencia` (string) - Filtrar por país
- `ciudad_residencia` (string) - Filtrar por ciudad
- `tipo_documento` (string) - Filtrar por tipo de documento
- `estado_documento` (string) - Filtrar por estado

**Ejemplo:**
```
GET /reportes/usuarios?pais_residencia=Colombia&estado_documento=Activo
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "persona_id": 1,
      "nombre_completo": "Juan Carlos Rodríguez Pérez",
      "pais_residencia": "Colombia",
      "ciudad_residencia": "Bogotá",
      "tipo_documento": "Número Único de Identidad",
      "numero_documento": "1015789456",
      "estado_documento": "Activo",
      "correo": "juan.rodriguez@email.com",
      "telefono": "3001234567"
    }
  ],
  "count": 1,
  "filtros": {
    "pais_residencia": "Colombia",
    "estado_documento": "Activo"
  }
}
```

### Reporte Departamental
```http
GET /reportes/departamental
```

**Query Parameters (opcionales):**
- `departamento_residencia` (string) - Filtrar por departamento
- `sexo` (string) - Filtrar por sexo (Masculino/Femenino)

**Ejemplo:**
```
GET /reportes/departamental?departamento_residencia=Antioquia&sexo=Masculino
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "persona_id": 1,
      "departamento_residencia": "Antioquia",
      "nombre_completo": "María Alejandra González Martínez",
      "sexo": "Femenino",
      "ciudad_residencia": "Medellín",
      "fecha_registro": "2024-01-15T10:30:00.000Z"
    }
  ],
  "count": 1,
  "filtros": {
    "departamento_residencia": "Antioquia"
  }
}
```

### Estadísticas Generales
```http
GET /reportes/estadisticas
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "total_personas": 5,
    "total_documentos": 7,
    "distribucion_sexo": [
      { "sexo": "Masculino", "cantidad": 3 },
      { "sexo": "Femenino", "cantidad": 2 }
    ],
    "top_departamentos": [
      { "departamento": "Bogotá D.C.", "cantidad": 2 },
      { "departamento": "Antioquia", "cantidad": 1 }
    ],
    "documentos_por_tipo": [
      { "tipo_documento": "Número Único de Identidad", "cantidad": 5 },
      { "tipo_documento": "Pasaporte", "cantidad": 2 }
    ]
  }
}
```

---

## Códigos de Estado HTTP

- `200 OK` - Solicitud exitosa
- `201 Created` - Recurso creado exitosamente
- `400 Bad Request` - Datos inválidos o faltantes
- `404 Not Found` - Recurso no encontrado
- `409 Conflict` - Conflicto (ej: documento duplicado)
- `500 Internal Server Error` - Error del servidor

## Formato de Errores

```json
{
  "success": false,
  "message": "Descripción del error",
  "error": "Detalles técnicos (solo en desarrollo)"
}
```

## Validaciones

### Campos Obligatorios para Persona
- nombres
- apellidos
- fecha_nacimiento
- sexo
- pais_nacimiento_id
- departamento_nacimiento_id
- ciudad_nacimiento_id
- pais_residencia_id
- departamento_residencia_id
- ciudad_residencia_id

### Campos Obligatorios para Documento
- persona_id
- tipo_documento_id
- numero_documento
- estado_id

---

## Ejemplos con cURL

### Crear una persona
```bash
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan Carlos",
    "apellidos": "Rodríguez Pérez",
    "fecha_nacimiento": "1990-05-15",
    "sexo": "Masculino",
    "pais_nacimiento_id": 1,
    "departamento_nacimiento_id": 3,
    "ciudad_nacimiento_id": 7,
    "pais_residencia_id": 1,
    "departamento_residencia_id": 3,
    "ciudad_residencia_id": 7
  }'
```

### Obtener reporte de usuarios
```bash
curl http://localhost:3000/api/reportes/usuarios?pais_residencia=Colombia
```

### Buscar personas
```bash
curl "http://localhost:3000/api/personas/search?q=Juan"
```
