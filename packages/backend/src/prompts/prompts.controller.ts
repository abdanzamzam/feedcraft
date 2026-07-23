import { Controller, Get, Post, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { PromptsService } from './prompts.service';
import { AuthGuard } from '../common/guards/auth.guard';

@Controller('api/prompts')
@UseGuards(AuthGuard)
export class PromptsController {
  constructor(private service: PromptsService) {}

  @Get()
  findByUser(@Req() req: any) {
    return this.service.findByUser(req.user.id);
  }

  @Post()
  create(@Req() req: any, @Body() body: { mode: string; prompt: string; formState?: Record<string, any> }) {
    return this.service.create(req.user.id, body.mode, body.prompt, body.formState);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Delete()
  clear(@Req() req: any) {
    return this.service.removeByUser(req.user.id);
  }
}
