import { NestFactory } from '@nestjs/core';
import { StudentServiceModule } from './student-service.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(StudentServiceModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>(
    'STUDENT_SERVICE_PORT',
    3002,
  );

  await app.listen(port);

  console.log(`STUDENT_SERVICE running on port ${port}`);
}
await bootstrap();
