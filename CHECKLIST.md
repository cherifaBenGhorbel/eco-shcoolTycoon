# ✅ Installation Checklist

## Prerequisites
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Git installed (`git --version`)

## PostgreSQL Setup

### Option 1: Local PostgreSQL
- [ ] PostgreSQL 12+ installed and running
- [ ] User `postgres` with password `postgres` created
- [ ] Database `eco_schooltycoon` created
```sql
CREATE DATABASE eco_schooltycoon;
```

### Option 2: Cloud PostgreSQL (Recommended)
- [ ] PostgreSQL database created (Vercel, Railway, Neon, etc.)
- [ ] Connection string obtained
- [ ] Test connection: `psql <connection_string>`

## Frontend Setup
- [ ] Node modules installed: `cd frontend && npm install`
- [ ] .env configured (if needed)
- [ ] Can run: `npm run dev`
- [ ] Accessible at: `http://localhost:5173`

## Backend Setup
- [ ] Node modules installed: `cd backend && npm install`
- [ ] `.env` file created from `.env.example`
- [ ] `DATABASE_URL` configured in `.env`
- [ ] Prisma migrations ran: `npm run prisma:migrate`
- [ ] (Optional) Seed data created: `npm run prisma:seed`
- [ ] Can run: `npm run dev`
- [ ] Accessible at: `http://localhost:3000/api`

## API Testing
- [ ] GET `/api` returns status 200
- [ ] POST `/auth/register` works
- [ ] POST `/auth/login` returns token
- [ ] GET `/user/current` with token works

## Optional: Docker Setup
- [ ] Docker installed (`docker --version`)
- [ ] Docker Compose installed (`docker-compose --version`)
- [ ] Can run: `docker-compose up`
- [ ] Services accessible:
  - [ ] PostgreSQL: `localhost:5432`
  - [ ] Backend: `http://localhost:3000`

## Deployment Preparation
- [ ] Environment variables documented
- [ ] `.env` not committed to Git
- [ ] Production secrets prepared
- [ ] Database backup plan
- [ ] Deployment platform selected (Vercel, Railway, Render, etc.)

## Common Issues Fixed
- [ ] "Database connection refused" → Check PostgreSQL running
- [ ] "Port 3000 already in use" → Kill process or change PORT in .env
- [ ] "CORS error" → Check CORS_ORIGIN in .env matches frontend URL
- [ ] "Authentication failed" → Check JWT_SECRET configured

## Documentation
- [ ] Read [QUICKSTART.md](./QUICKSTART.md)
- [ ] Read [SETUP.md](./SETUP.md)
- [ ] Read [API_TESTING.md](./API_TESTING.md)
- [ ] Reviewed [README_COMPLETE.md](./README_COMPLETE.md)

## Development Workflow
- [ ] Can start all services: `./start-dev.sh` (Unix) or `.\start-dev.ps1` (Windows)
- [ ] Frontend hot-reload works
- [ ] Backend can restart without losing data
- [ ] Can test auth flow end-to-end

---

**Status: Ready for Development** ✅ if all boxes checked!

Need help? Check the troubleshooting sections in SETUP.md or QUICKSTART.md
