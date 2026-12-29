import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AuthServiceModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>(
    'AUTH_SERVICE_PORT',
    3001,
  );

  await app.listen(port);

  console.log(`AUTH_SERVICE running on port ${port}`);
}
await bootstrap();
