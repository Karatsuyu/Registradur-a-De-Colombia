# 🚀 COMO EJECUTAR LA APLICACIÓN (PostgreSQL)

## Requisitos Previos

1. **PostgreSQL** (versión 12 o superior)
   - Descargar desde: https://www.postgresql.org/download/windows/
   - Durante la instalación, anota la contraseña que configures para el usuario `postgres`

2. **Node.js** (versión 18 o superior)
   - Ya lo tienes instalado: v22.19.0 ✅

3. **npm** (viene con Node.js)
   - Ya lo tienes instalado: 10.9.3 ✅

---

## 📋 PASOS PARA EJECUTAR

### 1️⃣ Instalar PostgreSQL

Si aún no tienes PostgreSQL instalado:

1. Descarga PostgreSQL desde: https://www.postgresql.org/download/windows/
2. Ejecuta el instalador
3. Configura una contraseña para el usuario `postgres` (recomendado: `postgres`)
4. Deja el puerto por defecto: `5432`
5. Completa la instalación

### 2️⃣ Crear la Base de Datos

1. **Haz doble clic en:**
   ```
   1-crear-base-datos-postgresql.bat
   ```

2. **Ingresa la contraseña** del usuario `postgres` cuando te lo solicite

3. El script creará:
   - La base de datos `registraduria_nacional`
   - Todas las tablas (personas, documentos, países, departamentos, etc.)
   - Las vistas para los reportes
   - Datos de ejemplo (5 personas de prueba)

### 3️⃣ Verificar archivo .env del Backend

1. Abre el archivo `backend\.env`
2. Verifica que tenga estos valores:
   ```env
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_NAME=registraduria_nacional
   DB_PORT=5432
   PORT=3000
   ```
3. Si tu contraseña de PostgreSQL es diferente, cámbiala en `DB_PASSWORD`

### 4️⃣ Iniciar el Backend (Puerto 3000)

1. **Haz doble clic en:**
   ```
   2-iniciar-backend.bat
   ```

2. Deberías ver:
   ```
   ✅ Conexión exitosa a la base de datos PostgreSQL
   🚀 Servidor corriendo en http://localhost:3000
   ```

3. **⚠️ MANTÉN ESTA VENTANA ABIERTA** mientras uses la aplicación

### 5️⃣ Iniciar el Frontend (Puerto 5173)

1. **Haz doble clic en:**
   ```
   3-iniciar-frontend.bat
   ```

2. Deberías ver:
   ```
   VITE ready in XXX ms
   ➜  Local:   http://localhost:5173/
   ```

3. **Abre tu navegador** en: http://localhost:5173

---

## 🎯 USAR LA APLICACIÓN

### Página Principal (Home)
- Información general del sistema
- Estadísticas de registros

### Registro de Persona
1. Completa todos los campos obligatorios (*)
2. Selecciona el tipo de documento
3. Ingresa el número de documento (debe ser único)
4. Completa los datos personales
5. Haz clic en "Registrar Persona"

### Consulta de Persona
1. Selecciona el tipo de documento
2. Ingresa el número de documento
3. Haz clic en "Consultar"
4. Verás todos los datos de la persona y sus documentos

### Reporte de Usuarios
- Lista todas las personas registradas
- Filtros por: país, ciudad, tipo de documento
- Exportable a Excel/PDF

### Reporte Departamental
- Agrupa personas por departamento
- Filtros por: departamento, sexo
- Muestra estadísticas por región

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### ❌ Error: "psql: error: no se pudo conectar"

**Problema:** PostgreSQL no está instalado o no está corriendo

**Solución:**
1. Verifica que PostgreSQL esté instalado
2. Abre "Servicios" de Windows (Win + R → `services.msc`)
3. Busca "postgresql-x64-XX"
4. Haz clic derecho → Iniciar

### ❌ Error: "password authentication failed"

**Problema:** La contraseña de PostgreSQL es incorrecta

**Solución:**
1. Abre `backend\.env`
2. Cambia el valor de `DB_PASSWORD` por tu contraseña de PostgreSQL
3. Guarda el archivo
4. Reinicia el backend

### ❌ Error: "database registraduria_nacional does not exist"

**Problema:** No se ha creado la base de datos

**Solución:**
1. Ejecuta nuevamente: `1-crear-base-datos-postgresql.bat`
2. Ingresa la contraseña correcta cuando te lo solicite

### ❌ Error: "Network Error" en el frontend

**Problema:** El backend no está corriendo

**Solución:**
1. Verifica que la ventana de `2-iniciar-backend.bat` esté abierta
2. Verifica que veas el mensaje: "✅ Conexión exitosa a la base de datos PostgreSQL"
3. Verifica que el backend esté en http://localhost:3000

### ❌ Error: "EADDRINUSE: address already in use"

**Problema:** Ya hay algo corriendo en el puerto 3000 o 5173

**Solución para puerto 3000 (Backend):**
```powershell
# Encontrar proceso en puerto 3000
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número que aparece)
taskkill /PID [PID] /F
```

**Solución para puerto 5173 (Frontend):**
```powershell
# Encontrar proceso en puerto 5173
netstat -ano | findstr :5173

# Matar el proceso
taskkill /PID [PID] /F
```

### ❌ Error: "Cannot find module 'pg'"

**Problema:** Falta instalar las dependencias de PostgreSQL

**Solución:**
```powershell
cd backend
npm install
```

---

## 📊 DATOS DE EJEMPLO

La base de datos incluye 5 personas de prueba:

| Nombre | Documento | Tipo |
|--------|-----------|------|
| Juan Pérez | 1234567890 | NUI |
| María García | 9876543210 | NUI |
| Carlos López | AB123456 | Passport |
| Ana Martínez | CD789012 | NUE |
| Pedro Rodríguez | 5555555555 | NUI |

Puedes usar estos datos para probar la consulta de personas.

---

## 🔄 REINICIAR LA BASE DE DATOS

Si necesitas borrar todos los datos y empezar de cero:

1. **Eliminar la base de datos:**
   ```powershell
   psql -U postgres -c "DROP DATABASE IF EXISTS registraduria_nacional;"
   ```

2. **Volver a crearla:**
   ```
   1-crear-base-datos-postgresql.bat
   ```

---

## 📝 NOTAS IMPORTANTES

1. **Siempre ejecuta los scripts EN ORDEN:**
   - Primero: `1-crear-base-datos-postgresql.bat`
   - Segundo: `2-iniciar-backend.bat`
   - Tercero: `3-iniciar-frontend.bat`

2. **Mantén las ventanas abiertas:**
   - Backend y Frontend deben estar corriendo simultáneamente
   - No cierres las ventanas de terminal

3. **Para detener los servidores:**
   - Presiona `Ctrl + C` en cada ventana
   - O simplemente cierra las ventanas

4. **Puerto del Backend:** http://localhost:3000
5. **Puerto del Frontend:** http://localhost:5173

---

## 🎓 VENTAJAS DE POSTGRESQL

✅ **Mejor rendimiento** con grandes volúmenes de datos
✅ **Funciones avanzadas** (JSON nativo, ventanas, CTEs)
✅ **Open Source** y gratuito
✅ **ACID compliant** (transacciones más seguras)
✅ **Mejor concurrencia** con MVCC
✅ **Extensible** con funciones personalizadas

---

## 📞 SOPORTE

Si tienes problemas:

1. Revisa la sección "Solución de Problemas" arriba
2. Consulta el archivo `MIGRACION_POSTGRESQL.md`
3. Verifica los logs en la ventana del backend

---

**¡Listo! Tu aplicación está corriendo con PostgreSQL** 🎉
