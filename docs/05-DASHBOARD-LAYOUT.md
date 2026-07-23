# Dashboard — FeedCraft Studio

## 1. Tech
- Vite + React 18
- TypeScript
- Tailwind CSS
- Zustand (state management)
- React Router

## 2. Auth Gate

```tsx
// Pseudocode auth flow
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginDialog />} />
          <Route path="/studio" element={<ProtectedRoute />}>
            <Route index element={<StudioLayout />} />
            <Route path="banner" element={<BannerForm />} />
            <Route path="carousel" element={<CarouselForm />} />
            {/* ... */}
          </Route>
          <Route path="/" element={<Navigate to="/studio" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
```

### 2.1 AuthProvider
```tsx
interface AuthState {
  email: string;
  token: string;
  expiresAt: number;
}

interface AuthContext {
  session: AuthState | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
  expiresInDays: number;
}
```
- Login: POST `/api/auth/login` → JWT token
- Session di localStorage `fc_session_v1`
- Auto-fetch user data (`/api/auth/me`)
- 3 days expiry, periodic check setiap 30s
- Logout: clear localStorage

### 2.2 LoginDialog (`LoginDialog.tsx`)
```
┌─────────────────────────────────────┐
│                                     │
│   [FC Logo]                         │
│                                     │
│   FeedCraft Studio                  │
│   AI Design Studio · v1.0           │
│                                     │
│   ── Login ──                      │
│                                     │
│   Email                             │
│   [✉️ email@kamu.com]              │
│                                     │
│   Password                          │
│   [🔒 ............]  [👁️ show]    │
│                                     │
│   [❌ Error message]                │
│                                     │
│   [MASUK]                           │
│                                     │
│   Belum punya akses?                │
│   [Beli Akses →]                    │
│                                     │
└─────────────────────────────────────┘
```

---

## 3. Studio Layout

### 3.1 Shell Layout (`Shell.tsx`)
```
┌──────────────────────────────────────────────────┐
│  [Header: 48px]                                   │
│  ┌──────┬───────────────────────────────────────┐│
│  │Side │ [Mode Name]     [Settings] [Theme] [Logout] │
│  │bar  │                                        ││
│  │ 64px│  ┌────────────────────────────────────┐││
│  │     │  │  Content Area (flex)                │││
│  │     │  │  ┌──────┬────────┬──────────────┐  │││
│  │     │  │  │Form  │Template│ Preview       │  │││
│  │     │  │  │Panel │Picker  │ + Copy        │  │││
│  │     │  │  │      │(scroll)│ (sticky)      │  │││
│  │     │  │  └──────┴────────┴──────────────┘  │││
│  │     │  └────────────────────────────────────┘││
│  └──────┴───────────────────────────────────────┘│
└──────────────────────────────────────────────────┘
```

### 3.2 Sidebar (`Sidebar.tsx`)
```
┌─────────────────────┐
│  [FC Logo]           │
│  ─────────────────   │
│                       │
│  🎨   ▸ Design Feeds  │
│  📊     Carousel      │
│  🗂️     9 Grid        │
│  ▶️     YouTube       │
│  💬     Typography    │
│  ✍️     Copywriting   │
│  🪪     Face Card     │
│  🍽️     Menu F&B      │
│                       │
│  ───── Reseller ──── │
│  🏷️     Logo Affiliate│
│  👔     Try-On Affil  │
│  ⭐     Review Affil  │
│  🎬     Storyboard    │
│                       │
│  ─────────────────   │
│  ⚙️     Settings      │
│  🗑️     Clear Data    │
└─────────────────────┘
```
- Vertical icons (64px width)
- Active mode: violet bg + left border accent
- Hover: subtle bg highlight
- **Reseller section visible hanya untuk user tier reseller**
- Bottom: settings, clear data icons
- Mobile: bottom nav bar (ikon horizontal)

### 3.3 Header (`Header.tsx`)
```
┌──────────────────────────────────────────────────┐
│  [=] (toggle sidebar on mobile)                   │
│                                                    │
│  / Studio > Design Feeds                          │
│                                                    │
│  🌙 ☀️  [theme toggle]  [👤 email@...]  [Logout] │
└──────────────────────────────────────────────────┘
```

### 3.4 Settings Modal (`SettingsModal.tsx`)
- Theme toggle (dark/light)
- Clear all history
- Account info (email, tier, expires)
- Logout

---

## 4. Studio 3-Panel Layout

### 4.1 Form Panel (`FormPanel.tsx`)
- Sections with step labels (A, B, C, D)
- Dynamic forms per mode
- Scrollable
- "Randomize Demo" button at top
- Template quick-select at top

### 4.2 Template Picker (`TemplatePicker.tsx`)
```
┌─[Pilih Template]─────────────────────────────────┐
│  [category tabs: All, Fashion, Food, Tech, ...]   │
│                                                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│  │      │ │      │ │      │ │      │             │
│  │ img  │ │ img  │ │ img  │ │ img  │             │
│  │      │ │      │ │      │ │      │             │
│  │Fashion│ │ Food │ │ Tech │ │Beauty│             │
│  │ Bag   │ │ Menu │ │ App  │ │ Prod │             │
│  └──────┘ └──────┘ └──────┘ └──────┘             │
│                                                    │
│  "8 template siap pakai · klik untuk auto-fill"   │
└────────────────────────────────────────────────────┘
```
- Grid of template cards with thumbnails
- Category filter tabs
- Click → auto-fill all form fields
- Active template indicator

### 4.3 Preview Panel (`PreviewPanel.tsx`)
```
┌─[Prompt Preview]────────────────────────────────┐
│                                                    │
│  ▸ task_type: commercial_banner_generation         │
│  ▸ template  : ready                               │
│  ▸ model     : DALL-E / Midjourney                 │
│  ▸ tokens    : 1,240 chars · 28 lines              │
│                                                    │
│  ┌──────────────────────────────────────┐          │
│  │ [Prompt Text Box — monospace]        │          │
│  │                                      │          │
│  │ === TASK ===                         │          │
│  │ A professional promotional banner    │          │
│  │ for ...                              │          │
│  │                                      │          │
│  │ === ART DIRECTION ===                │          │
│  │ Style: Luxury Editorial              │          │
│  │ ...                                  │          │
│  └──────────────────────────────────────┘          │
│                                                    │
│  ┌────────────────────────────────────┐            │
│  │  📋 Copy Prompt  [Ctrl+C]          │            │
│  └────────────────────────────────────┘            │
│                                                    │
│  💡 Paste ke ChatGPT > Buat Gambar >   │          │
│     upload foto produk > Enter        │          │
│                                                    │
└────────────────────────────────────────────────────┘
```
- Real-time prompt preview (updates as form changes)
- Character + line count
- Metadata: mode, template status
- **Copy button** with toast notification
- Hint: "Paste ke ChatGPT..."
- Direct links: ChatGPT / Custom GPT

### 4.4 History Drawer (`HistoryDrawer.tsx`)
```
┌─[History]────────────────────────────────────────┐
│  [🗑️ Clear All]                                  │
│                                                    │
│  [Banner] Fashion Brand — 2 jam lalu              │
│  [YT Thumb] Tech Review — 5 jam lalu              │
│  [Carousel] Product Launch — kemarin              │
│  ...                                              │
│                                                    │
│  Click → restore form state                        │
│                                                    │
└────────────────────────────────────────────────────┘
```
- Stores `{ id, mode, prompt, formState, timestamp }`
- Persisted in localStorage
- Click item → restore form to that state
- Clear all button
- Slide-in drawer from right
