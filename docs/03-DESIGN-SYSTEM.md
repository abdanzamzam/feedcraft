# Design System — FeedCraft

## 1. Design Philosophy

| Asli (AutoFeeds) | FeedCraft (Kita) |
|------------------|------------------|
| Dark theme, red accent (merah #ef4444) | Dark theme, **electric violet** accent (#7c3aed) |
| Background: near-black (#0a0405) | Background: deep navy (#0b0b12) |
| "F" logo | **"FC"** logo (FeedCraft) |
| Sharp corners + soft glow | **Softer rounded corners** + glassmorphism |
| Red glow effect | **Purple/violet glow** |
| Inter font | **Inter + Plus Jakarta Sans** |

## 2. Color System

### 2.1 Tema Dark (Default)

```css
:root {
  /* Brand Colors */
  --accent: #7c3aed;           /* Electric Violet */
  --accent-light: #a78bfa;     /* Soft Violet */
  --accent-deep: #4c1d95;      /* Deep Purple */
  --accent-soft: rgba(124, 58, 237, 0.20);

  /* Surfaces */
  --bg: #0b0b12;               /* deep navy background */
  --bg-deep: #06060c;          /* deepest bg */
  --bg-panel: #11111e;         /* card/panel surface */
  --bg-elev: #1a1a2e;          /* elevated surface */

  /* Text */
  --text: #f0f0f5;             /* primary text */
  --text-dim: #8b8ba3;         /* dimmed text */
  --text-mut: #6b6b83;         /* muted text */
  --text-inverse: #0b0b12;     /* text on accent bg */

  /* Borders */
  --border: rgba(124, 58, 237, 0.22);
  --border-strong: rgba(124, 58, 237, 0.42);

  /* Shadows */
  --shadow-glow: 0 0 24px rgba(124, 58, 237, 0.4);
  --shadow-panel: 0 4px 24px rgba(0, 0, 0, 0.4);
}
```

### 2.2 Tema Light (Optional — untuk /studio)

```css
.theme-light {
  --accent: #7c3aed;
  --accent-light: #a78bfa;
  --accent-deep: #5b21b6;
  --accent-soft: rgba(124, 58, 237, 0.12);

  --bg: #fafafa;
  --bg-deep: #f0f0f5;
  --bg-panel: #ffffff;
  --bg-elev: #f5f5fa;

  --text: #1a1a2e;
  --text-dim: #6b6b83;
  --text-mut: #9a9ab0;
  --text-inverse: #ffffff;

  --border: rgba(124, 58, 237, 0.15);
  --border-strong: rgba(124, 58, 237, 0.3);

  --shadow-panel: 0 2px 12px rgba(0, 0, 0, 0.08);
}
```

### 2.3 Status Colors
```css
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--info: #3b82f6;
```

## 3. Typography

### 3.1 Font Family
```css
--font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### 3.2 Font Sizes
```css
--text-xs: 0.625rem;    /* 10px */
--text-sm: 0.75rem;     /* 12px */
--text-base: 0.875rem;  /* 14px */
--text-md: 1rem;        /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 2rem;       /* 32px */
--text-4xl: 2.5rem;     /* 40px */
```

### 3.3 Font Weights
```css
--weight-normal: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;
--weight-extrabold: 800;
```

### 3.4 Letter Spacing
```css
--tracking-wider: 0.08em;
--tracking-widest: 0.12em;
--tracking-mono: 0.04em;
```

---

## 4. Component Tokens

### 4.1 Spacing
```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
```

### 4.2 Border Radius
```css
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 14px;
--radius-xl: 20px;
--radius-full: 9999px;
```

### 4.3 Shadows
```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.35);
--shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.45);
--shadow-glow: 0 0 20px rgba(124, 58, 237, 0.35);
--shadow-panel: 0 4px 24px rgba(0, 0, 0, 0.5);
```

### 4.4 Animation
```css
--transition-fast: 150ms ease;
--transition-normal: 250ms ease;
--transition-slow: 400ms ease;

/* Keyframes */
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(124, 58, 237, 0.35); }
  50% { box-shadow: 0 0 36px rgba(124, 58, 237, 0.6); }
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 5. Component Spec

### 5.1 Button (`<Button />`)
```tsx
// Variants: primary | secondary | ghost
// Sizes: sm | md | lg
// Props: variant, size, loading, disabled, fullWidth, icon, href
```

| Variant | Style |
|---------|-------|
| Primary | Gradient accent → accent-deep, white text, shadow glow |
| Secondary | Transparent, border accent, accent text on hover |
| Ghost | Transparent, text-mut, hover text-accent |

