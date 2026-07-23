# 📁 FeedCraft Docs Index

Seluruh dokumentasi untuk proyek FeedCraft — replikasi autofeeds.id.

## Dokumen

| # | File | Isi |
|---|------|-----|
| 1 | [01-PRD-OVERVIEW.md](./01-PRD-OVERVIEW.md) | Product Requirement Document — gambaran besar, fitur lengkap, milestone |
| 2 | [02-PROJECT-STRUCTURE.md](./02-PROJECT-STRUCTURE.md) | Struktur monorepo 3 project, folder mapping, git workflow |
| 3 | [03-DESIGN-SYSTEM.md](./03-DESIGN-SYSTEM.md) | Design system: warna, tipografi, komponen UI, layout tokens |
| 4 | [04-LANDING-PAGE.md](./04-LANDING-PAGE.md) | Spesifikasi landing page: sections, component, SEO, whitelabel |
| 5 | [05-DASHBOARD-LAYOUT.md](./05-DASHBOARD-LAYOUT.md) | Auth gate, studio layout 3 panel, sidebar, header, history |
| 6 | [06-MODES-SPEC.md](./06-MODES-SPEC.md) | Semua 8 generator mode: form fields, options, prompt output structure |
| 7 | [07-PROMPT-ENGINE.md](./07-PROMPT-ENGINE.md) | Core prompt engine: architecture, section builders, template system, history |
| 8 | [08-BACKEND-API.md](./08-BACKEND-API.md) | NestJS API: database entities, auth flow, payment webhook, seed data |
| 9 | [09-VIBE-CODING-CHEATSHEET.md](./09-VIBE-CODING-CHEATSHEET.md) | Build order, per-file command prompts, git commands, quick start |

## Quick Start

```bash
# Clone
git clone <repo-url> feedcraft
cd feedcraft

# Setup monorepo
npm install

# Setup backend
cp packages/backend/.env.example packages/backend/.env
# edit DB credentials di .env

# Start all dev servers (from root)
npm run dev
```

## Project Mapping

```
feedcraft/
├── packages/
│   ├── landing/     → Next.js 14 (http://localhost:3000)
│   ├── dashboard/   → Vite + React 18 (http://localhost:5173)
│   └── backend/     → NestJS (http://localhost:3001)
└── docs/            → Dokumentasi (kamu di sini)
```

## Dependencies

| Service | Required For |
|---------|-------------|
| Node.js 18+ | Runtime |
| PostgreSQL 16 | Database |
| Redis 7 (optional) | Caching |
| Docker (optional) | Containerization |
| Midtrans/Xendit account | Payment gateway |
