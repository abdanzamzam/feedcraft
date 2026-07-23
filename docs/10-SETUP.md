# Setup & Quickstart — FeedCraft Monorepo

## 1. Initial Repository Setup

```bash
# Buat folder project
mkdir feedcraft
cd feedcraft

# Init git
git init
git checkout -b main

# Init monorepo
npm init -y
npm install turbo --save-dev
```

### Root `package.json`
```json
{
  "name": "feedcraft",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo dev",
    "build": "turbo build",
    "lint": "turbo lint",
    "clean": "turbo clean",
    "seed": "npm run seed --workspace=packages/backend",
    "commit": "git add . && git commit -m"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  }
}
```

### Root `turbo.json`
```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "dev": {
      "cache": false,
      "persistent": true
    },
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "lint": {},
    "clean": {
      "cache": false
    }
  }
}
```

### `.gitignore`
```
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
.turbo/
packages/*/dist/
```

### `.env.example`
```env
# Backend
BACKEND_PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/feedcraft
JWT_SECRET=your-super-secret-key-change-this-production
JWT_EXPIRES_IN=3d

# Payment (Midtrans/Xendit)
PAYMENT_MERCHANT_ID=
PAYMENT_SERVER_KEY=
PAYMENT_CLIENT_KEY=
PAYMENT_WEBHOOK_URL=

# CORS
CORS_ORIGIN=http://localhost:5173,http://localhost:3000

# Landing
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_DASHBOARD_URL=http://localhost:5173

# Dashboard
VITE_API_URL=http://localhost:3001/api
```

---

## 2. Create Each Project

### Backend (NestJS)

```bash
cd packages
mkdir backend && cd backend
npm init -y

npm install @nestjs/core @nestjs/common @nestjs/platform-express
npm install @nestjs/typeorm @nestjs/jwt @nestjs/passport @nestjs/config @nestjs/swagger @nestjs/throttler
npm install typeorm pg reflect-metadata rxjs
npm install passport passport-jwt bcrypt
npm install class-validator class-transformer
npm install --save-dev @nestjs/cli typescript @types/node @types/express
npm install --save-dev @types/bcrypt @types/passport-jwt

# Add scripts ke package.json:
# "dev": "nest start --watch",
# "build": "nest build",
# "start": "node dist/main",
# "seed": "ts-node src/seed/seed.ts"
```

### Landing (Next.js)

```bash
cd packages
npx create-next-app@latest landing --typescript --tailwind --app --src-dir
cd landing
npm install lucide-react clsx
```

### Dashboard (Vite + React)

```bash
cd packages
npm create vite@latest dashboard -- --template react-ts
cd dashboard
npm install
npm install react-router-dom zustand lucide-react clsx
npm install --save-dev @types/react-router-dom
```

---

## 3. Folder Stubs (Create First)

```bash
# Backend stubs
mkdir -p packages/backend/src/{auth,users,templates,payments,prompts,common/{guards,decorators,filters},seed,config}
touch packages/backend/src/main.ts
touch packages/backend/src/app.module.ts
touch packages/backend/src/config/database.config.ts
touch packages/backend/src/config/app.config.ts

# Landing stubs
mkdir -p packages/landing/components/ui
mkdir -p packages/landing/lib
mkdir -p packages/landing/public/brand
mkdir -p packages/landing/public/landing

# Dashboard stubs
mkdir -p packages/dashboard/src/components/{layout,auth,studio,prompt,fields,ui}
mkdir -p packages/dashboard/src/modes/{banner,carousel,gridfeed,thumbnail,typography,copywriting,facecard,menufb}
mkdir -p packages/dashboard/src/lib
```

---

## 4. Commit #1 — Monorepo Setup

```bash
git add .
git commit -m "chore: init monorepo with turbo, 3 packages scaffolded"
```

---

## 5. Dev Commands

```bash
# Start all 3 projects
npm run dev

# Start individual
npm run dev --workspace=packages/backend    # port 3001
npm run dev --workspace=packages/landing    # port 3000
npm run dev --workspace=packages/dashboard  # port 5173
```

---

## 6. Database Setup

```bash
# Make sure PostgreSQL is running
# Create database
createdb feedcraft

# Or via Docker
docker run --name feedcraft-pg -e POSTGRES_DB=feedcraft -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
```

---

## 7. First Feature Commit Template

Setiap selesai 1 fitur:
```bash
git add packages/backend/src/auth/
git commit -m "feat(backend): add auth module with login endpoint and JWT"
git push origin main
```
