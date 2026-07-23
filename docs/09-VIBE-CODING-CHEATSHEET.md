# Vibe Coding Cheat Sheet — FeedCraft

## Build Order (Prioritas)

```
Phase 1: Foundation
  Day 1-2:  Backend setup (NestJS + DB + Auth)
  Day 3-4:  Landing page (Next.js skeleton + sections)
  Day 5-6:  Dashboard shell (Vite + layout + auth gate)
  Day 7:    Connect FE-BE (login flow end-to-end)

Phase 2: Core Studio  
  Day 8-10:  Prompt Engine (core builder + banner mode)
  Day 11-12: Banner form + template picker + preview
  Day 13:    Copy + history + randomize

Phase 3: All 12 Modes
  Day 14:   Thumbnail + Typography modes
  Day 15:   Carousel + Grid modes
  Day 16:   Copywriting + Face Card + Menu F&B
  Day 17:   Logo Affiliate + Try-On Affiliate (Reseller)
  Day 18:   Review Affiliate + Storyboard Affiliate (Reseller)

Phase 4: Polish
  Day 19:    Template system (48+ templates)
  Day 20:    Payment integration (Mayar + Midtrans/Xendit)
  Day 21:    Whitelabel, analytics, Meta Pixel, SEO, responsive
  Day 22:    Error boundary, loading states, toast, optimasi deploy
```

## Per-File Command Prompts

### Backend: Auth Module
```
Buat auth module di NestJS: login endpoint (email + password), JWT strategy,
auth guard, whitelist check. User entity dengan uuid, email, passwordHash, tier.
LoginDto dengan validasi class-validator @IsEmail @MinLength(6).
Service: check whitelist → verify password → generate JWT.
Controller: POST /api/auth/login, GET /api/auth/me (protected).
```

### Landing: Hero Section
```
Buat Hero component untuk Next.js landing page:
- Split title dengan brand name di accent color
- Subtitle 2 baris
- CTA button "Mulai Sekarang" dengan gradient violet + glow pulse
- "Lihat Demo" ghost button
- Background: glowing orb effect (radial gradient)
- Bottom: browser mockup preview
Gunakan Tailwind CSS, styling dark theme dengan violet accent.
Props: { brandName, tagline }
```

### Dashboard: Auth Gate
```
Buat ProtectedRoute component di React:
- Cek auth state dari context
- Kalau not authenticated → render LoginDialog
- Kalau authenticated → render children (Outlet)
LoginDialog: email + password form, submit ke API, error handling,
loading state, "Beli Akses" link.

AuthProvider: state management, localStorage session,
3 days expiry, periodic check every 30s.
```

### Dashboard: Prompt Engine
```
Buat PromptEngine class di TypeScript:
- Mode: 'banner' | 'carousel' | 'thumbnail' | 'typography'
  | 'copywriting' | 'facecard' | 'menufb'
  | 'logoaffiliate' | 'tryonaffiliate' | 'reviewaffiliate' | 'storyboardaffiliate'
- PromptBuilder interface punya build(config): PromptResult
- BannerPromptBuilder:
  * Task section: type, aspect ratio, purpose
  * Brand section: brand, tagline, product
  * Art direction: style, lighting, color palette, typography
  * Human element section (conditional)
  * CTA section
  * Negative rules: NO generic AI, NO flat poster, NO Canva feel
- PromptResult: { prompt: string, metadata: { chars, lines, mode } }
- Copy to clipboard function
```

### Dashboard: Banner Form
```
Buat BannerForm component dengan sections A-E:
A) Brand & Product: brand name, tagline, description, product name (text inputs)
B) Product Features: main benefit, secondary benefits (textarea), problem solved
C) Layout: banner style (select 8 options), layout type (select 5),
   image count (1-6), position (select 5), human element toggle + settings
D) Style: aspect ratio (select 8), design style (select 12), lighting (select 8),
   color palette (select 12 + custom HEX picker), typography (select 12),
   trust element toggle
E) CTA: cta text, style (select 5), placement (select 5)
Setiap section punya step label (A, B, C, D, E).
Style: dark theme, violet accent, border cards.
Gunakan custom form components: TextInput, Select, Toggle, ColorPicker.
```

