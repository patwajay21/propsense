# PropSense Setup Checklist

Use this checklist to track your setup progress. Check off each step as you complete it.

## Setup Progress

### Prerequisites
- [ ] Node.js 20+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] PostgreSQL 14+ installed (`psql --version`)
- [ ] Code editor installed (VS Code recommended)

### Database Setup
- [ ] PostgreSQL service is running
- [ ] Created database user `propsense`
- [ ] Granted CREATEDB permission to user
- [ ] Created database `propsense`
- [ ] Can connect: `psql -U propsense -d propsense`

### Project Setup
- [ ] Have project files on your machine
- [ ] Ran `npm install` in root directory
- [ ] Created `apps/api/.env` file
- [ ] Created `apps/web/.env.local` file
- [ ] Updated DATABASE_URL with correct password
- [ ] Generated unique JWT_SECRET

### Database Schema
- [ ] Ran `npx prisma generate` (in apps/api)
- [ ] Ran `npx prisma migrate dev --name init` (in apps/api)
- [ ] Ran `npm run prisma:seed` (in apps/api)
- [ ] No errors in migrations

### Running the Project
- [ ] Started project with `npm run dev` (from root)
- [ ] Backend running at http://localhost:4000
- [ ] Frontend running at http://localhost:3000
- [ ] Can open frontend in browser

### Testing
- [ ] Logged in as admin (admin@propsense.local / admin123)
- [ ] Logged in as builder (builder@propsense.local / user123)
- [ ] Logged in as user (user@propsense.local / user123)
- [ ] Browsed properties page
- [ ] Viewed builder profiles
- [ ] Checked admin dashboard

## If You Get Stuck

1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed step-by-step instructions
2. Look at the Troubleshooting section in SETUP_GUIDE.md
3. Verify all environment variables are set correctly
4. Make sure PostgreSQL is running
5. Check that ports 3000 and 4000 are not in use

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Setup database (from apps/api directory)
cd apps/api
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
cd ../..

# Run project
npm run dev

# View database
cd apps/api
npx prisma studio

# Reset database (if needed)
cd apps/api
npx prisma migrate reset
```

## Environment Files Needed

### apps/api/.env
```env
DATABASE_URL="postgresql://propsense:prop123@@localhost:5432/propsense?schema=public"
JWT_SECRET="your-secret-key-here"
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### apps/web/.env.local
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
NEXT_PUBLIC_MAPBOX_TOKEN=
```

---

**Once all checkboxes are checked, you're ready to develop! 🎉**
