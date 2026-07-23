import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Template } from './template.entity';

@Injectable()
export class TemplatesService {
  constructor(
    @InjectRepository(Template)
    private repo: Repository<Template>,
  ) {}

  async findAll(): Promise<Template[]> {
    return this.repo.find({ where: { isActive: true }, order: { sortOrder: 'ASC' } });
  }

  async findByMode(mode: string): Promise<Template[]> {
    return this.repo.find({ where: { mode, isActive: true }, order: { sortOrder: 'ASC' } });
  }

  async findOne(id: string): Promise<Template> {
    const template = await this.repo.findOneBy({ id });
    if (!template) throw new NotFoundException('Template tidak ditemukan');
    return template;
  }

  async create(data: Partial<Template>): Promise<Template> {
    return this.repo.save(data);
  }

  async update(id: string, data: Partial<Template>): Promise<Template> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
