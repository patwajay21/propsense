#!/bin/bash
# PropSense Setup Script for macOS/Linux
# This script automates the initial setup process

set -e  # Exit on error

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${CYAN}=================================="
echo -e "  PropSense Setup Assistant"
echo -e "==================================${NC}"
echo ""

# Check Node.js
echo -e "${YELLOW}Checking prerequisites...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 20+ first.${NC}"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm: v$NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm not found.${NC}"
    exit 1
fi

# Check PostgreSQL
if command -v psql &> /dev/null; then
    PSQL_VERSION=$(psql --version)
    echo -e "${GREEN}✓ PostgreSQL: $PSQL_VERSION${NC}"
else
    echo -e "${RED}✗ PostgreSQL not found. Please install PostgreSQL 14+ first.${NC}"
    echo -e "${YELLOW}  macOS: brew install postgresql@14${NC}"
    echo -e "${YELLOW}  Linux: sudo apt install postgresql${NC}"
    exit 1
fi

echo ""
echo -e "${CYAN}=================================="
echo -e "  Step 1: Install Dependencies"
echo -e "==================================${NC}"
echo -e "${YELLOW}Installing npm packages... (this may take a few minutes)${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo -e "${CYAN}=================================="
echo -e "  Step 2: Create Environment Files"
echo -e "==================================${NC}"

# Create API .env file
API_ENV_PATH="apps/api/.env"
if [ -f "$API_ENV_PATH" ]; then
    echo -e "${YELLOW}! File already exists: $API_ENV_PATH${NC}"
    read -p "Overwrite? (y/n) " -n 1 -r OVERWRITE
    echo
    if [[ ! $OVERWRITE =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Skipping API .env creation${NC}"
    else
        rm "$API_ENV_PATH"
    fi
fi

if [ ! -f "$API_ENV_PATH" ]; then
    echo -e "${YELLOW}Creating $API_ENV_PATH...${NC}"
    
    # Generate random JWT secret
    JWT_SECRET=$(openssl rand -base64 32 | tr -d "=+/" | cut -c1-32)
    
    cat > "$API_ENV_PATH" << EOF
# Database connection
DATABASE_URL="postgresql://propsense:prop123@@localhost:5432/propsense?schema=public"

# JWT Secret (randomly generated)
JWT_SECRET="$JWT_SECRET"

# Server configuration
PORT=4000
NODE_ENV=development

# CORS (frontend URL)
CORS_ORIGIN=http://localhost:3000
EOF
    
    echo -e "${GREEN}✓ Created $API_ENV_PATH${NC}"
fi

# Create Web .env.local file
WEB_ENV_PATH="apps/web/.env.local"
if [ -f "$WEB_ENV_PATH" ]; then
    echo -e "${YELLOW}! File already exists: $WEB_ENV_PATH${NC}"
    read -p "Overwrite? (y/n) " -n 1 -r OVERWRITE
    echo
    if [[ ! $OVERWRITE =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Skipping Web .env.local creation${NC}"
    else
        rm "$WEB_ENV_PATH"
    fi
fi

if [ ! -f "$WEB_ENV_PATH" ]; then
    echo -e "${YELLOW}Creating $WEB_ENV_PATH...${NC}"
    
    cat > "$WEB_ENV_PATH" << EOF
# API Base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api

# Mapbox Token (optional)
NEXT_PUBLIC_MAPBOX_TOKEN=
EOF
    
    echo -e "${GREEN}✓ Created $WEB_ENV_PATH${NC}"
fi

echo ""
echo -e "${CYAN}=================================="
echo -e "  Step 3: Database Setup"
echo -e "==================================${NC}"
echo ""
echo -e "${YELLOW}You need to set up the PostgreSQL database.${NC}"
echo -e "${YELLOW}This requires your PostgreSQL superuser access.${NC}"
echo ""
read -p "Would you like to set up the database now? (y/n) " -n 1 -r SETUP_DB
echo

if [[ $SETUP_DB =~ ^[Yy]$ ]]; then
    echo ""
    echo -e "${YELLOW}Setting up database...${NC}"
    echo -e "${YELLOW}You may be prompted for the PostgreSQL password.${NC}"
    echo ""
    
    # Detect OS for proper psql command
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        PSQL_CMD="psql postgres"
    else
        # Linux
        PSQL_CMD="sudo -u postgres psql"
    fi
    
    # Create user
    echo -e "${YELLOW}Creating database user...${NC}"
    $PSQL_CMD -c "CREATE USER propsense WITH PASSWORD 'prop123@';" 2>/dev/null || echo "User may already exist"
    $PSQL_CMD -c "ALTER USER propsense CREATEDB;"
    
    # Create database
    echo -e "${YELLOW}Creating database...${NC}"
    $PSQL_CMD -c "CREATE DATABASE propsense OWNER propsense;" 2>/dev/null || echo "Database may already exist"
    
    echo -e "${GREEN}✓ Database setup complete${NC}"
else
    echo -e "${YELLOW}Skipping database setup.${NC}"
    echo -e "${YELLOW}Run these commands manually:${NC}"
    echo "  sudo -u postgres psql -f create_user.sql"
    echo "  sudo -u postgres psql -f grant_perms.sql"
    echo "  sudo -u postgres psql -f setup.sql"
fi

echo ""
echo -e "${CYAN}=================================="
echo -e "  Step 4: Database Migrations"
echo -e "==================================${NC}"
echo -e "${YELLOW}Running Prisma migrations...${NC}"

cd apps/api

# Generate Prisma Client
echo -e "${YELLOW}Generating Prisma Client...${NC}"
npx prisma generate

# Run migrations
echo -e "${YELLOW}Running database migrations...${NC}"
npx prisma migrate dev --name init

# Seed database
echo -e "${YELLOW}Seeding database with sample data...${NC}"
npm run prisma:seed

cd ../..

echo -e "${GREEN}✓ Database migrations complete${NC}"

echo ""
echo -e "${CYAN}=================================="
echo -e "${GREEN}  Setup Complete!"
echo -e "${CYAN}==================================${NC}"
echo ""
echo -e "${YELLOW}To start the development servers:${NC}"
echo -e "${CYAN}  npm run dev${NC}"
echo ""
echo -e "${YELLOW}Then open:${NC}"
echo -e "${CYAN}  Frontend: http://localhost:3000${NC}"
echo -e "${CYAN}  Backend:  http://localhost:4000${NC}"
echo ""
echo -e "${YELLOW}Test credentials:${NC}"
echo "  Admin:   admin@propsense.local / admin123"
echo "  Builder: builder@propsense.local / user123"
echo "  User:    user@propsense.local / user123"
echo ""
echo -e "${YELLOW}For more information, see:${NC}"
echo "  - SETUP_GUIDE.md (detailed instructions)"
echo "  - QUICK_REFERENCE.md (quick commands)"
echo "  - QUICK_START_CHECKLIST.md (setup checklist)"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
