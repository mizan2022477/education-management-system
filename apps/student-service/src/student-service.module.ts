import { Module } from '@nestjs/common';
import { StudentServiceController } from './student-service.controller.js';
import { StudentServiceService } from './student-service.service.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [StudentServiceController],
  providers: [StudentServiceService],
})
export class StudentServiceModule {}
