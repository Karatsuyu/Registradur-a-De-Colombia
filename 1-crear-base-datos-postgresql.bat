@echo off
echo ============================================
echo   SISTEMA REGISTRADURIA NACIONAL
echo   Configuracion de Base de Datos PostgreSQL
echo ============================================
echo.
echo Este script creara la base de datos en PostgreSQL.
echo Necesitaras tu contrasena de PostgreSQL (usuario postgres).
echo.
pause

cd /d "%~dp0"

echo.
echo Creando base de datos...
psql -U postgres -c "CREATE DATABASE registraduria_nacional;"

if %ERRORLEVEL% EQU 0 (
    echo Base de datos creada exitosamente!
) else (
    echo La base de datos ya existe o hubo un error. Continuando...
)

echo.
echo Ejecutando schema_postgresql.sql...
psql -U postgres -d registraduria_nacional -f database\schema_postgresql.sql

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: No se pudo crear el schema.
    pause
    exit /b 1
)

echo.
echo Ejecutando views_postgresql.sql...
psql -U postgres -d registraduria_nacional -f database\views_postgresql.sql

echo.
echo Ejecutando datos_ejemplo_postgresql.sql (opcional)...
psql -U postgres -d registraduria_nacional -f database\datos_ejemplo_postgresql.sql

echo.
echo ============================================
echo   BASE DE DATOS POSTGRESQL CREADA!
echo ============================================
echo.
echo Datos de ejemplo cargados exitosamente.
echo Ahora puedes ejecutar el backend.
echo.
pause
