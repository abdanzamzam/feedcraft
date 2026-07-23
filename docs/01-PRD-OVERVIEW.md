# PRD — AutoFeeds Replica (Project Codename: "FeedCraft")

## 1. Ringkasan

Replikasi lengkap **autofeeds.id** — sebuah AI Prompt Studio yang memungkinkan user
membuat prompt visual terstruktur untuk DALL-E / Midjourney tanpa skill desain.

### Value Proposition
> "Buat banner, thumbnail YouTube, typography ads, dan konten visual profesional
> dalam hitungan detik. Tanpa designer, tanpa Canva, tanpa Photoshop."

### Cara Kerja (Core Loop)
1. User isi form (brand, style, produk, copy)
2. System generate **structured prompt** optimized untuk AI Image Generator
3. User **Copy prompt** → paste ke ChatGPT / DALL-E / Midjourney
4. AI yang bikin gambar finalnya

### Model Bisnis
| Tier | Harga | Fitur |
|------|-------|-------|
| **Basic** | Rp 50.000 | Akses semua generator, prompt export, lifetime update |
| **Reseller** | Rp 290.000 | Basic + hak jual 100%, whitelabel lengkap |

## 2. Arsitektur Project

```
feedcraft/
├── landing/          # Next.js 14 — Landing Page (public)
│   ├── app/
│   ├── components/
│   └── public/
├── dashboard/        # Vite + React — Dashboard/Aplikasi (member only)
│   ├── src/
│   │   ├── components/
│   │   ├── modes/        # 8+ generator modes
│   │   ├── prompt-engine/ # Core prompt builder
│   │   └── store/
│   └── public/
├── backend/          # NestJS — API Server
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── templates/
│   │   ├── prompts/
│   │   └── payments/
│   └── ormconfig.ts
└── docs/             # Dokumentasi
```

## 3. Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Landing Page | Next.js 14 (App Router), Tailwind CSS |
| Dashboard | Vite + React 18, Tailwind CSS, Zustand |
| Backend | NestJS, TypeORM, PostgreSQL |
| Auth | JWT + bcrypt (password) |
| Cache | Redis (optional) |
| Payment | Mayar (asli) / Midtrans / Xendit |
| Analytics | Meta Pixel (Facebook) |
| Deployment | Vercel (landing) + VPS Docker (dashboard + BE) |

## 4. Fitur Lengkap (Replikasi Total)

### A. Landing Page (Public)
- [x] Header navigasi (sticky, blur)
- [x] Hero section — brand tagline + CTA
- [x] Fitur section — cards fitur utama
- [x] Cara Kerja section — step-by-step
- [x] Showcase / Demo preview
- [x] Pricing section (Basic + Reseller)
- [x] FAQ section
- [x] Footer — social links, brand
- [x] Meta Pixel / Analytics
- [x] White-label config via env vars

### B. Auth System
- [x] Login page/overlay
- [x] Email + password login
- [x] JWT-based session (3 hari expiry)
- [x] Email whitelist (hanya user terdaftar bisa login)
- [x] Logout
- [x] Session persistence (localStorage / httpOnly cookie)

### C. Dashboard — 12 Generator Modes (8 Regular + 4 Affiliate)

**Basic Tier:** 8 modes
**Reseller Tier:** 12 modes (8 + 4 Affiliate Tools)

#### 1. Design Feeds (Banner)
Form fields:
- Brand name, tagline, description
- Banner style (professional, luxury, playful, dll)
- Layout type
- Image count & position
- Human element (character, pose, framing)
- CTA text & style
- Trust badges (rating, sold count)
- Color palette (preset + custom HEX)
- Aspect ratio (4:5, 1:1, 9:16, 16:9, dll)
- Style, lighting, design style
- Negative prompts (anti-generic AI look)

#### 2. Carousel Feeds
- Template type (news, product launch, tutorial, story, dll)
- Total slides (3-7)
- Per-slide content management
- Brand info
- Visual style & consistency settings
- News content (for news template)
- CTA per slide

#### 3. 9 Feed Konsisten (Grid)
- Brand name
- Product info
- Grid theme
- Color consistency
- 9-post visual strategy
- Typography & mood

#### 4. YouTube Thumbnail
- Title / headline
- Channel name
- Mood (cinematic, energetic, mysterious, dll)
- Lighting description
- Camera system
- Composition rules
- Thumbnail-specific constraints

#### 5. Typography Ads
- Quote / hook text
- Font mood (bold, elegant, playful, dll)
- Energy level
- Layout style
- Color palette
- Background style

#### 6. Copy Writing
- Product description
- Target audience
- Problem / solution
- Unique selling point
- Platform (Instagram, TikTok, LinkedIn, dll)
- Tone (professional, casual, urgent, dll)
- Pain points
- Benefits

