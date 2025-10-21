# 📁 Estructura del Proyecto

```
MI APP Registraduria/
│
├── 📁 database/                    # Base de Datos MySQL
│   ├── schema.sql                  # Esquema completo de la BD (tablas)
│   ├── views.sql                   # Vistas para reportes
│   └── datos_ejemplo.sql           # Datos de prueba
│
├── 📁 backend/                     # API REST (Node.js + Express)
│   ├── 📁 src/
│   │   ├── 📁 config/
│   │   │   └── database.js         # Configuración MySQL
│   │   ├── 📁 models/
│   │   │   ├── personaModel.js     # CRUD personas
│   │   │   ├── documentoModel.js   # CRUD documentos
│   │   │   ├── catalogoModel.js    # Catálogos (países, etc)
│   │   │   └── reporteModel.js     # Lógica de reportes
│   │   ├── 📁 controllers/
│   │   │   ├── personaController.js
│   │   │   ├── documentoController.js
│   │   │   ├── catalogoController.js
│   │   │   └── reporteController.js
│   │   ├── 📁 routes/
│   │   │   ├── personaRoutes.js
│   │   │   ├── documentoRoutes.js
│   │   │   ├── catalogoRoutes.js
│   │   │   └── reporteRoutes.js
│   │   └── server.js               # Servidor principal
│   ├── package.json
│   ├── .env                        # Variables de entorno
│   ├── .env.example
│   └── .gitignore
│
├── 📁 frontend/                    # Interfaz Web (React + Vite)
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Header.jsx          # Encabezado
│   │   │   └── Navigation.jsx      # Menú de navegación
│   │   ├── 📁 pages/
│   │   │   ├── Home.jsx            # Dashboard principal
│   │   │   ├── RegistroPersona.jsx # Formulario de registro
│   │   │   ├── ConsultaPersona.jsx # Búsqueda y consulta
│   │   │   ├── ReporteUsuarios.jsx # Reporte de usuarios
│   │   │   └── ReporteDepartamental.jsx
│   │   ├── 📁 services/
│   │   │   ├── api.js              # Cliente Axios
│   │   │   └── services.js         # Funciones API
│   │   ├── App.jsx                 # Componente principal
│   │   ├── App.css                 # Estilos globales
│   │   └── main.jsx                # Punto de entrada
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── 📄 README.md                    # Documentación principal
├── 📄 INICIO_RAPIDO.md            # Guía rápida de inicio
├── 📄 API_DOCUMENTATION.md        # Documentación de la API
└── 📄 .gitignore                  # Archivos ignorados por Git
```

## 🗄️ Diagrama de Base de Datos

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   paises    │────┐    │     personas     │    ┌────│   ciudades  │
│             │    │    │                  │    │    │             │
│ • id        │    │    │ • id             │    │    │ • id        │
│ • nombre    │    │    │ • nombres        │    │    │ • nombre    │
│ • codigo    │    │    │ • apellidos      │    │    │ • dept_id   │
└─────────────┘    │    │ • telefono       │    │    └─────────────┘
                   │    │ • direccion      │    │            ▲
┌─────────────┐    │    │ • correo         │    │            │
│departamentos│────┼────│ • tipo_sangre    │────┤            │
│             │    │    │ • fecha_nac      │    │            │
│ • id        │    │    │ • sexo           │    │    ┌───────┴────────┐
│ • nombre    │    │    │ • pais_nac_id    │────┘    │ tipos_documento│
│ • pais_id   │────┘    │ • dept_nac_id    │         │                │
└─────────────┘         │ • ciudad_nac_id  │         │ • id           │
                        │ • pais_res_id    │         │ • nombre       │
                        │ • dept_res_id    │         │ • codigo       │
                        │ • ciudad_res_id  │         └────────┬───────┘
                        │ • nombre_padre   │                  │
                        │ • id_padre       │         ┌────────▼────────┐
                        │ • nombre_madre   │         │ documentos_     │
                        │ • id_madre       │─────────│   personas      │
                        └──────────────────┘         │                 │
                                                     │ • id            │
