# Startup script for Food Delivery App

Write-Host "Starting Infrastructure (Docker)..." -ForegroundColor Cyan
docker-compose up -d

Write-Host "Clearing existing processes..." -ForegroundColor Cyan
Get-NetTCPConnection -LocalPort 3000, 3001, 3002, 3003, 3004, 3005 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }

Write-Host "Starting Backend Services..." -ForegroundColor Cyan
# Start Backend in background jobs
Start-Job -Name "api-gateway" -ScriptBlock { Set-Location "$using:PWD\api-gateway"; npm run start }
Start-Job -Name "user-service" -ScriptBlock { Set-Location "$using:PWD\user-service"; npm run start }
Start-Job -Name "restaurant-service" -ScriptBlock { Set-Location  "$using:PWD\restaurant-service"; npm run start }
Start-Job -Name "order-service" -ScriptBlock { Set-Location  "$using:PWD\order-service"; npm run start }
Start-Job -Name "delivery-service" -ScriptBlock { Set-Location  "$using:PWD\delivery-service"; npm run start }
Start-Job -Name "notification-service" -ScriptBlock { Set-Location  "$using:PWD\notification-service"; npm run start }

Write-Host "Starting Frontends..." -ForegroundColor Cyan
# Start Frontends in separate windows
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location frontend-user; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location frontend-admin; npm run dev"

Write-Host "Done! All services are starting up." -ForegroundColor Green
Write-Host "API Gateway: http://localhost:3000"
Write-Host "User Frontend: http://localhost:5173"
Write-Host "Admin Frontend: http://localhost:5174"
