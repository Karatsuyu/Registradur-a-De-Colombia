@echo off
echo ============================================
echo   SISTEMA REGISTRADURIA NACIONAL
echo   Iniciando BACKEND (Puerto 3000 - PostgreSQL)
echo ============================================
echo.
echo Asegurate de:
echo 1. Haber creado la base de datos PostgreSQL (ejecuta 1-crear-base-datos-postgresql.bat)
echo 2. Tener PostgreSQL instalado y corriendo
echo 3. El archivo backend\.env esta configurado para PostgreSQL
echo.
pause

cd /d "%~dp0\backend"

echo.
echo Verificando archivo .env...
if not exist .env (
    echo.
    echo ADVERTENCIA: No existe el archivo .env
    echo Copiando desde .env.example...
    copy .env.example .env
    echo.
    echo IMPORTANTE: Edita el archivo backend\.env si necesitas cambiar la configuracion
    echo Por defecto usa: usuario=postgres, password=postgres, puerto=5432
    notepad .env
    pause
)

echo.
echo Iniciando servidor backend en http://localhost:3000
echo.
echo MANTÉN ESTA VENTANA ABIERTA
echo Presiona Ctrl+C para detener el servidor
echo.

npm run dev
