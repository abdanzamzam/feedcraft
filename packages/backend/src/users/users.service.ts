import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Whitelist } from './whitelist.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
    @InjectRepository(Whitelist)
    private whitelistRepo: Repository<Whitelist>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOneBy({ email });
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepo.findOneBy({ id });
  }

  async isWhitelisted(email: string): Promise<boolean> {
    const entry = await this.whitelistRepo.findOneBy({ email, isActive: true });
    return !!entry;
  }

  async create(email: string, password: string, tier: 'basic' | 'reseller' = 'basic'): Promise<User> {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.usersRepo.create({ email, passwordHash, tier, isActive: true });
    return this.usersRepo.save(user);
  }

  async addToWhitelist(email: string): Promise<Whitelist> {
    const entry = this.whitelistRepo.create({ email });
    return this.whitelistRepo.save(entry);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepo.find();
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    await this.usersRepo.update(id, data);
    return this.findById(id);
  }
}
