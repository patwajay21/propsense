# PropSense - Complete Setup Guide

This guide will help you set up the entire PropSense project from scratch on a new machine.

## Prerequisites

Before starting, ensure you have:
- **Node.js** (version 20.x or higher)
- **npm** (comes with Node.js)
- **Git** (to clone the project)
- **PostgreSQL** (version 14 or higher)
- A code editor (VS Code recommended)

---

## Step 1: Install PostgreSQL

### Windows

1. **Download PostgreSQL**:
   - Visit https://www.postgresql.org/download/windows/
   - Download the installer (version 14 or higher)

2. **Run the Installer**:
   - Run the downloaded .exe file
   - Follow the installation wizard
   - **Remember the password** you set for the `postgres` superuser (you'll need this!)
   - Default port: 5432 (keep this unless you have a conflict)
   - Install all components including pgAdmin

3. **Verify Installation**:
   ```powershell
   psql --version
   ```
   If this doesn't work, add PostgreSQL to your PATH:
   - Usually located at: `C:\Program Files\PostgreSQL\16\bin`

### macOS

1. **Using Homebrew** (recommended):
   ```bash
   brew install postgresql@14
   brew services start postgresql@14
   ```

2. **Or download from**:
   - https://www.postgresql.org/download/macosx/

3. **Verify Installation**:
   ```bash
   psql --version
   ```

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

---

## Step 2: Set Up the Database

### Option A: Automated Setup (Recommended)

1. **Login to PostgreSQL as superuser**:
   
   **Windows**:
   ```powershell
   psql -U postgres
   ```
   
   **macOS/Linux**:
   ```bash
   sudo -u postgres psql
   ```

2. **Run the setup commands** (in psql console):
   ```sql
   -- Create the database user
   CREATE USER propsense WITH PASSWORD 'prop123@';
   
   -- Allow user to create databases (needed for Prisma migrations)
   ALTER USER propsense CREATEDB;
   
   -- Create the database
   CREATE DATABASE propsense OWNER propsense;
   
   -- Exit psql
   \q
   ```

### Option B: Using SQL Files

From the project root directory:

```powershell
# Windows
psql -U postgres -f create_user.sql
psql -U postgres -f grant_perms.sql
psql -U postgres -f setup.sql

# macOS/Linux
sudo -u postgres psql -f create_user.sql
sudo -u postgres psql -f grant_perms.sql
sudo -u postgres psql -f setup.sql
```

### Verify Database Setup

```powershell
psql -U propsense -d propsense -c "\dt"
```
You should be able to connect (tables will show after migrations).

---

## Step 3: Get the Project Files

1. **Copy the entire project folder** to your laptop, or:

2. **If using Git**:
   ```bash
   git clone <repository-url>
   cd propsense
   ```

---

## Step 4: Install Project Dependencies

From the project root directory:

```bash
npm install
```

This will install dependencies for:
- Root workspace
- Frontend (`apps/web`)
- Backend (`apps/api`)

**Note**: This may take a few minutes.

---

## Step 5: Configure Environment Variables

You need to create two `.env` files:

### 5.1 Backend Environment (`apps/api/.env`)

Create the file: `apps/api/.env`

```env
# Database connection
DATABASE_URL="postgresql://propsense:prop123@@localhost:5432/propsense?schema=public"

# JWT Secret (change this to a random string)
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Server configuration
PORT=4000
NODE_ENV=development

# CORS (frontend URL)
CORS_ORIGIN=http://localhost:3000
```

**Important**: 
- If you used a different password for the database user, update it in `DATABASE_URL`
- Change `JWT_SECRET` to something unique and secure

### 5.2 Frontend Environment (`apps/web/.env.local`)

Create the file: `apps/web/.env.local`

```env
# API Base URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api

# Mapbox Token (optional - for maps)
# Get one from: https://www.mapbox.com/
NEXT_PUBLIC_MAPBOX_TOKEN=
```

---

## Step 6: Set Up the Database Schema

Navigate to the API directory and run migrations:

```bash
cd apps/api

# Generate Prisma Client
npx prisma generate

# Run database migrations (creates all tables)
npx prisma migrate dev --name init

# Seed the database with sample data
npm run prisma:seed

# Go back to root
cd ../..
```

**What this does**:
- Creates all database tables (User, Property, Builder, Area, etc.)
- Seeds sample data:
  - 3 user accounts (admin, builder, regular user)
  - Sample properties
  - Sample builders
  - Area data

---

## Step 7: Run the Project

From the **root directory**:

```bash
npm run dev
```

This starts both:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000

**Alternative**: Run them separately in different terminals:

```bash
# Terminal 1 - Frontend
npm run dev:web

# Terminal 2 - Backend
npm run dev:api
```

---

## Step 8: Test the Application

1. **Open your browser**: http://localhost:3000

2. **Login with seeded accounts**:
   - **Admin**: 
     - Email: `admin@propsense.local`
     - Password: `admin123`
   
   - **Builder**: 
     - Email: `builder@propsense.local`
     - Password: `user123`
   
   - **Regular User**: 
     - Email: `user@propsense.local`
     - Password: `user123`

3. **Features to test**:
   - Browse properties
   - View builder profiles
   - Check admin dashboard (as admin)
   - Upload properties (as builder)

---

## Troubleshooting

### Database Connection Issues

**Error**: `Can't reach database server`

**Solutions**:
1. Check if PostgreSQL is running:
   ```powershell
   # Windows
   Get-Service postgresql*
   
   # If not running:
   Start-Service postgresql-x64-16
   ```

2. Verify database credentials in `apps/api/.env`

3. Test connection manually:
   ```bash
   psql -U propsense -d propsense
   ```

### Port Already in Use

**Error**: `Port 3000/4000 is already in use`

**Solutions**:
1. Kill the process using the port:
   ```powershell
   # Windows - Find and kill process
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

2. Or change the port in configuration files

### Prisma Migration Errors

**Error**: `Migration failed`

**Solutions**:
1. Reset the database:
   ```bash
   cd apps/api
   npx prisma migrate reset
   npx prisma generate
   npm run prisma:seed
   ```

2. If that doesn't work, drop and recreate:
   ```sql
   -- Login to PostgreSQL
   psql -U postgres
   
   -- Drop and recreate
   DROP DATABASE propsense;
   CREATE DATABASE propsense OWNER propsense;
   \q
   ```
   Then re-run migrations.

### Module Not Found Errors

**Error**: `Cannot find module...`

**Solution**:
```bash
# Delete all node_modules and reinstall
rm -rf node_modules apps/*/node_modules
npm install
```

### Frontend Can't Connect to Backend

**Error**: `Network Error` or `404` on API calls

**Solutions**:
1. Ensure backend is running (check http://localhost:4000/api)
2. Check `NEXT_PUBLIC_API_BASE_URL` in `apps/web/.env.local`
3. Check CORS settings in `apps/api/.env`

---

## Optional: View Database with pgAdmin

1. Open **pgAdmin** (installed with PostgreSQL)
2. Create a new server connection:
   - Host: `localhost`
   - Port: `5432`
   - Username: `propsense`
   - Password: `prop123@`
   - Database: `propsense`

3. Browse tables and data under:
   `Servers → propsense → Databases → propsense → Schemas → public → Tables`

---

## Optional: Import Ahmedabad Property Data

If you want to import the CSV data with 6800+ properties:

```bash
# The CSV file is in: Data ahmedabad/ahmedabad.csv
# You would need to write a script to parse and import this
# Or modify the seed script to include CSV import
```

---

## Development Workflow

### Starting Development

```bash
npm run dev
```

### Making Database Changes

1. Edit `apps/api/prisma/schema.prisma`
2. Run migration:
   ```bash
   cd apps/api
   npx prisma migrate dev --name description_of_change
   ```

### Adding Dependencies

```bash
# For frontend
npm install <package> --workspace=apps/web

# For backend
npm install <package> --workspace=apps/api
```

### Viewing Database

```bash
cd apps/api
npx prisma studio
```
Opens at http://localhost:5555

---

## Project Structure Quick Reference

```
propsense/
├── apps/
│   ├── api/              # Backend (Express + Prisma)
│   │   ├── .env          # ← CREATE THIS
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.js
│   │   └── src/
│   │       ├── index.js
│   │       ├── routes/
│   │       └── middleware/
│   │
│   └── web/              # Frontend (Next.js)
│       ├── .env.local    # ← CREATE THIS
│       └── src/
│           ├── app/
│           └── components/
│
├── Data ahmedabad/
│   └── ahmedabad.csv     # 6800+ properties
│
├── package.json          # Root workspace config
├── README.md             # Project overview
└── DOCUMENTATION.md      # Technical documentation
```

---

## Next Steps

1. ✅ Read [README.md](README.md) for project overview
2. ✅ Check [DOCUMENTATION.md](DOCUMENTATION.md) for detailed technical docs
3. ✅ Explore the code in `apps/api/src` and `apps/web/src`
4. ✅ Test all three user roles (user, builder, admin)
5. ✅ Start building new features!

---

## Need Help?

- Check existing documentation files in the project
- Review error messages carefully
- Ensure all environment variables are set correctly
- Make sure PostgreSQL is running
- Verify Node.js version is 20+

---

## Security Notes

⚠️ **Before deploying to production**:
- Change JWT_SECRET to a strong random value
- Update database password
- Set NODE_ENV=production
- Enable HTTPS
- Use environment-specific .env files
- Never commit .env files to Git

---

**Happy coding! 🚀**
