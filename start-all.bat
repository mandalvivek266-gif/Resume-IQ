@echo off
TITLE ResumeIQ - Services Launcher
echo ========================================================
echo         Starting ResumeIQ - AI Resume Analyzer
echo ========================================================
echo.

echo [1/3] Launching Python AI Microservice on port 8000...
start "ResumeIQ - AI Service" cmd /k "cd ai-service && python run.py"

echo [2/3] Launching Spring Boot Backend on port 8080...
start "ResumeIQ - Spring Boot Backend" cmd /k "cd backend && mvn spring-boot:run"

echo [3/3] Launching React Vite Frontend on port 5173...
start "ResumeIQ - React Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo All services launched!
echo Access the application at: http://localhost:5173
echo ========================================================
