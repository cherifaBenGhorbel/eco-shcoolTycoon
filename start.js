#!/usr/bin/env node

/**
 * Eco School Tycoon - Project Starter
 * 
 * This script helps you get started with the project.
 * Usage: node start.js
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
};

const log = {
  info: (msg) => console.log(`${colors.cyan}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
  title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${msg}${colors.reset}\n`),
};

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log.success(`${description} found`);
    return true;
  } else {
    log.error(`${description} not found: ${filePath}`);
    return false;
  }
}

function main() {
  log.title('🌱 Eco School Tycoon - Project Setup');
  
  console.log('This script will help you get started.\n');
  console.log('Options:');
  console.log('  1. View Quick Start Guide');
  console.log('  2. Check Installation Status');
  console.log('  3. View Available Documentation');
  console.log('  4. Exit\n');
  
  console.log('For development, run one of these in separate terminals:');
  console.log('  Frontend:  cd frontend && npm run dev');
  console.log('  Backend:   cd backend && npm run dev\n');
  
  // Check project structure
  log.title('📁 Project Structure Check');
  
  const checks = [
    ['frontend/package.json', 'Frontend'],
    ['backend/package.json', 'Backend'],
    ['backend/src/index.ts', 'Backend API'],
    ['backend/prisma/schema.prisma', 'Database Schema'],
    ['INDEX.md', 'Documentation Index'],
  ];
  
  let allGood = true;
  checks.forEach(([file, desc]) => {
    if (!checkFile(file, desc)) {
      allGood = false;
    }
  });
  
  if (allGood) {
    log.success('All project files found!');
  } else {
    log.error('Some files are missing!');
  }
  
  // Check node_modules
  log.title('📦 Dependencies Check');
  
  if (fs.existsSync('backend/node_modules')) {
    log.success('Backend dependencies installed');
  } else {
    log.warn('Backend dependencies not installed. Run: cd backend && npm install');
  }
  
  if (fs.existsSync('frontend/node_modules')) {
    log.success('Frontend dependencies installed');
  } else {
    log.warn('Frontend dependencies not installed. Run: cd frontend && npm install');
  }
  
  // Check .env
  log.title('🔧 Configuration Check');
  
  if (fs.existsSync('backend/.env')) {
    log.success('Backend .env found');
    const envContent = fs.readFileSync('backend/.env', 'utf8');
    if (envContent.includes('DATABASE_URL')) {
      log.success('DATABASE_URL configured');
    } else {
      log.warn('DATABASE_URL not configured in .env');
    }
  } else {
    log.warn('Backend .env not found. Run: cp backend/.env.example backend/.env');
  }
  
  // Print next steps
  log.title('🚀 Next Steps');
  
  console.log('1. Install Dependencies:');
  console.log('   cd backend && npm install');
  console.log('   cd frontend && npm install\n');
  
  console.log('2. Configure Database:');
  console.log('   cd backend');
  console.log('   cp .env.example .env');
  console.log('   # Edit .env and set DATABASE_URL\n');
  
  console.log('3. Run Migrations:');
  console.log('   npm run prisma:migrate');
  console.log('   npm run prisma:seed\n');
  
  console.log('4. Start Development:');
  console.log('   Terminal 1: cd backend && npm run dev');
  console.log('   Terminal 2: cd frontend && npm run dev\n');
  
  // Print documentation
  log.title('📚 Documentation');
  
  const docs = [
    ['INDEX.md', 'Documentation Index - Start here!'],
    ['QUICKSTART.md', 'Quick start in 5 minutes'],
    ['SETUP.md', 'Detailed installation guide'],
    ['API_TESTING.md', 'How to test the API'],
    ['DEPLOYMENT.md', 'Production deployment guide'],
  ];
  
  console.log('Available guides:\n');
  docs.forEach(([file, desc]) => {
    if (fs.existsSync(file)) {
      console.log(`  📖 ${file.padEnd(25)} - ${desc}`);
    }
  });
  
  log.title('✨ Ready to Go!');
  console.log('Start with: cat INDEX.md\n');
}

main();
