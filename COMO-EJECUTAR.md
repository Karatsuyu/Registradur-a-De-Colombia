# ⚡ GUÍA DE EJECUCIÓN RÁPIDA

## ✅ Todo está listo! Las dependencias ya están instaladas.

---

## 🚀 PASOS PARA EJECUTAR (3 PASOS SIMPLES)

### **PASO 1: Crear la Base de Datos** (Solo la primera vez)

1. Haz doble clic en: `1-crear-base-datos.bat`
2. Te pedirá la contraseña de MySQL (la de root)
3. Ingresa la contraseña **3 veces** (para ejecutar los 3 archivos SQL)
4. Espera a que diga "BASE DE DATOS CREADA EXITOSAMENTE"

---

### **PASO 2: Iniciar el Backend**

1. Haz doble clic en: `2-iniciar-backend.bat`
2. **PRIMERA VEZ:** Se abrirá el Notepad con el archivo `.env`
   - Busca la línea: `DB_PASSWORD=`
   - Cambia por tu contraseña de MySQL: `DB_PASSWORD=tu_contraseña_aqui`
   - Guarda (Ctrl+S) y cierra el Notepad
   - Presiona Enter para continuar
3. Deberías ver: "✅ Conexión exitosa a la base de datos MySQL"
4. Y luego: "🚀 Servidor corriendo en http://localhost:3000"
5. **¡DEJA ESTA VENTANA ABIERTA!** No la cierres.

---

### **PASO 3: Iniciar el Frontend**

1. Haz doble clic en: `3-iniciar-frontend.bat`
2. Espera unos segundos
3. Tu navegador se abrirá automáticamente en: http://localhost:5173
4. **¡DEJA ESTA VENTANA ABIERTA!** No la cierres.

---

## 🎉 ¡LISTO! La aplicación está funcionando

Ahora puedes usar el sistema:
- 🏠 **Inicio:** Ver estadísticas
- ➕ **Registrar Persona:** Crear nuevas personas con documentos
- 🔍 **Consultar:** Buscar personas registradas
- 📊 **Reportes:** Generar reportes de usuarios y departamental

---

## 🔴 Para DETENER el sistema

1. En la ventana del Backend, presiona `Ctrl+C`
2. En la ventana del Frontend, presiona `Ctrl+C`
3. Cierra las ventanas

---

## ⚠️ SOLUCIÓN DE PROBLEMAS

### ❌ "Error al conectar a la base de datos"
- Verifica que MySQL esté corriendo (búscalo en servicios de Windows)
- Revisa que la contraseña en `backend\.env` sea correcta
- Asegúrate de haber ejecutado el paso 1 (crear base de datos)

### ❌ "Puerto 3000 ya está en uso"
Ejecuta esto en PowerShell:
```powershell
netstat -ano | findstr :3000
taskkill /PID <numero_que_aparece> /F
```

### ❌ El frontend no carga o da error
- Asegúrate de que el backend esté corriendo primero (paso 2)
- Recarga la página con Ctrl+F5
- Verifica que http://localhost:3000 esté respondiendo

---

## 📝 RESUMEN DE ARCHIVOS ÚTILES

- `1-crear-base-datos.bat` → Crea la base de datos (ejecutar 1 sola vez)
- `2-iniciar-backend.bat` → Inicia el servidor (mantener abierto)
- `3-iniciar-frontend.bat` → Inicia la aplicación web (mantener abierto)
- `backend\.env` → Configuración de la base de datos
- `README.md` → Documentación completa del sistema

---

## 🎯 VERIFICACIÓN RÁPIDA

1. ✅ Backend corriendo: Abre http://localhost:3000
   - Deberías ver: `{"message": "API Registraduría Nacional de Colombia"}`

2. ✅ Frontend corriendo: Abre http://localhost:5173
   - Deberías ver la interfaz del sistema

3. ✅ Base de datos funcionando: Ve a "Inicio" en la aplicación
   - Deberías ver estadísticas (pueden estar en 0 al inicio)

---

**¡El sistema está listo para usar! 🚀🇨🇴**

Para más información, consulta el archivo `README.md`
