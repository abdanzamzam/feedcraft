# Project Structure — FeedCraft Monorepo

```
feedcraft/
├── .github/
│   └── workflows/
│       └── ci.yml
├── packages/
│   ├── landing/             # Next.js 14 (Landing Page)
│   ├── dashboard/           # Vite + React (Dashboard/Studio)
│   └── backend/             # NestJS (API Server)
├── docs/                    # Dokumentasi
├── .gitignore
├── .env.example
├── package.json             # Root workspace (npm workspaces)
├── turbo.json               # Turborepo config
├── README.md
└── LICENSE
```

## Root package.json (Monorepo)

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
    "clean": "turbo clean"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  }
}
```

## Package: `packages/landing/`

### Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript

### Folder Structure
```
packages/landing/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/
│       └── config/route.ts     # white-label config endpoint
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Showcase.tsx
│   ├── Pricing.tsx
│   ├── Faq.tsx
│   ├── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Badge.tsx
├── lib/
│   ├── config.ts            # white-label config reader
│   └── constants.ts
├── public/
│   ├── brand/
│   ├── landing/
│   └── assets/
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Routes
| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/api/config` | White-label config (brand name, colors, links) |

---

## Package: `packages/dashboard/`

### Tech Stack
- Vite + React 18
- Tailwind CSS
- Zustand (state management)
- TypeScript

### Folder Structure
```
packages/dashboard/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Shell.tsx
│   │   ├── auth/
│   │   │   ├── LoginDialog.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── AuthProvider.tsx
│   │   ├── studio/
│   │   │   ├── FormPanel.tsx
│   │   │   ├── PreviewPanel.tsx
│   │   │   ├── TemplatePicker.tsx
│   │   │   ├── RandomizeButton.tsx
│   │   │   ├── CopyButton.tsx
│   │   │   ├── HistoryDrawer.tsx
│   │   │   └── SettingsModal.tsx
│   │   ├── prompt/
│   │   │   ├── PromptPreview.tsx
│   │   │   └── PromptSection.tsx
│   │   ├── fields/
│   │   │   ├── TextInput.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Toggle.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   ├── ImageUpload.tsx
│   │   │   └── Textarea.tsx
│   │   └── ui/
│   │       ├── Icon.tsx
│   │       ├── Loading.tsx
│   │       ├── Toast.tsx
│   │       └── Skeleton.tsx
│   ├── modes/
│   │   ├── index.ts
│   │   ├── banner/
│   │   │   ├── BannerForm.tsx
│   │   │   ├── BannerPrompt.ts
│   │   │   ├── BannerTypes.ts
│   │   │   └── BannerPreview.tsx
│   │   ├── carousel/
│   │   │   ├── CarouselForm.tsx
│   │   │   ├── CarouselPrompt.ts
│   │   │   └── CarouselTypes.ts
│   │   ├── gridfeed/
│   │   │   ├── GridFeedForm.tsx
│   │   │   ├── GridFeedPrompt.ts
│   │   │   └── GridFeedTypes.ts
│   │   ├── thumbnail/
│   │   │   ├── ThumbnailForm.tsx
│   │   │   ├── ThumbnailPrompt.ts
│   │   │   └── ThumbnailTypes.ts
│   │   ├── typography/
│   │   │   ├── TypographyForm.tsx
│   │   │   ├── TypographyPrompt.ts
│   │   │   └── TypographyTypes.ts
│   │   ├── copywriting/
│   │   │   ├── CopywritingForm.tsx
│   │   │   ├── CopywritingPrompt.ts
│   │   │   └── CopywritingTypes.ts
│   │   ├── facecard/
│   │   │   ├── FaceCardForm.tsx
│   │   │   ├── FaceCardPrompt.ts
│   │   │   └── FaceCardTypes.ts
│   │   └── menufb/
│   │       ├── MenuFBForm.tsx
│   │       ├── MenuFBPrompt.ts
│   │       └── MenuFBTypes.ts
│   └── lib/
│       ├── prompt-engine.ts     # Core prompt builder
│       ├── templates.ts         # Template data
│       ├── api.ts               # API client
│       ├── auth.ts              # Auth context
│       ├── history.ts           # History management
│       └── utils.ts
├── public/
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Routes (Client-side)
| Route | Handler |
|-------|---------|
| `/` | Landing page (redirect to studio if authenticated) |
| `/login` | Login dialog |
| `/studio` | Dashboard (protected — redirect ke login if not auth) |

