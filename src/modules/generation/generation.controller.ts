import { Controller, Get, Query } from '@nestjs/common';
import { GenerationService } from './generation.service';

@Controller('generation')
export class GenerationController {
  constructor(private readonly generationService: GenerationService) {}

  @Get()
  async getGenerated(
    @Query('topic') topic: string,
    @Query('count') count: string,
  ) {
    const num = Number(count) || 20;
    return this.generationService.generatePosts(topic, num);
  }
}
