@echo off
echo ============================================
echo   SISTEMA REGISTRADURIA NACIONAL
echo   Iniciando FRONTEND (Puerto 5173)
echo ============================================
echo.
echo Asegurate de que el BACKEND este corriendo primero!
echo (ejecuta 2-iniciar-backend.bat)
echo.
pause

cd /d "%~dp0\frontend"

echo.
echo Iniciando aplicacion web en http://localhost:5173
echo.
echo MANTÉN ESTA VENTANA ABIERTA
echo Presiona Ctrl+C para detener la aplicacion
echo.
echo Tu navegador se abrira automaticamente...
echo.

npm run dev
