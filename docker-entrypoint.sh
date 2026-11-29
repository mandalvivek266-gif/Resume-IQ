#!/bin/sh
set -e

echo "=========================================="
echo " Starting ResumeIQ AI Platform on Cloud   "
echo "=========================================="

# Start Python AI Microservice in background on port 8000
echo "Starting Python FastAPI AI service on port 8000..."
python3 ai-service/run.py &

# Brief pause to let FastAPI start
sleep 3

# Start Spring Boot Application in foreground binding to $PORT (Render provides PORT, default 8080)
TARGET_PORT=${PORT:-8080}
echo "Starting Spring Boot Application on port ${TARGET_PORT}..."
exec java -Xmx350m -jar app.jar --server.port=${TARGET_PORT} --spring.profiles.active=h2
