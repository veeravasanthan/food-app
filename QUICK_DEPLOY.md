# Quick Deployment Reference

## 🚀 Quick Start (Local Development)

### One-Command Deployment
```powershell
# Make sure Docker Desktop is running, then:
./run-all.ps1
```

**Access Points:**
- User App: http://localhost:5173 or http://localhost:5174
- Admin App: http://localhost:5174 or http://localhost:5173
- API Gateway: http://localhost:3000

---

## 📦 Production Deployment (3 Options)

### Option 1: Simple VPS (DigitalOcean, Linode, etc.)

**1. Server Setup**
```bash
# Install Node.js, Docker, PM2
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
curl -fsSL https://get.docker.com | sudo sh
sudo npm install -g pm2
```

**2. Deploy**
```bash
git clone <your-repo>
cd Food-app
docker-compose up -d
pm2 start run-all.ps1
pm2 save
```

**3. Setup Nginx**
```bash
sudo apt install nginx
# Configure reverse proxy (see DEPLOYMENT_GUIDE.md)
```

---

### Option 2: Full Docker Deployment

**1. Create Dockerfiles** (see DEPLOYMENT_GUIDE.md for templates)

**2. Deploy**
```bash
docker-compose up -d --build
```

**3. Monitor**
```bash
docker-compose logs -f
```

---

### Option 3: Cloud (AWS/Azure/GCP)

**Backend**: Deploy to EC2/VM instances
**Frontend**: Deploy to S3/Azure Blob/GCS + CDN
**Database**: Use MongoDB Atlas
**Message Queue**: Amazon MQ / Azure Service Bus

See detailed steps in [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 🔧 Essential Commands

### Start Services
```powershell
# Windows (Automated)
./run-all.ps1

# Linux/Mac
docker-compose up -d
pm2 start ecosystem.config.js
```

### Stop Services
```powershell
# Stop Docker containers
docker-compose down

# Stop PM2 processes
pm2 stop all
```

### View Logs
```powershell
# Docker
docker-compose logs -f

# PM2
pm2 logs
```

### Restart Service
```powershell
# Docker
docker restart <service-name>

# PM2
pm2 restart <service-name>
```

---

## 🌐 Environment Variables

### Backend (.env)
```env
PORT=<service-port>
MONGODB_URI=mongodb://localhost:27017/foodapp
JWT_SECRET=your-secret-key
RABBITMQ_URL=amqp://user:password@localhost:5672
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
```

---

## ✅ Pre-Deployment Checklist

- [ ] Docker Desktop running
- [ ] All dependencies installed (`npm install`)
- [ ] Environment variables configured
- [ ] Ports available (3000-3005, 5173-5174)
- [ ] MongoDB and RabbitMQ accessible

---

## 🆘 Quick Troubleshooting

**Port in use?**
```powershell
Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }
```

**Can't connect to MongoDB?**
```bash
docker ps  # Check if MongoDB container is running
docker logs food_mongo_local
```

**Frontend can't reach backend?**
- Check CORS settings in API Gateway
- Verify VITE_API_URL in frontend .env
- Ensure API Gateway is running on port 3000

---

For detailed instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
