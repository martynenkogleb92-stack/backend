import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThreadsSearchModule } from './modules/threads-search/threads-search.module';
import { GenerationModule } from './modules/generation/generation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThreadsSearchModule,
    GenerationModule,
  ],
})
export class AppModule {}
