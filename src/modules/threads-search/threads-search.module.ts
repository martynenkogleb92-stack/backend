import { Module } from '@nestjs/common';
import { ThreadsSearchService } from './threads-search.service';
import { ThreadsSearchController } from './threads-search.controller';

@Module({
  providers: [ThreadsSearchService],
  controllers: [ThreadsSearchController],
  exports: [ThreadsSearchService],
})
export class ThreadsSearchModule {}
