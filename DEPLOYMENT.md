# Production Deployment Guide

## 🔐 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables set
- [ ] Secrets rotated
- [ ] Database backup created
- [ ] SSL/TLS configured
- [ ] Rate limiting configured
- [ ] Monitoring set up
- [ ] Backups scheduled

## 📦 Backend Deployment (Vercel)

### 1. Prepare Backend

```bash
cd backend

# Ensure build works
npm run build

# Test production build
npm start
```

### 2. Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel deploy --prod
```

### 3. Set Environment Variables in Vercel Dashboard

```
DATABASE_URL=postgresql://...
JWT_SECRET=your-production-secret-key
CORS_ORIGIN=https://your-domain.com
NODE_ENV=production
```

### 4. Verify

```bash
curl https://your-backend.vercel.app/api
```

---

## 🎨 Frontend Deployment (Vercel)

### 1. Update API URL

In `src/api/client.js`, update baseURL:

```javascript
const api = axios.create({
  baseURL: process.env.VITE_API_URL || "https://your-backend.vercel.app",
  timeout: 10000,
});
```

### 2. Create `.env.production`

```
VITE_API_URL=https://your-backend.vercel.app
```

### 3. Deploy

```bash
cd frontend
vercel deploy --prod
```

---

## 🗄️ Database (PostgreSQL Cloud)

### Option 1: Vercel Postgres
```bash
# In Vercel dashboard:
# 1. Add Postgres integration
# 2. Copy connection string to DATABASE_URL
# 3. Run migrations: npx prisma migrate deploy
```

### Option 2: Railway
```bash
# 1. Create PostgreSQL database
# 2. Get connection string
# 3. Set as DATABASE_URL in backend deployment
```

### Option 3: Neon
```bash
# 1. Create database
# 2. Get connection string (includes auth)
# 3. Set as DATABASE_URL
```

---

## 🚀 Environment Variables

### Backend Production (.env)

```env
# Database
DATABASE_URL="postgresql://user:password@host:port/db"

# JWT
JWT_SECRET="use-a-strong-random-string-here"

# CORS
CORS_ORIGIN="https://your-frontend-domain.com"

# Server
NODE_ENV="production"
PORT=3000

# Optional
DEBUG="false"
LOG_LEVEL="warn"
```

**Generate strong JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend Production (.env.production)

```env
VITE_API_URL="https://your-backend-domain.com"
```

---

## 🔒 Security Checklist

- [ ] JWT_SECRET is strong (32+ characters)
- [ ] CORS_ORIGIN restricted to your domain
- [ ] Database password is strong
- [ ] Environment variables not in Git
- [ ] HTTPS/SSL enabled
- [ ] Rate limiting configured
- [ ] Input validation enabled
- [ ] Password hashing enabled (bcryptjs)
- [ ] SQL injection protected (Prisma)
- [ ] CSRF tokens if needed

---

## 📊 Monitoring & Logging

### Vercel (built-in)
```bash
# View logs
vercel logs <deployment-id>

# Set up alerts in Vercel dashboard
```

### Optional: Add Application Monitoring

```bash
# Example: Sentry for error tracking
npm install @sentry/node
```

```typescript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '20'
      - run: npm ci
      - run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: |
          npm install -g vercel
          vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}
```

---

## 📈 Performance Optimization

### Backend
- [ ] Enable compression
- [ ] Set up caching headers
- [ ] Optimize database queries
- [ ] Use connection pooling for DB

### Frontend
- [ ] Enable code splitting
- [ ] Optimize images
- [ ] Lazy load components
- [ ] Minimize bundle size

```bash
# Check bundle size
npm run build && npm run preview
```

---

## 🆘 Troubleshooting

### "Deployment failed"
- Check GitHub Actions logs
- Verify environment variables set
- Check build logs

### "Database connection error"
- Verify DATABASE_URL
- Check IP whitelist on database
- Test connection string locally

### "CORS errors in production"
- Verify CORS_ORIGIN environment variable
- Check frontend URL matches CORS_ORIGIN
- Restart backend after changing

### "JWT token errors"
- Verify JWT_SECRET is same across deployments
- Check token expiration
- Clear browser cookies

---

## 📚 Useful Commands

```bash
# View Vercel deployments
vercel ls

# Check database connection
npx prisma db push --skip-generate

# View Prisma Studio (even in production)
npx prisma studio

# Check environment variables
vercel env ls

# Set environment variable
vercel env add DATABASE_URL
```

---

## 🎯 Post-Deployment

- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Test on mobile
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Verify backups working
- [ ] Document any issues
- [ ] Celebrate! 🎉

---

## 🔄 Rollback Plan

If deployment fails:

```bash
# Vercel
vercel rollback

# Database
npx prisma migrate resolve --rolled-back <migration-name>
```

---

## 📞 Support & Resources

- [Vercel Docs](https://vercel.com/docs)
- [Prisma Deploy Guide](https://www.prisma.io/docs/orm/prisma-migrate/workflows/team-development)
- [Node.js Security](https://nodejs.org/en/docs/guides/security)
- [PostgreSQL Security](https://www.postgresql.org/docs/current/sql-syntax.html)

---

**Good luck with your deployment!** 🚀
