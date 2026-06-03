#!/bin/bash

# COFRAP Frontend - Quick Start Script

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "🚀 COFRAP Frontend - Quick Start"
echo "================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check Node.js
if ! command -v node &> /dev/null; then
  echo -e "${YELLOW}⚠️  Node.js is not installed${NC}"
  echo "Please install Node.js from https://nodejs.org/"
  exit 1
fi

echo -e "${BLUE}Node.js version:${NC} $(node --version)"
echo -e "${BLUE}npm version:${NC} $(npm --version)"
echo ""

# Install dependencies
echo -e "${BLUE}Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Create .env if not exists
if [ ! -f .env.local ]; then
  echo -e "${BLUE}Creating .env.local...${NC}"
  echo "VITE_API_URL=http://localhost:8080" > .env.local
  echo -e "${GREEN}✓ .env.local created${NC}"
  echo "  Edit .env.local to change API URL"
  echo ""
fi

# Start dev server
echo -e "${GREEN}Starting development server...${NC}"
echo ""
echo "Opening http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
