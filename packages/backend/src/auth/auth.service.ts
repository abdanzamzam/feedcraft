import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    // 1. Check whitelist
    const whitelisted = await this.usersService.isWhitelisted(email);
    if (!whitelisted) {
      throw new UnauthorizedException('Email tidak terdaftar');
    }

    // 2. Find user
    let user = await this.usersService.findByEmail(email);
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
      ok: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          tier: user.tier,
          expiresAt: user.expiresAt,
        },
      },
    };
  }

  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException('User tidak ditemukan');
    return {
      ok: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        tier: user.tier,
        expiresAt: user.expiresAt,
      },
    };
  }
}
