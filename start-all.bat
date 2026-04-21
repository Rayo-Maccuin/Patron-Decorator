@echo off
echo.
echo ========================================
echo   Iniciar Patrón Decorator - Full Stack
echo ========================================
echo.
echo Este script abrirá dos terminales:
echo   1. Backend en http://localhost:8080
echo   2. Frontend en http://localhost:5173
echo.

echo Iniciando Backend (Spring Boot)...
start cmd /k "cd decorator-backend && mvn clean spring-boot:run"

timeout /t 5 /nobreak

echo.
echo Iniciando Frontend (React + Vite)...
start cmd /k "cd decorator-frontend && npm install && npm run dev"

echo.
echo ========================================
echo   Servicios iniciándose...
echo ========================================
echo.
echo Espera a que aparezcan en tus navegadores:
echo   Backend:  http://localhost:8080/api/health
echo   Frontend: http://localhost:5173
echo.
pause
