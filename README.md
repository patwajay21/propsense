# PropSense

PropSense is a real estate intelligence platform for the Ahmedabad market. This version uses mock prediction data and is structured to be ML-ready.

## 📋 Documentation

- **[QUICK_START.md](QUICK_START.md)** - 5-step quick start guide (great for first-time setup!)
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions (includes PostgreSQL installation)
- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Detailed technical documentation
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Commands and credentials reference
- **[TRANSFER_CHECKLIST.md](TRANSFER_CHECKLIST.md)** - Guide for sharing this project

## Stack
- Frontend: Next.js + Tailwind CSS + Recharts
- Backend: Node.js (Express) + JWT Auth + Multer
- Database: PostgreSQL + Prisma

## Quick Start

### 🚀 Automated Setup (Recommended for First Time)

**Prerequisites**: Install PostgreSQL 14+ first (see [SETUP_GUIDE.md](SETUP_GUIDE.md) for installation instructions)

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

**macOS/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

The script will automatically:
- ✅ Check prerequisites (Node.js, npm, PostgreSQL)
- ✅ Install project dependencies
- ✅ Create environment files (.env)
- ✅ Set up PostgreSQL database and user
- ✅ Run migrations and seed data

**Note**: You only need to install PostgreSQL once. The script handles everything else!

### 📝 Manual Setup

1) Install dependencies

```
npm install
```

2) Set environment variables

Create the following files and fill in values:

- apps/api/.env
- apps/web/.env.local

Use these templates:

```
# apps/api/.env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/propsense
JWT_SECRET=replace_this
CORS_ORIGIN=http://localhost:3000
```

```
# apps/web/.env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
NEXT_PUBLIC_MAPBOX_TOKEN=
```

3) Run database migrations and seed

```
cd apps/api
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

4) Run the app

```
npm run dev
```

Frontend runs on http://localhost:3000
Backend runs on http://localhost:4000

## Seeded Accounts
- Admin: admin@propsense.local / admin123
- Builder: builder@propsense.local / user123
- User: user@propsense.local / user123

## Admin Operations
Use the Admin dashboard to:
- Verify documents by ID
- Issue warnings / blacklist builders
- Remove reviews by ID

## Roles
- User
- Builder
- Admin

## Mock Predictions
Mock prediction logic lives in the backend under `services/mockPredictionProvider.js`. It is replaceable with a real ML service later.
