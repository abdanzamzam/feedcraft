import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { TemplatesService } from './templates.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/templates')
export class TemplatesController {
  constructor(private service: TemplatesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':mode')
  findByMode(@Param('mode') mode: string) {
    return this.service.findByMode(mode);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
