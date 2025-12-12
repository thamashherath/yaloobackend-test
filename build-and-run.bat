@echo off
echo Setting Docker build optimizations...
set DOCKER_BUILDKIT=1
set COMPOSE_DOCKER_CLI_BUILD=1
set COMPOSE_PARALLEL_LIMIT=4

echo Cleaning up previous builds...
docker-compose -f docker-compose.dev.yml down --remove-orphans
docker system prune -f
docker volume prune -f

echo Starting optimized Docker Compose build with Node.js 18...
docker-compose -f docker-compose.dev.yml build --no-cache --parallel

if %errorlevel% neq 0 (
    echo Build failed! Please check the error messages above.
    pause
    exit /b 1
)

echo Build complete! Starting services...
docker-compose -f docker-compose.dev.yml up