┌─────────────────┐                                 │ • persona_id    │
│estados_documento│─────────────────────────────────│ • tipo_doc_id   │
│                 │                                 │ • numero_doc ⭐ │
│ • id            │                                 │ • estado_id     │
│ • nombre        │                                 │ • fecha_exp     │
└─────────────────┘                                 │ • fecha_ven     │
                                                    └─────────────────┘

⭐ = Campo único (no puede repetirse)
```

## 🔄 Flujo de Datos

```
┌────────────┐     HTTP      ┌────────────┐    MySQL     ┌──────────┐
│  Frontend  │─────────────→ │   Backend  │─────────────→│  MySQL   │
│   React    │               │   Express  │              │ Database │
│            │←─────────────│            │←─────────────│          │
└────────────┘   JSON       └────────────┘   Resultados └──────────┘
    ↓                             ↓
Vite Server              Node.js Server
Port: 5173                Port: 3000
```

## 📊 Endpoints Principales

### Personas
- `GET    /api/personas`           → Lista todas
- `POST   /api/personas`           → Crea nueva
- `GET    /api/personas/:id`       → Obtiene una
- `PUT    /api/personas/:id`       → Actualiza
- `DELETE /api/personas/:id`       → Elimina
- `GET    /api/personas/search`    → Busca

### Documentos
- `POST   /api/documentos`                  → Crea documento
- `GET    /api/documentos/persona/:id`      → Lista por persona
- `GET    /api/documentos/check/:numero`    → Verifica existencia
- `PATCH  /api/documentos/:id/estado`       → Actualiza estado
- `DELETE /api/documentos/:id`              → Elimina

### Catálogos
- `GET /api/catalogos/paises`
- `GET /api/catalogos/departamentos/pais/:id`
- `GET /api/catalogos/ciudades/departamento/:id`
- `GET /api/catalogos/tipos-documento`
- `GET /api/catalogos/estados-documento`

### Reportes
- `GET /api/reportes/usuarios`              → Reporte de usuarios
- `GET /api/reportes/departamental`         → Reporte departamental
- `GET /api/reportes/estadisticas`          → Estadísticas generales

## 🎨 Páginas del Frontend

1. **Home** (`/`)
   - Dashboard con estadísticas
   - Distribución por sexo
   - Top departamentos
   - Documentos por tipo

2. **Registro** (`/registro`)
   - Formulario completo de persona
   - Ubicaciones dependientes
   - Múltiples documentos
   - Validación en tiempo real

3. **Consulta** (`/consulta`)
   - Búsqueda de personas
   - Vista detallada
   - Listado de documentos

4. **Reporte Usuarios** (`/reportes/usuarios`)
   - País, ciudad, nombre, documento
   - Filtros dinámicos
   - Exportación a CSV

5. **Reporte Departamental** (`/reportes/departamental`)
   - Agrupación por departamento
   - Filtro por sexo
   - Resumen estadístico

## 🔒 Validaciones Implementadas

### Backend
- ✅ express-validator para datos
- ✅ Documento único en sistema
- ✅ Integridad referencial
- ✅ Validación de fechas
- ✅ Validación de relaciones

### Frontend
- ✅ Campos obligatorios
- ✅ Formato de correo
- ✅ Selectores dependientes
- ✅ Validación de números
- ✅ Mensajes de error claros

## 🚀 Tecnologías

### Backend
- Node.js 18+
- Express.js 4
- MySQL2 (Promise)
- express-validator
- dotenv
- cors

### Frontend
- React 18
- Vite 5
- React Router DOM 6
- Axios
- CSS3 (Variables CSS)

### Base de Datos
- MySQL 8.0
- InnoDB Engine
- UTF-8 Character Set
- Vistas materializadas
