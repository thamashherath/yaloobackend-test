@echo off
echo === Creating NPM Cache Strategy ===

REM Create a shared npm cache volume
docker volume create npm-cache-volume

echo.
echo === Pre-downloading NPM dependencies ===

REM Create a temporary container to pre-download packages
echo Creating temporary container to cache npm packages...

docker run --rm -v npm-cache-volume:/root/.npm -v "%cd%\admin-service:/app" -w /app node:20-alpine sh -c "
npm config set cache /root/.npm &&
npm config set registry https://registry.npmjs.org/ &&
npm config set fetch-timeout 600000 &&
npm config set fetch-retry-mintimeout 60000 &&
npm config set fetch-retry-maxtimeout 120000 &&
npm config set fetch-retries 5 &&
npm install --no-audit --no-fund --cache-min 86400
" || echo "Cache download failed for admin-service, continuing..."

echo.
echo === Building with cached dependencies ===

REM Use the cached dependencies in actual build
docker-compose -f docker-compose.dev.yml build

if %errorlevel% neq 0 (
    echo Build with cache failed! Trying network-safe-build.bat instead...
    call network-safe-build.bat
    exit /b %errorlevel%
)

echo Build successful! Starting services...
docker-compose -f docker-compose.dev.yml up
