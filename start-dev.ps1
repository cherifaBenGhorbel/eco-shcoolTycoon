# Full Stack Development Start Script for Windows
# Usage: .\start-dev.ps1

Write-Host "🚀 Starting Eco School Tycoon Development Environment..." -ForegroundColor Green
Write-Host ""

# Check prerequisites
Write-Host "✅ Checking prerequisites..." -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js not found. Please install Node.js 18+" -ForegroundColor Red
    exit 1
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "❌ npm not found. Please install npm" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Node $(node --version) installed" -ForegroundColor Green
Write-Host "✅ npm $(npm --version) installed" -ForegroundColor Green
Write-Host ""

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan

if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "   Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

if (-not (Test-Path "backend/node_modules")) {
    Write-Host "   Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

Write-Host "✅ Dependencies installed" -ForegroundColor Green
Write-Host ""

# Check .env file
if (-not (Test-Path "backend/.env")) {
    Write-Host "⚠️  backend/.env not found. Creating from .env.example..." -ForegroundColor Yellow
    Copy-Item "backend/.env.example" "backend/.env"
    Write-Host "   Please edit backend/.env with your database URL" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎯 Ready to start!" -ForegroundColor Green
Write-Host ""
Write-Host "Starting services..." -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host "  Backend: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""

# Start services
Write-Host "📝 Starting services in separate Windows..." -ForegroundColor Cyan
Write-Host ""

# Start Frontend
Write-Host "1️⃣  Starting Frontend (http://localhost:5173)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev"

# Start Backend
Write-Host "2️⃣  Starting Backend (http://localhost:3000)..." -ForegroundColor Cyan
Write-Host "    (First time: run 'npm run prisma:migrate' and 'npm run prisma:seed')" -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev"

Write-Host ""
Write-Host "✅ Services started in new windows!" -ForegroundColor Green
Write-Host ""
Write-Host "🔗 Open in your browser:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "   Backend: http://localhost:3000/api" -ForegroundColor Green
Write-Host ""
Write-Host "Press Enter to exit this window..." -ForegroundColor Yellow
Read-Host
