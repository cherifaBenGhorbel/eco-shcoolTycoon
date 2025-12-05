#!/bin/bash
# Full Stack Development Start Script
# Usage: ./start-dev.sh

set -e

echo "🚀 Starting Eco School Tycoon Development Environment..."
echo ""

# Check if running on Windows (Git Bash / WSL) or Unix
IS_WINDOWS=false
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
    IS_WINDOWS=true
fi

# Function to start process in background
start_process() {
    local name=$1
    local cmd=$2
    echo "📌 Starting: $name"
    if [ "$IS_WINDOWS" = true ]; then
        start "cmd /k $cmd"
    else
        $cmd &
    fi
}

# Check prerequisites
echo "✅ Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm"
    exit 1
fi

echo "✅ Node $(node --version) installed"
echo "✅ npm $(npm --version) installed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."

if [ ! -d "frontend/node_modules" ]; then
    echo "   Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

if [ ! -d "backend/node_modules" ]; then
    echo "   Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

echo "✅ Dependencies installed"
echo ""

# Check .env file
if [ ! -f "backend/.env" ]; then
    echo "⚠️  backend/.env not found. Creating from .env.example..."
    cp backend/.env.example backend/.env
    echo "   Please edit backend/.env with your database URL"
fi

echo ""
echo "🎯 Ready to start!"
echo ""
echo "Starting services..."
echo "  Frontend: http://localhost:5173"
echo "  Backend: http://localhost:3000"
echo ""

# Start services
if [ "$IS_WINDOWS" = true ]; then
    echo "On Windows, use these commands in separate terminals:"
    echo "1. cd frontend && npm run dev"
    echo "2. cd backend && npm run dev"
    echo "   (First run: npm run prisma:migrate && npm run prisma:seed)"
else
    # Unix/Linux/macOS
    cd frontend && npm run dev &
    FRONTEND_PID=$!
    
    cd ../backend && npm run dev &
    BACKEND_PID=$!
    
    echo ""
    echo "✅ Services started!"
    echo "   Frontend PID: $FRONTEND_PID"
    echo "   Backend PID: $BACKEND_PID"
    echo ""
    echo "Press Ctrl+C to stop all services"
    
    # Wait for both processes
    wait $FRONTEND_PID $BACKEND_PID
fi
