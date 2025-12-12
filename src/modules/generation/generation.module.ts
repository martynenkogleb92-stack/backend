import { Module } from '@nestjs/common';
import { GenerationService } from './generation.service';
import { GenerationController } from './generation.controller';
import { ThreadsSearchModule } from '../threads-search/threads-search.module';

@Module({
  imports: [ThreadsSearchModule],  // 👈 ВАЖНО ДОБАВИТЬ
  providers: [GenerationService],
  controllers: [GenerationController],
})
export class GenerationModule {}