### 5.2 Card (`<Card />`)
```tsx
// Variants: panel | elevated | interactive
// Panel: bg-panel, border, shadow-sm
// Elevated: bg-elev, border-strong, shadow-md
// Interactive: hover:-translate-y-0.5, hover:border-strong
```

### 5.3 Input (`<Input />`)
```tsx
// Styling:
// bg-bg-deep, border border-border, rounded-lg (10px)
// focus:border-accent, focus:shadow-[0_0_0_2px_var(--accent-soft)]
// placeholder:text-mut
// disabled:opacity-50, disabled:cursor-not-allowed
```

### 5.4 Select (`<Select />`)
Same as Input but with dropdown. Custom chevron icon.

### 5.5 Toggle / Switch
```tsx
// Track: w-10 h-5 rounded-full
// When on: bg-accent
// When off: bg-bg-deep border border-border
// Thumb: w-4 h-4 rounded-full bg-white shadow, transition translate
```

### 5.6 ImageUpload
```tsx
// Styling:
// - Drag & drop zone: dashed border, border-border, rounded-lg
// - Hover: border-accent, bg-accent-sm
// - Preview: thumbnail grid, each with remove button
// - File type: image only (png, jpg, webp)
// - Max size: 5MB per file
// - Max count: 6 files
// Props: files, onChange, maxCount, disabled
```

### 5.7 Badge
```css
-- Variants: default | accent | success | warning | error
-- Default: bg-bg-elev text-text-mut
-- Accent: bg-accent-soft text-accent
```

### 5.7 Toast
```tsx
// Types: success | error | info
// Styling:
// - Fixed bottom-right, z-50
// - Success: bg-green-900/90 border-green-500
// - Error: bg-red-900/90 border-red-500
// - Auto-dismiss 3s
// - Slide-in animation from right
// Props: message, type, onDismiss
```

### 5.8 Skeleton
```css
-- shimmer animation: 
  background: linear-gradient(90deg, bg-panel 25%, bg-elev 50%, bg-panel 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
```

---

## 6. Layout Tokens

### 6.1 Dashboard Layout
```
┌────────────────────────────────────┐
│  Header (sticky)                    │
│  ├── Logo + Brand Name              │
│  ├── Mode Title + Status            │
│  └── Theme toggle + Logout          │
├──────┬─────────────────────────────┤
│Side │  Main Area                    │
│bar  │  ┌─────┬────────┬────────┐   │
│     │  │Form │Template│Preview │   │
│(60px)│  │Panel│Picker  │Panel   │   │
│icons │  │     │        │+ Copy  │   │
│      │  │     │        │Button  │   │
└──────┴──┴─────┴────────┴────────┘   │
│  Notification Bar (optional)        │
└──────────────────────────────────────┘
```

### 6.2 Mode Sidebar Items
```
┌────────────────────┐
│  🎨 Design Feeds   │ ← active: bg-accent-sm, border-l-2
│  📊 Carousel       │
│  🗂️ 9 Grid         │
│  ▶️ YouTube         │
│  💬 Typography     │
│  ✍️ Copywriting    │
│  🪪 Face Card      │
│  🍽️ Menu F&B       │
└────────────────────┘
```

---

## 7. Tailwind Config Extension

```ts
// tailwind.config extension
const config = {
  extend: {
    colors: {
      accent: {
        DEFAULT: '#7c3aed',
        light: '#a78bfa',
        deep: '#4c1d95',
        soft: 'rgba(124, 58, 237, 0.20)',
        sm: 'rgba(124, 58, 237, 0.10)',
      },
      bg: {
        DEFAULT: '#0b0b12',
        deep: '#06060c',
        panel: '#11111e',
        elev: '#1a1a2e',
      },
      text: {
        DEFAULT: '#f0f0f5',
        dim: '#8b8ba3',
        mut: '#6b6b83',
      },
      border: {
        DEFAULT: 'rgba(124, 58, 237, 0.22)',
        strong: 'rgba(124, 58, 237, 0.42)',
      },
    },
    fontFamily: {
      sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    },
    boxShadow: {
      glow: '0 0 24px rgba(124, 58, 237, 0.4)',
      panel: '0 4px 24px rgba(0, 0, 0, 0.5)',
      'glow-sm': '0 0 12px rgba(124, 58, 237, 0.3)',
    },
    animation: {
      'glow-pulse': 'glow-pulse 1.4s ease-in-out infinite',
      'fade-in': 'fade-in 0.3s ease',
      'slide-up': 'slide-up 0.4s ease',
    },
  },
};
```
