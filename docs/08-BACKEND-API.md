# Backend — NestJS API

## 1. Setup

```bash
nest new packages/backend
cd packages/backend
npm install @nestjs/typeorm typeorm pg
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
npm install @nestjs/swagger @nestjs/config
npm install class-validator class-transformer
npm install @nestjs/throttler
```

## 2. Database Schema (PostgreSQL)

### 2.1 Entity: User

```typescript
// src/users/user.entity.ts
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true })
  name: string;

  @Column({ default: 'basic' })
  tier: 'basic' | 'reseller';

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  expiresAt: Date;  // null = lifetime

  @OneToMany(() => Prompt, (prompt) => prompt.user)
  prompts: Prompt[];
}
```

### 2.2 Entity: Template

```typescript
// src/templates/template.entity.ts
@Entity('templates')
export class Template {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  mode: string;  // 'banner' | 'carousel' | etc.

  @Column()
  name: string;

  @Column()
  category: string;

  @Column('jsonb')
  preset: Record<string, any>;

  @Column({ nullable: true })
  thumbnail: string;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### 2.3 Entity: Payment

```typescript
// src/payments/payment.entity.ts
@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: string;

  @Column('decimal')
  amount: number;

  @Column()
  tier: 'basic' | 'reseller';

  @Column()
  status: 'pending' | 'success' | 'failed';

  @Column({ unique: true })
  externalId: string;  // Midtrans/Xendit order ID

  @Column({ nullable: true })
  paidAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}
```

### 2.4 Entity: Prompt (optional server sync)

```typescript
// src/prompts/prompt.entity.ts
@Entity('prompts')
export class Prompt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  user: User;

  @Column()
  userId: string;

  @Column()
  mode: string;

  @Column('text')
  prompt: string;

  @Column('jsonb', { nullable: true })
  formState: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;
}
```

### 2.5 Entity: Whitelist

```typescript
// Simple — just track allowed emails
@Entity('whitelist')
export class Whitelist {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
```

## 3. Auth Module

### 3.1 AuthService

```typescript
@Injectable()
export class AuthService {
  constructor(
    private usersRepo: Repository<User>,
    private whitelistRepo: Repository<Whitelist>,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    // 1. Check whitelist
    const whitelisted = await this.whitelistRepo.findOneBy({ email });
    if (!whitelisted?.isActive) {
      throw new UnauthorizedException('Email tidak terdaftar');
    }

    // 2. Find or create user
    let user = await this.usersRepo.findOneBy({ email });
    if (!user) {
      throw new UnauthorizedException('User belum diaktifkan');
    }

    // 3. Verify password
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Password salah');
    }

    // 4. Check active + not expired
    if (!user.isActive) {
      throw new UnauthorizedException('Akun tidak aktif');
    }
    if (user.expiresAt && user.expiresAt < new Date()) {
      throw new UnauthorizedException('Akses sudah expired');
    }

    // 5. Generate JWT
    const token = this.jwtService.sign({ 
      sub: user.id, 
      email: user.email,
      tier: user.tier,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        tier: user.tier,
        expiresAt: user.expiresAt,
      },
    };
  }
}
```

### 3.2 JWT Strategy

```typescript
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get('JWT_SECRET'),
    });
  }

  async validate(payload: { sub: string; email: string; tier: string }) {
    return { id: payload.sub, email: payload.email, tier: payload.tier };
  }
}
```

### 3.3 Auth Controller

```typescript
@Controller('api/auth')
export class AuthController {
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req) {
    return this.authService.getProfile(req.user.id);
  }

  @Post('register')
  @UseGuards(AdminGuard)  // Only admin can register users
  register(@Body() dto: CreateUserDto) {
    return this.authService.register(dto);
  }
}
```

### 3.4 Login DTO

```typescript
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
```

## 4. Auth Flow Diagram

```
┌──────────┐     POST /api/auth/login      ┌──────────┐
│          │  ──────────────────────────→   │          │
│  Client  │      { email, password }       │  NestJS  │
│ (Vite)   │                                │  Server  │
│          │  ←──────────────────────────   │          │
└──────────┘      { token, user }           └──────────┘
     │                                             │
     │ Save token to localStorage                  │
     │ (fc_session_v1)                              │
     │                                             │
     │ Include in every request:                   │
     │ Authorization: Bearer <token>               │
     │                                             │
     │ Every 30s: check expiry                     │
     │ If expired: redirect to login               │
