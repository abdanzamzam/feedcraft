# FeedCraft

> **AI Prompt Studio** — Buat banner, thumbnail YouTube, typography ads, dan konten visual profesional dalam hitungan detik. Tanpa designer, tanpa Canva, tanpa Photoshop.

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/abdanzamzam/feedcraft.git
cd feedcraft

# Install dependencies
npm install

# Copy env
cp .env.example .env
# Edit .env dengan credentials kamu

# Start development
npm run dev
```

### Atau jalanin per package:

```bash
# Backend (port 3001)
cd packages/backend
npm run start:dev

# Landing Page (port 3000)
cd packages/landing
npm run dev

# Dashboard (port 5173)
cd packages/dashboard
npm run dev
```

## 📦 Project Structure

```
feedcraft/
├── packages/
│   ├── landing/       # Next.js 14 — Landing Page (public)
│   ├── dashboard/     # Vite + React — AI Prompt Studio (member)
│   └── backend/       # NestJS — API Server
├── docs/              # Dokumentasi lengkap
└── docker-compose.yml # PostgreSQL + Redis (soon)
```

## 🎯 Fitur

### 12 Generator Mode
1. 🎨 **Design Feeds** (Banner)
2. 📊 **Carousel Feeds**
3. 🗂️ **9 Grid Feed**
4. ▶️ **YouTube Thumbnail**
5. 💬 **Typography Ads**
6. ✍️ **Copy Writing**
7. 🪪 **Face Card**
8. 🍽️ **Menu F&B**
9. 🏷️ **Logo Affiliate** (Reseller)
10. 👔 **Try-On Affiliate** (Reseller)
11. ⭐ **Review Affiliate** (Reseller)
12. 🎬 **Storyboard Affiliate** (Reseller)

### Keunggulan
- **Real-time prompt builder** — isi form, langsung lihat prompt preview
- **30+ template siap pakai** — klik, auto-fill form
- **Structured prompt** — optimized untuk DALL-E / Midjourney
- **Reseller-ready** — whitelabel, 12 mode, spreadsheet login
- **Dark theme** — UI modern dengan electric violet accent

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Landing Page | Next.js 14 (App Router), Tailwind CSS |
| Dashboard | Vite + React 18, Tailwind CSS, Zustand |
| Backend | NestJS, TypeORM, PostgreSQL |
| Auth | JWT + bcrypt + email whitelist |
| Payment | Mayar / Midtrans / Xendit |

## 📖 Dokumentasi

Semua dokumentasi ada di folder [`docs/`](docs/):

- [PRD Overview](docs/01-PRD-OVERVIEW.md)
- [Project Structure](docs/02-PROJECT-STRUCTURE.md)
- [Design System](docs/03-DESIGN-SYSTEM.md)
- [Landing Page Spec](docs/04-LANDING-PAGE.md)
- [Dashboard Layout](docs/05-DASHBOARD-LAYOUT.md)
- [Generator Modes](docs/06-MODES-SPEC.md)
- [Prompt Engine](docs/07-PROMPT-ENGINE.md)
- [Backend API](docs/08-BACKEND-API.md)
- [Setup Guide](docs/10-SETUP.md)

## 📄 Lisensi

Proprietary — All rights reserved.

---

_Built with ❤️ by Abdan Zam Zam Ramadhan_
