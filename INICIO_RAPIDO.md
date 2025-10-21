# Guía de Inicio Rápido

## 🚀 Pasos para ejecutar el sistema

### 1️⃣ Preparar la Base de Datos

```bash
# Abrir MySQL
mysql -u root -p

# Dentro de MySQL, ejecutar:
source C:/Users/Usuario/Documents/MI APP Registraduria/database/schema.sql
source C:/Users/Usuario/Documents/MI APP Registraduria/database/views.sql

# Salir de MySQL
exit
```

### 2️⃣ Configurar y ejecutar el Backend

```powershell
# Navegar a la carpeta del backend
cd "C:\Users\Usuario\Documents\MI APP Registraduria\backend"

# Instalar dependencias
npm install

# Copiar configuración
copy .env.example .env

# IMPORTANTE: Editar el archivo .env con tus datos
# Abre el archivo .env y configura:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=TU_PASSWORD_AQUI
# DB_NAME=registraduria_nacional

# Ejecutar el servidor
npm run dev
```

El servidor estará corriendo en: http://localhost:3000

### 3️⃣ Configurar y ejecutar el Frontend

```powershell
# Abrir una NUEVA terminal PowerShell

# Navegar a la carpeta del frontend
cd "C:\Users\Usuario\Documents\MI APP Registraduria\frontend"

# Instalar dependencias
npm install

# Ejecutar la aplicación
npm run dev
```

La aplicación estará disponible en: http://localhost:5173

## ✅ Verificación

1. Abre http://localhost:3000 - Deberías ver el mensaje de la API
2. Abre http://localhost:5173 - Deberías ver la aplicación
3. Navega por las diferentes secciones

## 🎯 Orden de Uso Recomendado

1. **Inicio**: Revisa las estadísticas (estarán vacías al principio)
2. **Registrar Persona**: Crea tu primera persona con sus documentos
3. **Consultar**: Busca la persona que acabas de crear
4. **Reportes**: Genera reportes con los datos registrados

## 📊 Datos de Prueba

El sistema ya viene con datos iniciales de:
- 10 países
- 33 departamentos de Colombia
- Ciudades principales
- 5 tipos de documentos
- 5 estados de documentos

## 🆘 Problemas Comunes

### El backend no inicia
- ✅ Verifica que MySQL esté corriendo
- ✅ Revisa el archivo .env
- ✅ Asegúrate de que el puerto 3000 esté libre

### El frontend no se conecta
- ✅ Verifica que el backend esté corriendo primero
- ✅ Revisa la consola del navegador para errores
- ✅ Asegúrate de que el puerto 5173 esté libre

### Error al registrar
- ✅ Completa todos los campos obligatorios (marcados con *)
- ✅ Selecciona país antes de departamento
- ✅ Selecciona departamento antes de ciudad
- ✅ Asegúrate de que el número de documento sea único

## 📞 Comandos Útiles

```powershell
# Ver procesos en puertos específicos
netstat -ano | findstr :3000
netstat -ano | findstr :5173

# Detener un proceso (si el puerto está ocupado)
taskkill /PID <numero_de_proceso> /F

# Reinstalar dependencias (si hay problemas)
Remove-Item -Recurse -Force node_modules
npm install
```

¡Listo! 🎉 El sistema está funcionando.
