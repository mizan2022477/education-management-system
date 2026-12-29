import { NestFactory } from '@nestjs/core';
import { TeacherServiceModule } from './teacher-service.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(TeacherServiceModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>(
    'TEACHER_SERVICE_PORT',
    3003,
  );

  await app.listen(port);

  console.log(`TEACHER_SERVICE running on port ${port}`);
}
await bootstrap();