```

## 5. Payment Webhook

```typescript
@Controller('api/payments')
export class PaymentController {
  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async handleWebhook(@Body() body: any) {
    // 1. Verify signature from Midtrans/Xendit
    // 2. Find payment by externalId
    // 3. Update payment status
    // 4. If success:
    //    - Create/update user
    //    - Add to whitelist
    //    - Activate user account
    //    - Set expiry (lifetime for reseller)
  }
}
```

## 6. Seed Data

### Initial Templates (48+)

Run once via CLI:
```bash
npm run seed
```

```typescript
// src/seed/seed-data.ts
export const SEED_TEMPLATES = [
  {
    mode: 'banner',
    name: 'Fashion Bag',
    category: 'Fashion',
    preset: {
      productName: 'Mini Leather Tote',
      productCategory: 'fashion',
      designStyle: 'Luxury Editorial',
      colorPalette: 'wine-cherry-cream',
      // ... 20 more fields
    },
  },
  // ... 47 more
];
```

## 7. Environment Variables

```env
# .env
NODE_ENV=development
PORT=3001

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=feedcraft

# JWT
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRES_IN=3d

# Payment (Mayar — alternatif paling simpel, sesuai asli)
MAYAR_API_KEY=
MAYAR_PAYMENT_URL_BASIC=https://aiautomation.myr.id/pl/feedcraft-basic/
MAYAR_PAYMENT_URL_RESELLER=https://aiautomation.myr.id/pl/feedcraft-reseller/
MAYAR_AFFILIATE_URL=https://web.mayar.id/sign-in/referral/YOUR_REFERRAL
MAYAR_AFFILIATE_PER_SIGNUP=35000

# Payment (Midtrans/Xendit — untuk production lebih proper)
# PAYMENT_PROVIDER=midtrans
# MIDTRANS_MERCHANT_ID=
# MIDTRANS_SERVER_KEY=
# MIDTRANS_CLIENT_KEY=
# XENDIT_SECRET_KEY=

# Analytics
META_PIXEL_ID=3705538626213957

# AI Links
CHATGPT_URL=https://chatgpt.com/
CUSTOM_GPT_URL=https://chatgpt.com/g/g-xxxxxxxxx-feedcraft-ai

# Social Media
INSTAGRAM_URL=https://instagram.com/feedcraft_id
FACEBOOK_URL=https://www.facebook.com/feedcraft

# CORS
CORS_ORIGIN=http://localhost:5173,http://localhost:3000

# Whitelabel
BRAND_NAME=FeedCraft
BRAND_TAGLINE="AI Design Studio · v1.0"
LOGO_URL=/brand/logo.png
ACCENT_COLOR=#7c3aed
BG_COLOR=#0b0b12

# Pricing
PRICE_BASIC=50000
PRICE_BASIC_STRIKE=700000
PRICE_RESELLER=290000
PRICE_RESELLER_STRIKE=2000000
SHOW_RESELLER_TIER=true
```

## 8. Docker Compose

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:16
    env:
      POSTGRES_DB: feedcraft
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - '5432:5432'
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - '6379:6379'

  backend:
    build: ./packages/backend
    ports:
      - '3001:3001'
    env_file: .env
    depends_on:
      - postgres
      - redis

volumes:
  pgdata:
```

## 9. API Response Format

```typescript
// Success
{
  "ok": true,
  "data": { ... }
}

// Error
{
  "ok": false,
  "error": "Error message here",
  "code": "ERROR_CODE"
}
```
