@echo off
echo ============================================
echo   SISTEMA REGISTRADURIA NACIONAL
echo   Configuracion de Base de Datos
echo ============================================
echo.
echo Este script creara la base de datos.
echo Necesitaras tu contrasena de MySQL root.
echo.
pause

cd /d "%~dp0"

echo.
echo Ejecutando schema.sql...
mysql -u root -p < database\schema.sql

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: No se pudo crear la base de datos.
    echo Verifica tu contrasena de MySQL.
    pause
    exit /b 1
)

echo.
echo Ejecutando views.sql...
mysql -u root -p registraduria_nacional < database\views.sql

echo.
echo Ejecutando datos_ejemplo.sql (opcional)...
mysql -u root -p registraduria_nacional < database\datos_ejemplo.sql

echo.
echo ============================================
echo   BASE DE DATOS CREADA EXITOSAMENTE!
echo ============================================
echo.
pause
