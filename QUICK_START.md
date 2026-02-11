# PropSense - Quick Start for New Setup

## 🎯 Super Simple Setup (5 Steps)

### Step 1: Install PostgreSQL (One-Time Only)
**Windows**: Download from https://www.postgresql.org/download/windows/
- Run the installer
- Remember the password you set for `postgres` user
- Keep default port 5432

**macOS**: 
```bash
brew install postgresql@14
```

**Linux**:
```bash
sudo apt install postgresql
```

### Step 2: Install Node.js 20+ (If Not Already Installed)
Download from: https://nodejs.org/

### Step 3: Get the Project Files
Copy the `propsense` folder to your laptop

### Step 4: Run the Setup Script

Open PowerShell/Terminal in the `propsense` folder and run:

**Windows**:
```powershell
.\setup.ps1
```

**macOS/Linux**:
```bash
chmod +x setup.sh
./setup.sh
```

When prompted for PostgreSQL password, enter the password you set during PostgreSQL installation.

### Step 5: Start the App
```bash
npm run dev
```

Open http://localhost:3000

## 🔑 Login Credentials

- **Admin**: admin@propsense.local / admin123
- **Builder**: builder@propsense.local / user123  
- **User**: user@propsense.local / user123

---

## ⚡ That's It!

The setup script automatically:
- ✅ Installs all project dependencies
- ✅ Creates configuration files
- ✅ Sets up the database
- ✅ Adds sample data

**Total time: 3-5 minutes**

---

## ❓ Something Wrong?

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions and troubleshooting.

---

## 📦 What You Need Installed

| Software | Required | Check Version |
|----------|----------|---------------|
| PostgreSQL | ✅ Yes (14+) | `psql --version` |
| Node.js | ✅ Yes (20+) | `node --version` |
| npm | ✅ Yes | `npm --version` |

Everything else is installed automatically by the setup script! 🚀
