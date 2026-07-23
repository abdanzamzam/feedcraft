import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { AuthGuard } from '../common/guards/auth.guard';

@Controller('api/payments')
export class PaymentsController {
  constructor(private service: PaymentsService) {}

  @Post('create')
  @UseGuards(AuthGuard)
  create(@Body() body: { userId: string; amount: number; tier: string }) {
    return this.service.create(body.userId, body.amount, body.tier as any);
  }

  @Post('webhook')
  handleWebhook(@Body() body: any) {
    return this.service.handleWebhook(body);
  }

  @Get(':userId')
  @UseGuards(AuthGuard)
  findByUser(@Param('userId') userId: string) {
    return this.service.findByUser(userId);
  }
}
