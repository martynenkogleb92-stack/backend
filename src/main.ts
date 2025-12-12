import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',  // разрешаем запросы откуда угодно
    methods: ['GET', 'POST'],
  });

  await app.listen(3000);
}
bootstrap();