---

## Package: `packages/backend/`

### Tech Stack
- NestJS
- TypeORM
- PostgreSQL
- Redis (optional, for caching)
- JWT (auth)
- Swagger (API docs)

### Folder Structure
```
packages/backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── config/
│   │   ├── database.config.ts
│   │   └── app.config.ts
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.guard.ts
│   │   ├── dto/
│   │   │   └── login.dto.ts
│   │   └── strategies/
│   │       └── jwt.strategy.ts
│   ├── users/
│   │   ├── user.module.ts
│   │   ├── user.entity.ts
│   │   ├── user.service.ts
│   │   └── dto/
│   │       └── create-user.dto.ts
│   ├── templates/
│   │   ├── template.module.ts
│   │   ├── template.controller.ts
│   │   ├── template.entity.ts
│   │   ├── template.service.ts
│   │   └── dto/
│   ├── payments/
│   │   ├── payment.module.ts
│   │   ├── payment.controller.ts
│   │   ├── payment.entity.ts
│   │   ├── payment.service.ts
│   │   └── dto/
│   ├── prompts/
│   │   ├── prompt.module.ts
│   │   ├── prompt.controller.ts
│   │   ├── prompt.entity.ts
│   │   ├── prompt.service.ts
│   │   └── dto/
│   ├── common/
│   │   ├── guards/
│   │   ├── decorators/
│   │   └── filters/
│   └── seed/
│       ├── seed.ts
│       └── seed-data.ts
├── test/
├── nest-cli.json
├── tsconfig.json
├── tsconfig.build.json
├── package.json
└── Dockerfile
```

### API Endpoints

#### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login (email + password) |
| POST | `/api/auth/register` | Register (admin only) |
| GET | `/api/auth/me` | Get current user session |
| POST | `/api/auth/logout` | Logout |

#### Users (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create user (give access) |
| PATCH | `/api/users/:id` | Update user tier/status |
| DELETE | `/api/users/:id` | Remove user access |

#### Templates
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/templates` | List all templates |
| GET | `/api/templates/:mode` | List templates by mode |
| GET | `/api/templates/:id` | Get template detail |
| POST | `/api/templates` | Create template |
| PUT | `/api/templates/:id` | Update template |
| DELETE | `/api/templates/:id` | Delete template |

#### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payments/create` | Create payment link |
| POST | `/api/payments/webhook` | Midtrans/Xendit webhook |
| GET | `/api/payments/:userId` | Get payment history |

#### Prompts (User history — optional server sync)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/prompts` | Get user prompt history |
| POST | `/api/prompts` | Save prompt to history |
| DELETE | `/api/prompts/:id` | Delete prompt |

---

## Git Workflow

```bash
# Initial setup
git init
git add .
git commit -m "chore: initial monorepo setup with turbo"

# Per feature
git checkout -b feat/banner-mode
# ... coding ...
git add packages/dashboard/src/modes/banner/
git commit -m "feat(dashboard): add banner generator mode"

# Backend feature
git checkout -b feat/auth-backend
git add packages/backend/src/auth/
git commit -m "feat(backend): add auth module with JWT"

# Landing
git checkout -b feat/landing-hero
git add packages/landing/components/Hero.tsx
git commit -m "feat(landing): add hero section"
```

### Branch Convention
- `main` — production-ready
- `feat/*` — fitur baru
- `fix/*` — bug fix
- `chore/*` — tooling, config, refactor
- `docs/*` — dokumentasi

### Commit Convention (Conventional Commits)
- `feat:` — fitur baru
- `fix:` — bug fix
- `chore:` — tooling/config
- `docs:` — dokumentasi
- `refactor:` — refaktor kode
- `style:` — styling aja
