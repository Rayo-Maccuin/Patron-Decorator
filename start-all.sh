#!/bin/bash

echo "========================================"
echo "  Iniciar Patrón Decorator - Full Stack"
echo "========================================"
echo ""
echo "Este script abrirá dos terminales:"
echo "  1. Backend en http://localhost:8080"
echo "  2. Frontend en http://localhost:5173"
echo ""

echo "Iniciando Backend (Spring Boot)..."
cd decorator-backend
mvn clean spring-boot:run &
BACKEND_PID=$!

sleep 5

echo ""
echo "Iniciando Frontend (React + Vite)..."
cd ../decorator-frontend
npm install
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "   Servicios iniciándose..."
echo "========================================"
echo ""
echo "Espera a que aparezcan en tus navegadores:"
echo "  Backend:  http://localhost:8080/api/health"
echo "  Frontend: http://localhost:5173"
echo ""
echo "Presiona Ctrl+C para detener ambos servicios"
echo ""

wait $BACKEND_PID $FRONTEND_PID
