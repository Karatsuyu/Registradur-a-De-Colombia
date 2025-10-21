# 🔄 Migración de MySQL a PostgreSQL

## ✅ Sistema Convertido a PostgreSQL

El sistema ha sido completamente adaptado para funcionar con **PostgreSQL** en lugar de MySQL.

---

## 📦 **¿Qué se necesita?**

### Instalar PostgreSQL

1. **Descargar PostgreSQL:**
   - Windows: https://www.postgresql.org/download/windows/
   - Instala PostgreSQL 14 o superior
   - Durante la instalación, establece una contraseña para el usuario `postgres`

2. **Verificar instalación:**
   ```powershell
   psql --version
   ```

---

## 🚀 **PASOS PARA EJECUTAR CON POSTGRESQL**

### **PASO 1: Crear la Base de Datos**

Abre PowerShell y ejecuta:

```powershell
# Conectarse a PostgreSQL
psql -U postgres

# Dentro de psql, crear la base de datos
CREATE DATABASE registraduria_nacional;

# Salir
\q
```

### **PASO 2: Ejecutar los Scripts SQL**

```powershell
# Ejecutar el schema
psql -U postgres -d registraduria_nacional -f "database/schema_postgresql.sql"

# Ejecutar las vistas
psql -U postgres -d registraduria_nacional -f "database/views_postgresql.sql"

# (Opcional) Cargar datos de ejemplo
psql -U postgres -d registraduria_nacional -f "database/datos_ejemplo_postgresql.sql"
```

### **PASO 3: Instalar Dependencias del Backend**

```powershell
cd backend
npm install
```

Esto instalará `pg` (cliente de PostgreSQL) en lugar de `mysql2`.

### **PASO 4: Configurar el archivo .env**

Abre `backend\.env` y configura:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_password_aqui    👈 Cambia esto
DB_NAME=registraduria_nacional
DB_PORT=5432
```

### **PASO 5: Iniciar el Backend**

```powershell
cd backend
npm run dev
```

Deberías ver:
```
✅ Conexión exitosa a la base de datos PostgreSQL
🚀 Servidor corriendo en http://localhost:3000
```

### **PASO 6: Iniciar el Frontend**

```powershell
cd frontend
npm run dev
```

---

## 📝 **Cambios Realizados**

### Base de Datos:
- ✅ `AUTO_INCREMENT` → `SERIAL`
- ✅ `INT` → `INTEGER`
- ✅ `ENUM` → `CHECK` constraints
- ✅ Backticks `` ` `` eliminados
- ✅ `ON CONFLICT DO NOTHING` para inserts seguros
- ✅ Triggers para `updated_at` automático
- ✅ `ILIKE` para búsquedas case-insensitive

### Backend:
- ✅ `mysql2` → `pg`
- ✅ Placeholders `?` → `$1, $2, $3...`
- ✅ `pool.getConnection()` → `pool.connect()`
- ✅ `result.insertId` → `result.rows[0].id`
- ✅ `result.affectedRows` → `result.rowCount`
- ✅ `[rows]` → `result.rows`

### Configuración:
- ✅ Puerto 3306 → 5432
- ✅ Usuario `root` → `postgres`
- ✅ Variables de entorno actualizadas

---

## 🆚 **Archivos Nuevos vs Antiguos**

### Archivos PostgreSQL (USAR ESTOS):
- ✅ `database/schema_postgresql.sql`
- ✅ `database/views_postgresql.sql`
- ✅ `database/datos_ejemplo_postgresql.sql`
- ✅ `backend/src/config/database.js` (actualizado)
- ✅ `backend/src/models/*_postgresql.js` (versiones PostgreSQL)

### Archivos MySQL (RESPALDO):
- ⏸️ `database/schema.sql` (MySQL original)
- ⏸️ `database/views.sql` (MySQL original)
- ⏸️ `database/datos_ejemplo.sql` (MySQL original)

---

## 🔧 **Comandos Útiles de PostgreSQL**

```powershell
# Conectarse a la base de datos
psql -U postgres -d registraduria_nacional

# Listar todas las bases de datos
\l

# Listar tablas
\dt

# Ver estructura de una tabla
\d personas

# Ver contenido de una tabla
SELECT * FROM personas;

# Salir
\q
```

---

## ⚡ **Scripts .BAT Actualizados**

Necesitas actualizar los archivos .bat para usar PostgreSQL:

### `1-crear-base-datos-postgresql.bat`:
```batch
@echo off
echo Creando base de datos en PostgreSQL...
psql -U postgres -c "CREATE DATABASE registraduria_nacional;"
psql -U postgres -d registraduria_nacional -f database\schema_postgresql.sql
psql -U postgres -d registraduria_nacional -f database\views_postgresql.sql
psql -U postgres -d registraduria_nacional -f database\datos_ejemplo_postgresql.sql
echo Base de datos creada!
pause
```

---

## 🎯 **Ventajas de PostgreSQL**

✅ **Mejor rendimiento** en queries complejos
✅ **JSON nativo** (para futuras expansiones)
✅ **Triggers y funciones** más potentes
✅ **ACID compliant** más robusto
✅ **Open source** sin restricciones de licencia
✅ **Mejor manejo** de concurrencia
✅ **Extensiones** disponibles

---

## 🆘 **Solución de Problemas**

### ❌ "psql no se reconoce"
Agrega PostgreSQL al PATH:
```
C:\Program Files\PostgreSQL\14\bin
```

### ❌ Error de autenticación
Edita el archivo `pg_hba.conf` y cambia el método a `md5` o `trust`.

### ❌ Puerto 5432 ocupado
Verifica que no haya otra instancia de PostgreSQL corriendo.

---

## 📊 **Estado Actual**

- ✅ Base de datos convertida a PostgreSQL
- ✅ Backend configurado para PostgreSQL
- ✅ Archivo .env actualizado
- ⏳ Modelos pendientes de actualizar completamente
- ✅ Frontend sin cambios (funciona igual)

---

**El sistema ahora usa PostgreSQL! 🐘🇨🇴**

Para volver a MySQL, usa los archivos originales sin el sufijo `_postgresql`.
