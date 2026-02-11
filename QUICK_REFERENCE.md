# PropSense - Quick Reference Card

Keep this handy for common tasks and credentials.

## 🚀 Start Development

```bash
npm run dev
```
- Frontend: http://localhost:3000
- Backend: http://localhost:4000

## 🔐 Test Credentials

| Role    | Email                     | Password  |
|---------|---------------------------|-----------|
| Admin   | admin@propsense.local     | admin123  |
| Builder | builder@propsense.local   | user123   |
| User    | user@propsense.local      | user123   |

## 📁 Environment Files

### `apps/api/.env`
```env
DATABASE_URL="postgresql://propsense:prop123@@localhost:5432/propsense?schema=public"
JWT_SECRET="your-secret-key"
PORT=4000
CORS_ORIGIN=http://localhost:3000
```

### `apps/web/.env.local`
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

## 🗄️ Database Commands

```bash
# Setup database (first time only)
cd apps/api
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed

# View database in browser
npx prisma studio  # Opens at http://localhost:5555

# Reset database (if corrupted)
npx prisma migrate reset
```

## 🛠️ Common Tasks

```bash
# Install new package for frontend
npm install <package> --workspace=apps/web

# Install new package for backend
npm install <package> --workspace=apps/api

# Run only frontend
npm run dev:web

# Run only backend
npm run dev:api

# Check for errors
npm run lint
```

## 🔍 Troubleshooting

### PostgreSQL not running?
```powershell
# Windows
Get-Service postgresql*
Start-Service postgresql-x64-16

# Linux/Mac
sudo systemctl start postgresql
```

### Port already in use?
```powershell
# Windows - Find process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### Can't connect to database?
```bash
# Test connection
psql -U propsense -d propsense

# If password wrong, update in apps/api/.env
```

### Module not found?
```bash
# Reinstall everything
rm -rf node_modules apps/*/node_modules
npm install
```

## 📂 Project Structure

```
propsense/
├── apps/
│   ├── api/              # Backend
│   │   ├── .env          # ← Backend config
│   │   ├── src/
│   │   │   ├── routes/   # API endpoints
│   │   │   └── middleware/
│   │   └── prisma/
│   │       ├── schema.prisma  # Database schema
│   │       └── seed.js        # Sample data
│   │
│   └── web/              # Frontend
│       ├── .env.local    # ← Frontend config
│       └── src/
│           ├── app/      # Pages
│           └── components/
│
└── Data ahmedabad/
    └── ahmedabad.csv     # 6800+ properties
```

## 🌐 API Endpoints

Base URL: `http://localhost:4000/api`

### Public
- POST `/auth/register` - Register new user
- POST `/auth/login` - Login
- GET `/properties` - List properties
- GET `/properties/:id` - Property details
- GET `/builders` - List builders
- GET `/areas` - List areas

### Protected (requires login)
- GET `/favorites` - User favorites
- POST `/favorites/:propertyId` - Add favorite
- GET `/predictions/:propertyId` - Property prediction

### Builder Only
- POST `/properties` - Upload property
- GET `/properties/mine` - My properties

### Admin Only
- GET `/admin/builders` - All builders
- PUT `/admin/verify/:builderId` - Verify builder
- PUT `/admin/blacklist/:builderId` - Blacklist builder

## 🎯 Key Features to Test

1. **User Flow**:
   - Register/Login
   - Browse properties
   - View property details
   - Save favorites
   - View predictions

2. **Builder Flow**:
   - Login as builder
   - Upload property
   - Upload documents
   - Check verification status

3. **Admin Flow**:
   - Login as admin
   - View pending verifications
   - Approve/reject builders
   - Issue warnings

## 📚 Full Documentation

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions
- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Technical documentation
- **[README.md](README.md)** - Project overview

---

**Need help? Check SETUP_GUIDE.md → Troubleshooting section**
