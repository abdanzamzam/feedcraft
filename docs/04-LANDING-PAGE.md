# Landing Page — FeedCraft

## 1. Tech
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript

## 2. Route
| Path | Description |
|------|-------------|
| `/` | Landing page (sections) |
| `/api/config` | White-label config JSON endpoint |

## 3. Sections (Component Mapping)

### 3.1 `Header.tsx`
```
┌─────────────────────────────────────────────────────┐
│  [FC Logo] FeedCraft    Fitur Cara Showcase Harga FAQ│
│                                [🔑 Masuk Studio]    │
└─────────────────────────────────────────────────────┘
```
- Sticky header, backdrop blur saat scroll
- Nav links scroll to section (#fitur, #cara, #showcase, #harga, #faq)
- Logo: 40x40 rounded-xl, gradient violet
- "Masuk Studio" button → link ke `/studio`
- Mobile: hamburger menu

### 3.2 `Hero.tsx`
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   [Glow Orbs efek]                                  │
│                                                     │
│   ✨ Desain Visual AI                               │
│   dalam Hitungan Detik                              │
│                                                     │
│   Banner, thumbnail YouTube, story TikTok,          │
│   dan typography ads — tanpa Canva, tanpa           │
│   Photoshop, tanpa desainer.                        │
│                                                     │
│   [Mulai Sekarang →]   [🎬 Lihat Demo]              │
│                                                     │
│   [Demo Preview Window — mockup laptop]              │
│                                                     │
└─────────────────────────────────────────────────────┘
```
- Brand name + accent split in title
- Glow orb (big purple radial gradient)
- CTA button with glow pulse animation
- Demo preview: browser window mockup showing studio interface
- Bottom: subtle feature teaser badges

### 3.3 `Features.tsx`
```
┌─[Features Grid: 4 kolom desktop, 2 tablet, 1 mobile]─┐
│                                                        │
│  🎨 8 Generator Mode   📋 Smart Prompt   🚀 Copy-     │
│      (banner, YT,       Engine (otomatis  Paste Work-  │
│      carousel, dll)     bangun prompt)    flow (ke AI) │
│                                                        │
│  🖌️ 48+ Template   🌙 Dark Mode UI       🎯 Optimized  │
│      Preset (click     (modern, clean,    Prompt Rules  │
│      to auto-fill)     responsive)        (DALL-E dll)  │
│                                                        │
│    [Lihat Semua Fitur →]                               │
│                                                        │
└────────────────────────────────────────────────────────┘
```
- 6 feature cards grid
- Each card: icon + title + description
- Hover: subtle violet glow border
- Bottom CTA link

### 3.4 `HowItWorks.tsx`
```
┌─[Cara Kerja: 3 Steps]─────────────────────────────┐
│                                                     │
│  [1]                [2]                [3]          │
│  Pilih Mode         Isi Form /       Generate &     │
│  ─────────          Pakai Demo      Copy Prompt     │
│  Klik 1 dari 8      Randomize demo   Copy 1 klik    │
│  generator mode     atau isi manual  → paste ke AI  │
│                                                     │
└─────────────────────────────────────────────────────┘
```
- 3 column steps
- Each: number badge, icon, title, description
- Animated connectors between steps
- Bottom: "Ya, semudah itu" tagline

### 3.5 `Showcase.tsx`
```
┌─[Showcase / Demo Preview]────────────────────────┐
│                                                    │
│  Lihat Hasilnya                                    │
│                                                    │
│  ┌──────────────────────────────┐                  │
│  │                              │   [Banner]       │
│  │  [Preview video/image        │   [Thumbnail]    │
│  │   of generated examples]     │   [Ads]          │
│  │                              │   [Carousel]     │
│  └──────────────────────────────┘                  │
│                                                    │
│  [🎬 Tonton Tutorial Lengkap]                     │
│                                                    │
└────────────────────────────────────────────────────┘
```
- Tab switcher (Banner, Thumbnail, Ads, Carousel)
- Visual preview for each mode
- "Tonton Tutorial" CTA
- Auto-rotating showcase carousel

### 3.6 `Pricing.tsx`
```
┌─[Harga]──────────────────────────────────────────┐
│                                                    │
│  [Basic]                           [Reseller]      │
│  ┌────────────────┐               ┌──────────────┐│
│  │  Rp 50.000     │               │ Rp 290.000    ││
│  │  ~~700.000~~   │               │ ~~2.000.000~~ ││
│  │                │               │              ││
│  │ ✓ All 8 modes  │               │ ✓ All Basic  ││
│  │ ✓ Export       │               │ ✓ Hak Jual   ││
│  │ ✓ Update       │               │   100% profit ││
│  │                │               │ ✓ Whitelabel  ││
│  │ [BELI AKSES]   │               │ ✓ Spreadsheet ││
│  └────────────────┘               │   login       ││
│                                    │ ✓ 12 mode    ││
│  [Dapatkan akses reseller          │ ✓ 4 Affiliate ││
│   dan jual ke klien sendiri]       │   Tools       ││
│                                    │ ✓ Tool ganti  ││
│  👥 Referral: Rp35rb/signup        │   password    ││
│                                    └──────────────┘│
│                                                    │
└────────────────────────────────────────────────────┘
```
- 2 card layout (Basic vs Reseller)
- Original price strikethrough
- Feature checklist (reseller lebih panjang)
- CTA button per tier dengan link payment
- Affiliate note: "Dapatkan Rp35.000 per referral"
- Early Access / Pre-order badge jika belum launch

### 3.7 `Faq.tsx`
```
┌─[FAQ: Accordion]──────────────────────────────────┐
│                                                    │
│  ❓ Apa itu FeedCraft?                             │
│  ❓ Apakah saya perlu bisa desain?                  │
│  ❓ AI apa yang didukung?                           │
│  ❓ Bayar sekali atau bulanan?                      │
│  ❓ Bisa dijual lagi?                               │
│  ❓ Cara akses setelah bayar?                       │
│                                                    │
└────────────────────────────────────────────────────┘
```
- Accordion: click to expand
- Smooth open/close animation
- Each: question → detailed answer

### 3.8 `Footer.tsx`
```
┌─[Footer]─────────────────────────────────────────┐
│                                                    │
│  [FC Logo] FeedCraft                               │
│  AI Design Studio · v1.0                           │
│                                                    │
│  Instagram  Twitter  Facebook  TikTok              │
│                                                    │
│  © 2026 FeedCraft. All rights reserved.            │
│                                                    │
└────────────────────────────────────────────────────┘
```
- Logo + tagline
- Social links (icons)
- Copyright

## 4. Data Flow

### 4.1 White-label Config
```typescript
// GET /api/config → returns:
interface SiteConfig {
  brandName: string;
  tagline: string;
  logoUrl: string;
  accentColor: string;
  bgColor: string;
  paymentUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  price: string;
  priceStrike: string;
  resellerPrice: string;
  resellerStrike: string;
  resellerPaymentUrl: string;
  affiliatePerSignup: number;
  chatgptUrl: string;
  gptUrl: string;
}
```

Load di layout.tsx via `fetch('/api/config')` atau langsung dari env vars.

### 4.2 Analytics
```tsx
// Meta Pixel (Facebook) — di layout.tsx
<Script id="meta-pixel" strategy="afterInteractive">
  {`
  !function(f,b,e,v,n,t,s)
  {...}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
  fbq('track', 'PageView');
  `}
</Script>
<noscript>
  <img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_META_PIXEL_ID}&ev=PageView&noscript=1" />
