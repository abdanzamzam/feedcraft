import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @UseGuards(AdminGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  @UseGuards(AdminGuard)
  async create(@Body() body: { email: string; password: string; tier: string }) {
    await this.usersService.addToWhitelist(body.email);
    return this.usersService.create(body.email, body.password, body.tier as any);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  update(@Param('id') id: string, @Body() body: Partial<{ tier: string; isActive: boolean; expiresAt: string }>) {
    return this.usersService.update(id, body);
  }
}
