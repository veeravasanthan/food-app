---
description: Launch the entire Food Delivery Application
---

1. Ensure Docker Desktop is running.
// turbo
2. Run the cleanup command to clear ports:
   `Get-NetTCPConnection -LocalPort 3000, 3001, 3002, 3003, 3004, 3005 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }`
3. Run the automated startup script:
   `./run-all.ps1`
4. Access the apps:
   - User: http://localhost:5173
   - Admin: http://localhost:5174
