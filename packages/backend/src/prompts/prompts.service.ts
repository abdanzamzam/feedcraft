import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prompt } from './prompt.entity';

@Injectable()
export class PromptsService {
  constructor(
    @InjectRepository(Prompt)
    private repo: Repository<Prompt>,
  ) {}

  async findByUser(userId: string): Promise<Prompt[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' }, take: 50 });
  }

  async create(userId: string, mode: string, prompt: string, formState?: Record<string, any>): Promise<Prompt> {
    return this.repo.save({ userId, mode, prompt, formState });
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete(id);
  }

  async removeByUser(userId: string): Promise<void> {
    await this.repo.delete({ userId });
  }
}
