# Astro Rudra K — Deployment Guide

## Overview

This guide covers deploying the Astro Rudra K astrology consultation marketplace to production using Docker Compose.

## Architecture

```
┌─────────────────┐     ┌─────────────────┐
│   Nginx (80)    │────▶│   Server (4000) │
│   Static Files  │     │   Express API   │
└─────────────────┘     └────────┬────────┘
                                 │
                    ┌────────────┼────────────┐
                    ▼            ▼            ▼
               ┌─────────┐  ┌─────────┐  ┌──────────┐
               │  Mongo  │  │  Redis  │  │ External │
               │  (27017)│  │  (6379) │  │  APIs    │
               └─────────┘  └─────────┘  └──────────┘
```

## Prerequisites

- Docker 24+ and Docker Compose 2+
- Domain name with DNS configured
- SSL certificates (Let's Encrypt recommended)
- Razorpay production keys
- JaaS (Jitsi) credentials for video consultations
- SMTP server (Gmail, SendGrid, etc.)
- Cloudinary account

## Quick Start

### 1. Clone and Configure

```bash
git clone https://github.com/your-org/astro-rudra-k.git
cd astro-rudra-k
```

### 2. Configure Environment Variables

**Server:**
```bash
cp server/.env.production server/.env
# Edit server/.env with ALL production values
```

**Client:**
```bash
cp client/.env.production client/.env
# Edit client/.env with production API URL
```

### 3. Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `JWT_SECRET` | Min 32 chars, used for JWT signing | `openssl rand -hex 32` |
| `MONGO_URI` | MongoDB connection string | `mongodb://mongo:27017/astro_rudra_k` |
| `REDIS_URL` | Redis connection string | `redis://redis:6379` |
| `RAZORPAY_KEY_ID` | Razorpay public key | `rzp_live_...` |
| `RAZORPAY_SECRET` | Razorpay secret | `...` |
| `RAZORPAY_WEBHOOK_SECRET` | Webhook signing secret | `...` |
| `SMTP_HOST` | SMTP server | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `465` |
| `SMTP_USER` | SMTP username | `your-email@gmail.com` |
| `SMTP_PASS` | SMTP password/app password | `...` |
| `CLOUD_NAME` | Cloudinary cloud name | `...` |
| `API_KEY` | Cloudinary API key | `...` |
| `API_SECRET` | Cloudinary API secret | `...` |
| `JAAS_APP_ID` | JaaS application ID | `...` |
| `JAAS_API_KEY_ID` | JaaS API key ID | `...` |
| `JAAS_PRIVATE_KEY_BASE64` | Base64-encoded private key | `...` |
| `CORS_ORIGINS` | Allowed origins | `https://your-domain.com` |
| `VITE_API_URL` | Client API URL | `https://your-domain.com` |

### 4. Generate Secure Secrets

```bash
# JWT Secret (32+ chars)
openssl rand -hex 32

# Razorpay webhook secret
openssl rand -hex 32
```

### 5. Deploy with Docker Compose

```bash
# Build and start all services
docker-compose up -d --build

# Check logs
docker-compose logs -f

# Check health
docker-compose ps
```

### 6. Verify Deployment

```bash
# Health check
curl https://your-domain.com/api/health

# Metrics
curl https://your-domain.com/metrics

# Frontend
curl https://your-domain.com/
```

## Production Checklist

### Security
- [ ] All secrets replaced with production values
- [ ] `JWT_SECRET` is 32+ random characters
- [ ] `NODE_ENV=production` set
- [ ] `DEBUG=false` set
- [ ] SSL/TLS certificates configured (Let's Encrypt)
- [ ] CORS_ORIGINS set to your domain only
- [ ] Firewall: only ports 80, 443 exposed publicly
- [ ] MongoDB and Redis not exposed publicly

### Database
- [ ] MongoDB indexes created (auto via mongo-init)
- [ ] Admin user created (password: `ChangeMe123!` - CHANGE IMMEDIATELY)
- [ ] Backup strategy configured

### Monitoring
- [ ] Prometheus scraping `/metrics`
- [ ] Log aggregation configured
- [ ] Health check alerts configured
- [ ] Uptime monitoring configured

### Payments
- [ ] Razorpay webhook URL configured: `https://your-domain.com/payment/webhook`
- [ ] Test payment flow end-to-end
- [ ] Refund flow tested

### Video Consultations
- [ ] JaaS credentials configured
- [ ] Test consultation join flow
- [ ] Jitsi iframe loads correctly

### Email
- [ ] SMTP credentials tested
- [ ] OTP emails delivered
- [ ] Refund notification emails delivered
- [ ] Contact form emails delivered

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Stop and remove volumes (DATA LOSS!)
docker-compose down -v

# View logs
docker-compose logs -f server
docker-compose logs -f client
docker-compose logs -f mongo

# Rebuild single service
docker-compose up -d --build server

# Execute commands in container
docker-compose exec server sh
docker-compose exec mongo mongosh

# Backup MongoDB
docker-compose exec mongo mongodump --out /data/backup

# Restore MongoDB
docker-compose exec mongo mongorestore /data/backup
```

## Scaling

### Horizontal Scaling (Server)
```bash
# Scale server replicas (requires external load balancer)
docker-compose up -d --scale server=3
```

### Database Scaling
- Use MongoDB replica set for HA
- Use Redis Cluster for caching at scale
- Connection pooling configured via `DB_MAX_POOL_SIZE`

## Troubleshooting

### Server won't start
```bash
# Check logs
docker-compose logs server

# Common issues:
# - MONGO_URI wrong
# - JWT_SECRET missing
# - Port 4000 already in use
```

### MongoDB connection failed
```bash
# Check MongoDB logs
docker-compose logs mongo

# Verify network
docker-compose exec server ping mongo
```

### Redis connection failed
```bash
# Check Redis logs
docker-compose logs redis

# Test connection
docker-compose exec server redis-cli -h redis ping
```

### Frontend not loading
```bash
# Check nginx logs
docker-compose logs client

# Verify build output
docker-compose exec client ls -la /usr/share/nginx/html
```

### Payment webhook not receiving
```bash
# Check server logs for webhook
docker-compose logs server | grep webhook

# Verify Razorpay webhook URL is HTTPS and accessible
curl -X POST https://your-domain.com/payment/webhook
```

## Backup & Recovery

### Automated Backup Script
```bash
#!/bin/bash
# backup.sh - Run via cron daily
DATE=$(date +%Y%m%d_%H%M%S)
docker-compose exec mongo mongodump --out /data/backup/$DATE
# Upload to S3/GCS/etc.
aws s3 cp /data/backup/$DATE s3://your-bucket/backups/$DATE --recursive
```

### Recovery
```bash
# Restore from backup
docker-compose exec mongo mongorestore /data/backup/20240115_030000
```

## Rollback

```bash
# Tag current release
git tag -a v1.0.0 -m "Release v1.0.0"

# Rollback to previous version
git checkout v0.9.0
docker-compose up -d --build
```

## Maintenance

### Update Dependencies
```bash
# Server
cd server && npm audit fix

# Client
cd client && npm audit fix
```

### Log Rotation
Docker handles log rotation by default. Configure in daemon.json if needed:
```json
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}
```

## Support

For deployment issues:
1. Check logs: `docker-compose logs -f`
2. Verify environment variables
3. Check health endpoints
4. Review this guide's troubleshooting section