# Food Delivery Application - Deployment Guide

This guide provides step-by-step instructions for deploying the complete food delivery application with all microservices and frontends.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Deployment](#local-development-deployment)
3. [Production Deployment Options](#production-deployment-options)
4. [Cloud Deployment (AWS/Azure/GCP)](#cloud-deployment)
5. [Docker Deployment](#docker-deployment)
6. [Environment Configuration](#environment-configuration)

---

## Prerequisites

### Required Software
- **Node.js**: v18+ ([Download](https://nodejs.org/))
- **Docker Desktop**: Latest version ([Download](https://www.docker.com/products/docker-desktop))
- **Git**: For version control
- **MongoDB Atlas Account**: (Optional) For cloud database
- **Cloud Provider Account**: AWS/Azure/GCP (for production)

### System Requirements
- **RAM**: Minimum 8GB (16GB recommended)
- **Storage**: 10GB free space
- **OS**: Windows 10+, macOS 10.15+, or Linux

---

## Local Development Deployment

### Step 1: Clone and Install Dependencies

```powershell
# Navigate to project directory
cd d:\Food-app

# Install dependencies for all backend services
cd api-gateway && npm install && cd ..
cd user-service && npm install && cd ..
cd restaurant-service && npm install && cd ..
cd order-service && npm install && cd ..
cd delivery-service && npm install && cd ..
cd notification-service && npm install && cd ..

# Install dependencies for frontends
cd frontend-user && npm install && cd ..
cd frontend-admin && npm install && cd ..
```

### Step 2: Start Infrastructure Services

```powershell
# Start MongoDB and RabbitMQ using Docker Compose
docker-compose up -d

# Verify containers are running
docker ps
```

Expected output:
- `food_rabbitmq` - Running on ports 5672, 15672
- `food_mongo_local` - Running on port 27017

### Step 3: Configure Environment Variables

Create `.env` files in each service directory:

**Backend Services** (api-gateway, user-service, restaurant-service, order-service, delivery-service, notification-service):
```env
PORT=<service-port>
MONGODB_URI=mongodb://localhost:27017/foodapp
JWT_SECRET=your-super-secret-jwt-key-change-in-production
RABBITMQ_URL=amqp://user:password@localhost:5672
```

**Frontend Services**:
```env
VITE_API_URL=http://localhost:3000
```

### Step 4: Start All Services

**Option A: Automated Script (Recommended)**
```powershell
# Run the automated startup script
./run-all.ps1
```

**Option B: Manual Startup**
```powershell
# Terminal 1: API Gateway
cd api-gateway
npm run start

# Terminal 2: User Service
cd user-service
npm run start

# Terminal 3: Restaurant Service
cd restaurant-service
npm run start

# Terminal 4: Order Service
cd order-service
npm run start

# Terminal 5: Delivery Service
cd delivery-service
npm run start

# Terminal 6: Notification Service
cd notification-service
npm run start

# Terminal 7: User Frontend
cd frontend-user
npm run dev

# Terminal 8: Admin Frontend
cd frontend-admin
npm run dev
```

### Step 5: Verify Deployment

Access the applications:
- **User Portal**: http://localhost:5173 (or 5174)
- **Admin Portal**: http://localhost:5174 (or 5173)
- **API Gateway**: http://localhost:3000
- **RabbitMQ Management**: http://localhost:15672 (user/password)

---

## Production Deployment Options

### Option 1: Traditional VPS/Server Deployment

#### Step 1: Prepare Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install PM2 for process management
sudo npm install -g pm2
```

#### Step 2: Deploy Backend Services
```bash
# Clone repository
git clone <your-repo-url>
cd Food-app

# Install dependencies
npm install --prefix api-gateway
npm install --prefix user-service
npm install --prefix restaurant-service
npm install --prefix order-service
npm install --prefix delivery-service
npm install --prefix notification-service

# Start infrastructure
docker-compose up -d

# Start services with PM2
pm2 start api-gateway/dist/main.js --name api-gateway
pm2 start user-service/dist/main.js --name user-service
pm2 start restaurant-service/dist/main.js --name restaurant-service
pm2 start order-service/dist/main.js --name order-service
pm2 start delivery-service/dist/main.js --name delivery-service
pm2 start notification-service/dist/main.js --name notification-service

# Save PM2 configuration
pm2 save
pm2 startup
```

#### Step 3: Build and Deploy Frontends
```bash
# Build frontends
cd frontend-user
npm run build

cd ../frontend-admin
npm run build

# Serve with Nginx or use a static hosting service
```

#### Step 4: Configure Nginx (Reverse Proxy)
```nginx
# /etc/nginx/sites-available/foodapp

# API Gateway
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# User Frontend
server {
    listen 80;
    server_name app.yourdomain.com;
    root /var/www/frontend-user/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Admin Frontend
server {
    listen 80;
    server_name admin.yourdomain.com;
    root /var/www/frontend-admin/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
# Enable sites and restart Nginx
sudo ln -s /etc/nginx/sites-available/foodapp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

### Option 2: Docker Deployment (Full Containerization)

#### Step 1: Create Dockerfiles for Each Service

**Backend Service Dockerfile** (example for user-service):
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["node", "dist/main.js"]
```

**Frontend Dockerfile** (example for frontend-user):
```dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Step 2: Update docker-compose.yml for Production
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    container_name: food_mongo
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    networks:
      - food_network

  rabbitmq:
    image: rabbitmq:3-management
    container_name: food_rabbitmq
    ports:
      - "5672:5672"
      - "15672:15672"
    environment:
      RABBITMQ_DEFAULT_USER: user
      RABBITMQ_DEFAULT_PASS: password
    networks:
      - food_network

  api-gateway:
    build: ./api-gateway
    container_name: food_api_gateway
    ports:
      - "3000:3000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/foodapp
      - RABBITMQ_URL=amqp://user:password@rabbitmq:5672
    depends_on:
      - mongodb
      - rabbitmq
    networks:
      - food_network

  user-service:
    build: ./user-service
    container_name: food_user_service
    ports:
      - "3001:3001"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/foodapp
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongodb
    networks:
      - food_network

  restaurant-service:
    build: ./restaurant-service
    container_name: food_restaurant_service
    ports:
      - "3002:3002"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/foodapp
    depends_on:
      - mongodb
    networks:
      - food_network

  order-service:
    build: ./order-service
    container_name: food_order_service
    ports:
      - "3003:3003"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/foodapp
      - RABBITMQ_URL=amqp://user:password@rabbitmq:5672
    depends_on:
      - mongodb
      - rabbitmq
    networks:
      - food_network

  delivery-service:
    build: ./delivery-service
    container_name: food_delivery_service
    ports:
      - "3004:3004"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/foodapp
      - RABBITMQ_URL=amqp://user:password@rabbitmq:5672
    depends_on:
      - mongodb
      - rabbitmq
    networks:
      - food_network

  notification-service:
    build: ./notification-service
    container_name: food_notification_service
    ports:
      - "3005:3005"
    environment:
      - RABBITMQ_URL=amqp://user:password@rabbitmq:5672
    depends_on:
      - rabbitmq
    networks:
      - food_network

  frontend-user:
    build: ./frontend-user
    container_name: food_frontend_user
    ports:
      - "80:80"
    networks:
      - food_network

  frontend-admin:
    build: ./frontend-admin
    container_name: food_frontend_admin
    ports:
      - "8080:80"
    networks:
      - food_network

networks:
  food_network:
    driver: bridge

volumes:
  mongo_data:
```

#### Step 3: Deploy with Docker Compose
```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

---

### Option 3: Cloud Deployment (AWS Example)

#### AWS Architecture
- **EC2**: Backend services
- **S3 + CloudFront**: Frontend hosting
- **MongoDB Atlas**: Database
- **Amazon MQ**: RabbitMQ alternative
- **Elastic Load Balancer**: Load balancing
- **Route 53**: DNS management

#### Step 1: Setup MongoDB Atlas
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/foodapp`
4. Update environment variables

#### Step 2: Deploy Backend to EC2
```bash
# Launch EC2 instance (Ubuntu 22.04)
# SSH into instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Follow VPS deployment steps above
# Update MONGODB_URI to Atlas connection string
```

#### Step 3: Deploy Frontends to S3
```bash
# Build frontends
cd frontend-user
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name-user --delete

cd ../frontend-admin
npm run build
aws s3 sync dist/ s3://your-bucket-name-admin --delete

# Configure S3 for static website hosting
# Setup CloudFront distribution for CDN
```

#### Step 4: Configure Environment Variables
Update all services to use production URLs:
- MongoDB Atlas connection string
- Production API Gateway URL
- Production frontend URLs

---

## Environment Configuration

### Production Environment Variables

Create `.env.production` files:

**Backend Services**:
```env
NODE_ENV=production
PORT=<service-port>
MONGODB_URI=<production-mongodb-uri>
JWT_SECRET=<strong-random-secret>
RABBITMQ_URL=<production-rabbitmq-url>
CORS_ORIGIN=https://yourdomain.com
```

**Frontend Services**:
```env
VITE_API_URL=https://api.yourdomain.com
```

---

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use HTTPS/SSL certificates (Let's Encrypt)
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Configure RabbitMQ authentication
- [ ] Set up firewall rules
- [ ] Enable rate limiting on API Gateway
- [ ] Regular security updates

---

## Monitoring and Maintenance

### PM2 Monitoring
```bash
# View all processes
pm2 list

# View logs
pm2 logs

# Restart service
pm2 restart <service-name>

# Monitor resources
pm2 monit
```

### Docker Monitoring
```bash
# View container status
docker ps

# View logs
docker logs <container-name>

# Restart container
docker restart <container-name>
```

---

## Troubleshooting

### Common Issues

**Port Already in Use**:
```powershell
# Windows
Get-NetTCPConnection -LocalPort 3000 | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }

# Linux
sudo lsof -ti:3000 | xargs kill -9
```

**MongoDB Connection Failed**:
- Check if MongoDB is running: `docker ps`
- Verify connection string in environment variables
- Check network connectivity

**Frontend Can't Connect to Backend**:
- Verify API_URL in frontend environment
- Check CORS configuration in backend
- Ensure API Gateway is running

---

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (Nginx, AWS ALB)
- Deploy multiple instances of each service
- Use Redis for session management
- Implement caching layer

### Database Scaling
- MongoDB replica sets
- Read replicas for heavy read operations
- Database indexing optimization

---

## Backup Strategy

### Database Backup
```bash
# MongoDB backup
mongodump --uri="mongodb://localhost:27017/foodapp" --out=/backup/$(date +%Y%m%d)

# Automated daily backup (cron)
0 2 * * * /usr/bin/mongodump --uri="mongodb://localhost:27017/foodapp" --out=/backup/$(date +\%Y\%m\%d)
```

---

## Support

For issues or questions:
- Check logs: `pm2 logs` or `docker-compose logs`
- Review this guide
- Check service health endpoints
- Monitor resource usage

---

**Last Updated**: December 2025
