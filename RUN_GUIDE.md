# How to Run the Application

This guide explains how to start the entire microservices architecture.

## 1. Prerequisites
- **Docker Desktop**: Must be running.
- **Node.js**: Installed.
- **PowerShell**: Recommended for Windows.

## 2. Automated Startup (Recommended)
I have created a `run-all.ps1` script in the root directory. Run it to start everything:
```powershell
./run-all.ps1
```

## 3. Manual Startup
If you prefer starting things manually, follow this order:

### Step 1: Infrastructure
```powershell
docker-compose up -d
```

### Step 2: Backend Services (Individual Terminals)
Run `npm run start` in each of these folders:
- `api-gateway` (Port 3000)
- `user-service` (Port 3001)
- `restaurant-service` (Port 3002)
- `order-service` (Port 3003)
- `delivery-service` (Port 3004)
- `notification-service` (Port 3005)

### Step 3: Frontends (Individual Terminals)
Run `npm run dev` in these folders:
- `frontend-user` (Port 5173)
- `frontend-admin` (Port 5174/5175)

## 4. Troubleshooting
### Port already in use (EADDRINUSE)
If you see this error, run:
```powershell
Get-NetTCPConnection -LocalPort 3000, 3001, 3002, 3003, 3004, 3005 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
```
Then try starting the service again.
