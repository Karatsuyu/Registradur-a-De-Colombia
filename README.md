# Sistema de Registraduría Nacional de Colombia

Sistema completo de gestión de personas y documentos de identidad para la Registraduría Nacional de Colombia.

## 📋 Características

- ✅ Registro de personas con datos completos
- ✅ Gestión de múltiples tipos de documentos de identidad
- ✅ Control de lugares de nacimiento y residencia
- ✅ Información de padres
- ✅ Reportes:
  - Reporte de Usuarios (país, ciudad, nombre, tipo documento, número)
  - Reporte Departamental (departamento, nombre, sexo)
- ✅ Estadísticas y visualización de datos
- ✅ Exportación de reportes a CSV

## 🗂️ Tipos de Documentos Soportados

1. Número Único de Identidad (NUI)
2. Pasaporte
3. Número Único de Extranjería (NUE)
4. Tarjeta Andina
5. Permiso Especial de Residencia (PER)

## 🏗️ Arquitectura del Sistema

```
MI APP Registraduria/
├── database/           # Scripts SQL
│   ├── schema.sql     # Estructura de la base de datos
│   └── views.sql      # Vistas para reportes
├── backend/           # API REST Node.js + Express
│   ├── src/
│   │   ├── config/    # Configuración BD
│   │   ├── models/    # Modelos de datos
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
└── frontend/          # React + Vite
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── App.jsx
    └── package.json
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ y npm
- MySQL 8.0+
- Git

### 1. Configurar la Base de Datos

```bash
# Conectarse a MySQL
mysql -u root -p

# Crear la base de datos ejecutando el script
source database/schema.sql

# Crear las vistas
source database/views.sql
```

### 2. Configurar el Backend

```bash
cd backend

# Instalar dependencias
npm install

# Copiar el archivo de configuración
copy .env.example .env

# Editar .env con tus credenciales de MySQL
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=tu_password
# DB_NAME=registraduria_nacional
# DB_PORT=3306
# PORT=3000

# Iniciar el servidor
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

### 3. Configurar el Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar la aplicación
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📡 API Endpoints

### Personas
- `GET /api/personas` - Obtener todas las personas
- `POST /api/personas` - Crear una persona
- `GET /api/personas/:id` - Obtener persona por ID
- `PUT /api/personas/:id` - Actualizar persona
- `DELETE /api/personas/:id` - Eliminar persona
- `GET /api/personas/search?q=` - Buscar personas

### Documentos
- `POST /api/documentos` - Crear documento
- `GET /api/documentos/persona/:id` - Obtener documentos de una persona
- `GET /api/documentos/check/:numero` - Verificar si un documento existe
- `PATCH /api/documentos/:id/estado` - Actualizar estado
- `DELETE /api/documentos/:id` - Eliminar documento

### Catálogos
- `GET /api/catalogos/paises` - Obtener países
- `GET /api/catalogos/departamentos/pais/:paisId` - Departamentos por país
- `GET /api/catalogos/ciudades/departamento/:deptId` - Ciudades por departamento
- `GET /api/catalogos/tipos-documento` - Tipos de documento
- `GET /api/catalogos/estados-documento` - Estados de documento

### Reportes
- `GET /api/reportes/usuarios` - Reporte de usuarios
- `GET /api/reportes/departamental` - Reporte departamental
- `GET /api/reportes/estadisticas` - Estadísticas generales

## 💾 Modelo de Base de Datos

### Tablas Principales

- **paises**: Países disponibles
- **departamentos**: Departamentos por país
- **ciudades**: Ciudades por departamento
- **tipos_documento**: Tipos de documentos de identidad
- **estados_documento**: Estados (Activo, Vencido, etc.)
- **personas**: Información completa de personas
- **documentos_personas**: Documentos asociados a personas

### Características Importantes

- ✅ El número de documento es **único** en todo el sistema
- ✅ Una persona puede tener **múltiples documentos**
- ✅ Integridad referencial con claves foráneas
- ✅ Cascada en eliminación de documentos al eliminar persona

## 🎨 Funcionalidades del Frontend

### Pantallas Disponibles

1. **Inicio**: Dashboard con estadísticas generales
2. **Registrar Persona**: Formulario completo de registro
3. **Consultar**: Búsqueda y visualización de personas
4. **Reporte Usuarios**: Listado con filtros y exportación
5. **Reporte Departamental**: Agrupación por departamento

### Características de la Interfaz

- 🎨 Diseño moderno con colores de la bandera de Colombia
- 📱 Responsive (adaptable a móviles)
- ⚡ Navegación rápida con React Router
- 📊 Tablas interactivas
- 📥 Exportación a CSV
- 🔍 Búsqueda y filtros en tiempo real

## 🔒 Validaciones

### Backend
- Validación de datos con express-validator
- Verificación de documentos únicos
- Validación de fechas
- Validación de relaciones (país-departamento-ciudad)

### Frontend
- Campos obligatorios marcados con *
- Validación de formatos de correo
- Validación de fechas
- Selectores dependientes (país → departamento → ciudad)

## 📊 Reportes

### Reporte de Usuarios
Muestra:
- Nombre del país de residencia
- Ciudad de residencia
- Nombre completo de la persona
- Tipo de documento
- Número de documento
- Estado del documento

### Reporte Departamental
Muestra:
- Departamento de residencia
- Nombre completo
- Sexo
- Agrupación y estadísticas por departamento

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- MySQL2
- express-validator
- dotenv
- cors

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- CSS3

### Base de Datos
- MySQL 8.0

## 📝 Notas Importantes

1. Asegúrate de ejecutar los scripts SQL en el orden correcto
2. Configura correctamente las credenciales en el archivo .env
3. El backend debe estar corriendo antes de iniciar el frontend
4. Los puertos por defecto son 3000 (backend) y 5173 (frontend)

## 🐛 Troubleshooting

### Error de conexión a la base de datos
- Verifica que MySQL esté corriendo
- Revisa las credenciales en el archivo .env
- Asegúrate de que la base de datos existe

### Error al registrar persona
- Verifica que todos los campos obligatorios estén llenos
- Asegura que el número de documento no esté duplicado
- Revisa que las ubicaciones existan en la BD

### Frontend no se conecta al backend
- Verifica que el backend esté corriendo
- Revisa la configuración de CORS
- Asegúrate de que las URLs sean correctas

## 👥 Autor

Sistema desarrollado para la Registraduría Nacional de Colombia

## 📄 Licencia

Este proyecto es de uso interno para la Registraduría Nacional de Colombia.

---

**¡Sistema listo para usar! 🚀**

Para cualquier problema o mejora, consulta la documentación o contacta al equipo de desarrollo.
