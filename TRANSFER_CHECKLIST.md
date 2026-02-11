# Transfer Checklist - PropSense Project

Use this checklist to ensure you transfer all necessary files to your friend's laptop.

## ✅ Essential Files to Transfer

### Root Directory Files
- [ ] package.json
- [ ] package-lock.json (if exists)
- [ ] .gitignore
- [ ] README.md
- [ ] DOCUMENTATION.md
- [ ] QUICK_START.md
- [ ] SETUP_GUIDE.md
- [ ] QUICK_REFERENCE.md
- [ ] QUICK_START_CHECKLIST.md
- [ ] TRANSFER_CHECKLIST.md
- [ ] setup.ps1
- [ ] setup.sh
- [ ] create_user.sql
- [ ] grant_perms.sql
- [ ] setup.sql

### apps/api/ Directory
- [ ] apps/api/package.json
- [ ] apps/api/package-lock.json (if exists)
- [ ] apps/api/prisma/schema.prisma
- [ ] apps/api/prisma/seed.js
- [ ] apps/api/src/ (entire folder with all .js files)
- [ ] apps/api/.gitignore

### apps/web/ Directory
- [ ] apps/web/package.json
- [ ] apps/web/package-lock.json (if exists)
- [ ] apps/web/eslint.config.mjs
- [ ] apps/web/next-env.d.ts
- [ ] apps/web/next.config.ts
- [ ] apps/web/postcss.config.mjs
- [ ] apps/web/tsconfig.json
- [ ] apps/web/README.md
- [ ] apps/web/.gitignore
- [ ] apps/web/src/ (entire folder with all files)
- [ ] apps/web/public/ (if exists)

### Data Directory
- [ ] Data ahmedabad/ahmedabad.csv

## ❌ Files NOT to Transfer

These files will be generated during setup or contain sensitive data:

- [ ] ❌ node_modules/ folders (anywhere)
- [ ] ❌ .next/ folder
- [ ] ❌ apps/api/.env (will be created by setup script)
- [ ] ❌ apps/web/.env.local (will be created by setup script)
- [ ] ❌ apps/api/uploads/ (contains uploaded files)
- [ ] ❌ prisma/migrations/ (if exists)
- [ ] ❌ .vscode/ (optional, only if you want to share VS Code settings)

## 📦 Recommended Transfer Methods

### Option 1: ZIP File
1. Select all project files/folders listed above
2. Create a ZIP archive
3. Transfer via USB drive, cloud storage, or email
4. Friend extracts and runs setup.ps1 (Windows) or setup.sh (macOS/Linux)

### Option 2: Git Repository
If you're using Git:
```bash
# Push to GitHub/GitLab (recommended)
git add .
git commit -m "Ready for transfer"
git push

# Friend can then clone:
git clone <repository-url>
```

### Option 3: Cloud Storage
- Upload entire propsense folder to Google Drive, Dropbox, or OneDrive
- Share link with your friend
- They download and extract

### Option 4: USB Drive
- Copy entire propsense folder to USB drive
- Transfer physically
- Friend copies to their laptop

## 📋 What Your Friend Needs to Do

### Before Running Setup Script:
1. **Install PostgreSQL 14+** (one-time, see SETUP_GUIDE.md for instructions)
2. **Install Node.js 20+**
3. Copy the transferred files to their laptop

### Then Run Automated Setup:
- Windows: `.\setup.ps1`
- macOS/Linux: `./setup.sh`

The script will automatically handle:
- ✅ Installing npm dependencies
- ✅ Creating .env files
- ✅ Creating PostgreSQL database and user
- ✅ Running migrations
- ✅ Seeding sample data

**OR** follow **SETUP_GUIDE.md** for manual step-by-step instructions.

## 🔍 Verify Transfer is Complete

Your friend should see this structure:
```
propsense/
├── README.md
├── SETUP_GUIDE.md
├── QUICK_REFERENCE.md
├── package.json
├── setup.ps1
├── setup.sh
├── *.sql files
├── apps/
│   ├── api/
│   │   ├── package.json
│   │   ├── prisma/
│   │   └── src/
│   └── web/
│       ├── package.json
│       └── src/
└── Data ahmedabad/
    └── ahmedabad.csv
```

## 📞 If Issues Occur

Your friend should:
1. Check SETUP_GUIDE.md → Troubleshooting section
2. Verify all files were transferred
3. Ensure PostgreSQL is installed and running
4. Check that Node.js 20+ is installed
5. Make sure they're running setup from the project root directory

## 🎯 Quick Test After Setup

Once setup is complete, they should be able to:
```bash
npm run dev
```

Then open http://localhost:3000 and login with:
- Email: admin@propsense.local
- Password: admin123

## 📏 Expected Size

Approximate sizes (without node_modules):
- Source code: ~5-10 MB
- Data ahmedabad CSV: ~1-2 MB
- **Total**: ~10-15 MB

With node_modules (after npm install):
- **Total**: ~500-800 MB

---

**Pro Tip**: Use the automated setup script (setup.ps1 or setup.sh) to make the process smooth and error-free!
