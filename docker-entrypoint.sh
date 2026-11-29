#!/bin/sh
set -e

echo "=========================================="
echo " Starting ResumeIQ AI Platform on Cloud   "
echo "=========================================="

# 1. Start Python AI Microservice strictly on loopback (127.0.0.1:8000)
# Binding to 127.0.0.1 ensures Render will NEVER route external traffic here;
# Render only routes to 0.0.0.0 interfaces!
export AI_SERVICE_HOST="127.0.0.1"
export AI_SERVICE_PORT="8000"
echo "Starting Python FastAPI AI service on 127.0.0.1:8000 (Internal Loopback Only)..."
python3 ai-service/run.py &

# Brief pause to let FastAPI start
sleep 2

# 2. Start Spring Boot Application binding to 0.0.0.0 on Render's $PORT
TARGET_PORT=${PORT:-8080}
echo "Starting Spring Boot Web Application on 0.0.0.0:${TARGET_PORT}..."
exec java -Xmx350m -jar app.jar \
    --server.port=${TARGET_PORT} \
    --server.address=0.0.0.0 \
    --spring.profiles.active=h2 \
    --app.ai-service.url=http://127.0.0.1:8000/ai
