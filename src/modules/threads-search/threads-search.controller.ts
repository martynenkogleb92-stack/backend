import { Controller, Get, Query } from '@nestjs/common';
import { ThreadsSearchService } from './threads-search.service';

@Controller('threads-search')
export class ThreadsSearchController {
  constructor(private readonly threadsService: ThreadsSearchService) {}

  @Get()
  async search(@Query('q') q: string) {
    return this.threadsService.search(q);
  }
}
