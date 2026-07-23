import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private repo: Repository<Payment>,
    private usersService: UsersService,
  ) {}

  async create(userId: string, amount: number, tier: 'basic' | 'reseller') {
    const payment = this.repo.create({
      userId,
      amount,
      tier,
      status: 'pending',
      externalId: 'PAY-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8),
    });
    return this.repo.save(payment);
  }

  async handleWebhook(payload: any) {
    // Expected: { externalId, status: 'success'|'failed', paidAt }
    const payment = await this.repo.findOneBy({ externalId: payload.externalId });
    if (!payment) return { ok: false, error: 'Payment not found' };

    payment.status = payload.status;
    if (payload.status === 'success') {
      payment.paidAt = new Date();

      // Activate user
      await this.usersService.update(payment.userId, { isActive: true });

      // Add to whitelist
      const user = await this.usersService.findById(payment.userId);
      if (user) {
        await this.usersService.addToWhitelist(user.email);
      }
    }
    await this.repo.save(payment);
    return { ok: true };
  }

  async findByUser(userId: string): Promise<Payment[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' } });
  }
}