#### 7. Face Card
- Sub-type (personal, corporate, creative, dll)
- Name & title
- Style direction (corporate, creative, luxury, dll)
- Color analysis
- Makeup/styling hints
- Background/environment

#### 8. Menu F&B
- Brand / resto name
- Business type
- Menu items (nama, deskripsi, harga)
- Layout type
- Design theme
- Photography style
- Contact info & CTA

#### 9. Logo Affiliate (Reseller only)
- Brand name
- Logo style (minimal, mascot, modern, dll)
- Color palette
- Industry

#### 10. Try-On Affiliate (Reseller only)
- Product name & category
- Product images
- Style direction
- Human element

#### 11. Review Affiliate (Reseller only)
- Product name
- Review type (before-after, problem-solution, expectation vs reality)
- Verified badge
- Social proof

#### 12. Storyboard Affiliate (Reseller only)
- Product name
- Scene-by-scene description
- Shot list + caption otomatis

### D. Reseller Specific Features
- [x] File website lengkap + login system (siap upload, tanpa coding)
- [x] Jual ulang sepuasnya — 100% profit
- [x] Panduan setup + tool ganti password (tanpa coding)
- [x] Rebrand bebas: nama, logo, warna, harga, link pembayaran
- [x] Login pelanggan pakai Google Spreadsheet — tanpa biaya bulanan/server/API
- [x] 12 mode (8 regular + 4 affiliate tools)
- [x] Update fitur ke depan

### E. Template System
- [x] ~48 industry preset templates
- [x] Categorized per mode
- [x] Click template → auto-fill form
- [x] Template preview thumbnails
- [x] Custom preset save (user-defined)

### F. Prompt Engine (Core)
- [x] Build structured prompt dari form + template
- [x] Include DALL-E / Midjourney optimization rules
- [x] Negative prompt builder (anti generic AI look)
- [x] Aspect ratio configuration
- [x] Brand color injection
- [x] Copy to clipboard
- [x] Prompt history (localStorage)
- [x] Character count & line count
- [x] Export history (JSON download)
- [x] Clear history

### G. User Experience
- [x] Dark theme default
- [x] Light mode toggle
- [x] Responsive layout
- [x] Animated transitions
- [x] Glow effects & modern UI
- [x] Demo video preview (showcase)
- [x] Randomize demo data
- [x] Template picker with images
- [x] Toast notification (copy success)
- [x] Error boundary (reload + clear data buttons)
- [x] Loading skeleton per mode
- [x] Bundle splitting (lazy load per mode)
- [x] Mobile: sidebar jadi bottom nav

### H. Analytics
- [x] Meta Pixel (Facebook) — landing page
- [x] PageView event
- [x] Pixel ID configurable via env

## 5. Non-Functional Requirements
- Bundle splitting (lazy load per mode)
- Loading states (skeleton/spinner)
- Error boundary
- Mobile responsive
- SEO optimized landing page
- Fast first load (Next.js SSR untuk landing)

## 6. Data Model (Core)

```typescript
// User
User {
  id: UUID
  email: string (unique)
  passwordHash: string
  name?: string
  tier: 'basic' | 'reseller'
  isActive: boolean
  createdAt: Date
  expiresAt: Date | null
}

// Template
Template {
  id: UUID
  mode: ModeType
  name: string
  category: string
  preset: JSONB
  thumbnail: string
  sortOrder: number
  isActive: boolean
}

// Prompt History (client-side localStorage, optional server sync)
PromptHistory {
  id: string
  mode: ModeType
  prompt: string
  formState: JSONB
  createdAt: Date
}

// Payment
Payment {
  id: UUID
  userId: UUID
  amount: number
  tier: string
  status: 'pending' | 'success' | 'failed'
  externalId: string
  createdAt: Date
}
```

## 7. Prompt Engine Architecture

```
Form State (JSON)
      │
      ▼
Template Override (optional)
      │
      ▼
[Prompt Sections Builder]
  ├── Task Declaration
  ├── Brand Elements
  ├── Art Direction
  ├── Layout / Composition
  ├── Color Palette
  ├── Typography System
  ├── Human Element (if enabled)
  ├── Negative Rules (anti generic)
  └── Critical Instructions
      │
      ▼
Final Prompt String → Copy to Clipboard
```

## 8. Milestone

| Phase | Timeline | Deliverable |
|-------|----------|-------------|
| Phase 1: Foundation | Week 1-2 | Backend setup, DB schema, auth, landing page skeleton |
| Phase 2: Core Studio | Week 3-4 | Dashboard layout, 3 modes (banner, thumbnail, typography), prompt engine |
| Phase 3: All Modes | Week 5-6 | All 8 modes + carousel, grid, copy, face card, menu |
| Phase 4: Template System | Week 7 | 48 templates, template picker, randomize |
| Phase 5: Payment & Polish | Week 8 | Midtrans/Xendit, whitelabel, optimasi, deploy |
