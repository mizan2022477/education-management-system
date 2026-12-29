import { NestFactory } from '@nestjs/core';
import { StaffServiceModule } from './staff-service.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(StaffServiceModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>(
    'STAFF_SERVICE_PORT',
    3004,
  );

  await app.listen(port);

  console.log(`STAFF_SERVICE running on port ${port}`);
}
await bootstrap();