### Dashboard: Layout Shell
```
Buat Shell layout untuk dashboard:
- Sidebar kiri (64px): icon buttons untuk 8 mode, settings, clear data
- Header: breadcrumb, theme toggle, user email, logout
- Content area: 3 panel grid (form | template picker | preview)
- Mobile responsive: sidebar jadi bottom nav, template drawer
Sidebar icon harus highlight active mode dengan violet bg + left border.
Header sticky dengan backdrop blur.
```

## Template JSON (48 Presets)

### Banner Templates (15)
```
Banner templates: Fashion Bag, Skincare Set, Tech Gadget, Food Delivery,
Coffee Promo, Fitness Program, Perfume Luxury, Watch Premium, Travel Package,
Online Course, Real Estate, Restaurant Special, Beauty Serum, Jewelry, Sportswear
```

### Thumbnail Templates (6) 
```
Thumbnail: Tech Review, Food Review, Tutorial, Gaming, Travel Vlog, Fitness
```

### Carousel Templates (6)
```
Carousel: Product Launch, Brand Story, How To Guide, Before After, News Update, Listicle
```

### Menu F&B Templates (8)
```
Menu: Cafe Menu, Bakery Menu, Fine Dining, Fast Food, Juice Bar, 
Korean Street Food, Patisserie, Coffee Shop
```

### Face Card Templates (5)
```
Face Card: Personal Brand, Corporate, Creative, Speaker, Executive
```

### Grid Feed Templates (4)
```
Grid: Product Grid, Lifestyle Grid, Minimal Grid, Color Grid
```

### Typography Templates (4)
```
Typography: Quote, Promo, Inspirational, Minimal
```

## Git Commands per Sesi Coding

```bash
# Sebelum mulai coding
git checkout -b feat/{feature-name}

# Setelah selesai 1 fitur
git add packages/{project}/src/{path}
git commit -m "feat({project}): {description}"

# Push
git push origin feat/{feature-name}

# Contoh
git checkout -b feat/auth-backend
# coding auth module...
git add packages/backend/src/auth/
git commit -m "feat(backend): add auth module with JWT login"
git push origin feat/auth-backend

git checkout -b feat/dashboard-shell
git add packages/dashboard/src/components/layout/
git commit -m "feat(dashboard): add studio layout shell with sidebar"
git push origin feat/dashboard-shell
```

## URLs Development

| Service | URL |
|---------|-----|
| Landing | http://localhost:3000 |
| Dashboard | http://localhost:5173 |
| Backend API | http://localhost:3001 |
| API Docs (Swagger) | http://localhost:3001/api/docs |
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |

## Quick Start Commands

```bash
# Clone & Install
git clone <repo>
cd feedcraft
npm install

# Backend
cd packages/backend
cp .env.example .env  # edit DB credentials
npm run start:dev

# Landing
cd packages/landing
npm run dev

# Dashboard
cd packages/dashboard
npm run dev

# Or from root (with turbo)
npm run dev
```

## Common Pitfalls

1. **CORS**: Backend harus allow origin dari landing & dashboard domains
2. **JWT Secret**: Pake env var, jangan hardcode
3. **Session Check**: 30s interval jangan ketambahan — pake setTimeout bukan setInterval berulang
4. **Template Data**: Simpan di backend API, jangan di frontend bundle
5. **Copy to Clipboard**: Butuh HTTPS atau localhost — fallback pake textarea
6. **History Overflow**: Batasi 50 entries di localStorage
7. **Loading State**: Setiap mode harus ada skeleton/spinner
8. **Error Boundary**: Root error handler dengan tombol "Muat Ulang" + "Hapus Data"
