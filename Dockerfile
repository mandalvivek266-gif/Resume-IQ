# ==========================================
# ResumeIQ All-in-One Production Dockerfile
# Combines: React Frontend + Spring Boot Backend + Python AI Microservice
# ==========================================

# Stage 1: Build Java Backend with Maven
FROM maven:3.9.6-eclipse-temurin-17 AS builder
WORKDIR /build

COPY backend/pom.xml .
COPY backend/src ./src

RUN mvn clean package -DskipTests

# Stage 2: Runtime Image with Java 17 + Python 3
FROM eclipse-temurin:17-jre
WORKDIR /app

# Install Python 3, venv, curl and tools
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    python3-venv \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Setup virtual environment for Python
ENV VIRTUAL_ENV=/opt/venv
RUN python3 -m venv $VIRTUAL_ENV
ENV PATH="$VIRTUAL_ENV/bin:$PATH"

# Install Python AI Microservice dependencies
COPY ai-service/requirements.txt ./ai-service/
RUN pip install --no-cache-dir -r ./ai-service/requirements.txt

# Copy AI microservice code
COPY ai-service/ ./ai-service/

# Copy built Spring Boot JAR
COPY --from=builder /build/target/resumeiq-backend-1.0.0.jar ./app.jar

# Copy entrypoint script
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

# Environment variables
ENV SPRING_PROFILES_ACTIVE=h2 \
    AI_SERVICE_HOST=127.0.0.1 \
    AI_SERVICE_PORT=8000 \
    AI_SERVICE_URL=http://127.0.0.1:8000/ai

CMD ["./docker-entrypoint.sh"]