</noscript>
```

### 4.3 SEO
```tsx
// layout.tsx — metadata export (Next.js App Router)
export const metadata: Metadata = {
  title: config.brandName + ' — Instant Design Studio',
  description: 'Buat banner, thumbnail YouTube, dan typography ads profesional dalam hitungan detik.',
  openGraph: {
    title: config.brandName + ' — Instant Design Studio',
    description: 'Visual iklan profesional dalam hitungan detik. Tanpa Canva, tanpa Photoshop, tanpa desainer.',
    images: [{ url: '/brand/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: config.brandName,
    description: 'Konten desain profesional dalam hitungan detik.',
    images: ['/brand/og-image.png'],
  },
};
```

### 4.4 Whitelabel Config Flow
Landing page mengambil config dari server endpoint atau env vars:
```typescript
// lib/config.ts
import { SiteConfig } from './types';

export function getConfig(): SiteConfig {
  return {
    brandName: process.env.NEXT_PUBLIC_BRAND_NAME || 'FeedCraft',
    tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE || 'AI Design Studio · v1.0',
    logoUrl: process.env.NEXT_PUBLIC_LOGO_URL || '/brand/logo.png',
    accentColor: process.env.NEXT_PUBLIC_ACCENT_COLOR || '#7c3aed',
    bgColor: process.env.NEXT_PUBLIC_BG_COLOR || '#0b0b12',
    paymentUrl: process.env.NEXT_PUBLIC_PAYMENT_URL_BASIC || '#',
    // ...
  };
}
```

Atau fetch dari API:
```typescript
// GET /api/config
const config = await fetch('/api/config').then(r => r.json());
```

## 5. Component Props

### 5.1 Header
```tsx
interface HeaderProps {
  config: SiteConfig;
}
```

### 5.2 Pricing
```tsx
interface PricingCardProps {
  tier: 'basic' | 'reseller';
  price: string;
  strikePrice: string;
  features: string[];
  ctaLabel: string;
  paymentUrl: string;
  accent?: boolean;
}
```

### 5.3 Faq
```tsx
interface FaqItem {
  question: string;
  answer: string;
}
interface FaqProps {
  items: FaqItem[];
}
```
