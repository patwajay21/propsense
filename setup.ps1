# PropSense Setup Script for Windows
# This script automates the initial setup process

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  PropSense Setup Assistant" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 20+ first." -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✓ npm: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found." -ForegroundColor Red
    exit 1
}

# Check PostgreSQL
try {
    $psqlVersion = psql --version
    Write-Host "✓ PostgreSQL: $psqlVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ PostgreSQL not found. Please install PostgreSQL 14+ first." -ForegroundColor Red
    Write-Host "  Download from: https://www.postgresql.org/download/windows/" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Step 1: Install Dependencies" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Installing npm packages... (this may take a few minutes)" -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dependencies installed" -ForegroundColor Green

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Step 2: Create Environment Files" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan

# Create API .env file
$apiEnvPath = "apps\api\.env"
if (Test-Path $apiEnvPath) {
    Write-Host "! File already exists: $apiEnvPath" -ForegroundColor Yellow
    $overwrite = Read-Host "Overwrite? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Skipping API .env creation" -ForegroundColor Yellow
    } else {
        Remove-Item $apiEnvPath
    }
}

if (!(Test-Path $apiEnvPath)) {
    Write-Host "Creating $apiEnvPath..." -ForegroundColor Yellow
    
    # Generate random JWT secret
    $jwtSecret = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
    
    $apiEnvContent = @"
# Database connection
DATABASE_URL="postgresql://propsense:prop123@@localhost:5432/propsense?schema=public"

# JWT Secret (randomly generated)
JWT_SECRET="$jwtSecret"

# Server configuration
PORT=4000
NODE_ENV=development

# CORS (frontend URL)
CORS_ORIGIN=http://localhost:3000
"@
    
    $apiEnvContent | Out-File -FilePath $apiEnvPath -Encoding utf8
    Write-Host "✓ Created $apiEnvPath" -ForegroundColor Green
}

# Create Web .env.local file
$webEnvPath = "apps\web\.env.local"
if (Test-Path $webEnvPath) {
    Write-Host "! File already exists: $webEnvPath" -ForegroundColor Yellow
    $overwrite = Read-Host "Overwrite? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Skipping Web .env.local creation" -ForegroundColor Yellow
    } else {
        Remove-Item $webEnvPath
    }
}

if (!(Test-Path $webEnvPath)) {
    Write-Host "Creating $webEnvPath..." -ForegroundColor Yellow
    
    $webEnvContent = @"
# API Base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api

# Mapbox Token (optional)
NEXT_PUBLIC_MAPBOX_TOKEN=
"@
    
    $webEnvContent | Out-File -FilePath $webEnvPath -Encoding utf8
    Write-Host "✓ Created $webEnvPath" -ForegroundColor Green
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Step 3: Database Setup" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You need to set up the PostgreSQL database." -ForegroundColor Yellow
Write-Host "This requires your PostgreSQL superuser password." -ForegroundColor Yellow
Write-Host ""
Write-Host "Would you like to set up the database now? (y/n)" -ForegroundColor Yellow
$setupDb = Read-Host

if ($setupDb -eq "y") {
    Write-Host ""
    Write-Host "Setting up database..." -ForegroundColor Yellow
    Write-Host "You'll be prompted for the PostgreSQL 'postgres' user password." -ForegroundColor Yellow
    Write-Host ""
    
    # Create user
    Write-Host "Creating database user..." -ForegroundColor Yellow
    psql -U postgres -c "CREATE USER propsense WITH PASSWORD 'prop123@';"
    psql -U postgres -c "ALTER USER propsense CREATEDB;"
    
    # Create database
    Write-Host "Creating database..." -ForegroundColor Yellow
    psql -U postgres -c "CREATE DATABASE propsense OWNER propsense;"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Database setup complete" -ForegroundColor Green
    } else {
        Write-Host "! Database setup had issues. You may need to set it up manually." -ForegroundColor Yellow
        Write-Host "  See SETUP_GUIDE.md for manual instructions." -ForegroundColor Yellow
    }
} else {
    Write-Host "Skipping database setup." -ForegroundColor Yellow
    Write-Host "Run these commands manually:" -ForegroundColor Yellow
    Write-Host "  psql -U postgres -f create_user.sql" -ForegroundColor Gray
    Write-Host "  psql -U postgres -f grant_perms.sql" -ForegroundColor Gray
    Write-Host "  psql -U postgres -f setup.sql" -ForegroundColor Gray
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Step 4: Database Migrations" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Running Prisma migrations..." -ForegroundColor Yellow

Push-Location apps\api

# Generate Prisma Client
Write-Host "Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# Run migrations
Write-Host "Running database migrations..." -ForegroundColor Yellow
npx prisma migrate dev --name init

# Seed database
Write-Host "Seeding database with sample data..." -ForegroundColor Yellow
npm run prisma:seed

Pop-Location

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Database migrations complete" -ForegroundColor Green
} else {
    Write-Host "✗ Migrations failed. Check the error messages above." -ForegroundColor Red
    Write-Host "  You may need to fix database connection issues first." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the development servers:" -ForegroundColor Yellow
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Then open:" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "  Backend:  http://localhost:4000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Test credentials:" -ForegroundColor Yellow
Write-Host "  Admin:   admin@propsense.local / admin123" -ForegroundColor Gray
Write-Host "  Builder: builder@propsense.local / user123" -ForegroundColor Gray
Write-Host "  User:    user@propsense.local / user123" -ForegroundColor Gray
Write-Host ""
Write-Host "For more information, see:" -ForegroundColor Yellow
Write-Host "  - SETUP_GUIDE.md (detailed instructions)" -ForegroundColor Gray
Write-Host "  - QUICK_REFERENCE.md (quick commands)" -ForegroundColor Gray
Write-Host "  - QUICK_START_CHECKLIST.md (setup checklist)" -ForegroundColor Gray
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
