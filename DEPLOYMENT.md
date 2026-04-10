# Deployment Guide

## Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel adalah platform yang dibuat oleh creators Next.js. Paling mudah dan free tier tersedia.

#### Steps:

1. **Push ke GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/rt-rw-system.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect ke Vercel**
   - Buka https://vercel.com
   - Sign in dengan GitHub account
   - Click "New Project"
   - Select repository `rt-rw-system`
   - Click "Import"

3. **Set Environment Variables**
   - Di project dashboard, go to "Settings" → "Environment Variables"
   - Add:
     ```
     DATABASE_URL = postgresql://...neon-url...
     JWT_SECRET = your-secret-key-here
     NEXT_PUBLIC_API_URL = https://your-domain.vercel.app
     NODE_ENV = production
     ```

4. **Deploy**
   - Klik "Deploy"
   - Wait untuk deployment selesai
   - Akses application via https://your-project.vercel.app

### Option 2: Self-Hosted (Docker + Linux Server)

Untuk kontrol penuh dan biaya lebih rendah.

#### Prerequisites:

- VPS/dedicated server (DigitalOcean, Linode, AWS, etc.)
- Docker installed
- Domain name (optional)

#### Steps:

1. **Create Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source
COPY . .

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3000

# Run app
CMD ["npm", "start"]
```

2. **Create docker-compose.yml**

```yaml
version: "3.8"

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: ${DATABASE_URL}
      JWT_SECRET: ${JWT_SECRET}
      NEXT_PUBLIC_API_URL: ${NEXT_PUBLIC_API_URL}
      NODE_ENV: production
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - app
```

3. **Setup Server**

```bash
# SSH into server
ssh root@your-server-ip

# Clone repository
git clone https://github.com/your-username/rt-rw-system.git
cd rt-rw-system

# Create .env file
nano .env
# Add your environment variables

# Build and run
docker-compose up -d
```

4. **Setup SSL (Optional but Recommended)**

```bash
# Install Certbot
apt-get install certbot python3-certbot-nginx

# Generate certificate
certbot certonly --standalone -d your-domain.com

# Update nginx configuration
# Point to certificate: /etc/letsencrypt/live/your-domain.com/
```

### Option 3: Traditional Node.js Hosting

Untuk shared hosting atau simple deployment.

#### Steps:

1. **Install Node.js on Server**

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Clone & Setup**

```bash
git clone https://github.com/your-username/rt-rw-system.git
cd rt-rw-system
npm install
npm run build
```

3. **Use PM2 for Process Management**

```bash
npm install -g pm2

# Create ecosystem.config.js
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'rt-rw-system',
    script: './node_modules/.bin/next',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      DATABASE_URL: 'your-database-url',
      JWT_SECRET: 'your-secret',
    }
  }]
}
EOF

# Start
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

4. **Setup Reverse Proxy (Nginx)**

```bash
# Create nginx config
sudo nano /etc/nginx/sites-available/rt-rw

# Add:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/rt-rw /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Database Backup Strategy

### Neon PostgreSQL

```bash
# Backup via pg_dump
pg_dump postgresql://user:password@host:5432/rtrw_db > backup.sql

# Restore
psql postgresql://user:password@host:5432/rtrw_db < backup.sql
```

### Automated Daily Backup

Add cronjob:

```bash
crontab -e

# Add:
0 2 * * * pg_dump $DATABASE_URL > /backups/rtrw_$(date +\%Y\%m\%d).sql
```

## Monitoring & Logging

### Application Monitoring

1. **Sentry (Error Tracking)**

```bash
npm install @sentry/nextjs
```

Update `next.config.js`:

```javascript
const withSentryConfig = require("@sentry/nextjs").withSentryConfig;

module.exports = withSentryConfig(
  {
    // your Next.js config
  },
  {
    org: "your-org",
    project: "rt-rw-system",
    authToken: process.env.SENTRY_AUTH_TOKEN,
  },
);
```

2. **Server Monitoring (Uptime Robot)**

- Visit https://uptimerobot.com
- Add monitor for your application URL
- Get alerts if system goes down

### Log Management

View logs:

```bash
# Vercel
vercel logs

# Docker
docker logs container-name

# PM2
pm2 logs
```

## Performance Optimization

1. **Database Connection Pooling**

Already configured in `lib/db.js` with pg module.

2. **Caching Layer**

```bash
# Install Redis
docker run -d -p 6379:6379 redis:latest

# Add to package.json
npm install redis
```

3. **CDN for Static Assets**

Configure in `next.config.js`:

```javascript
module.exports = {
  images: {
    domains: ["cdn.example.com"],
  },
};
```

## Post-Deployment Checklist

- [ ] Database backups running
- [ ] Environment variables set correctly
- [ ] SSL certificate installed
- [ ] Monitoring/alerts configured
- [ ] Error tracking (Sentry) setup
- [ ] Logs being collected
- [ ] Domain DNS pointing to server
- [ ] API endpoints tested
- [ ] Authentication working
- [ ] Database queries optimized
- [ ] Rate limiting configured
- [ ] CORS properly configured

## Troubleshooting Deployment

### Application not starting

```bash
# Check logs
vercel logs  # or docker logs / pm2 logs

# Check environment variables
echo $DATABASE_URL

# Verify database connection
psql $DATABASE_URL
```

### High memory usage

```bash
# Rebuild application
npm run build

# Clear cache
rm -rf .next
npm run build
```

### Database connection timeout

```bash
# Check connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"

# Check Neon console for active connections
```

## Scaling Tips

1. **Database**
   - Use connection pooling (PgBouncer)
   - Optimize slow queries
   - Add indexes

2. **Application**
   - Enable caching (Redis)
   - Use CDN for static assets
   - Implement API rate limiting

3. **Infrastructure**
   - Load balancing (if multiple servers)
   - Auto-scaling groups
   - Regular backups

---

**Next Steps**: Choose your deployment option and follow the steps above!
