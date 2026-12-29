import { Module } from '@nestjs/common';
import { TeacherServiceController } from './teacher-service.controller.js';
import { TeacherServiceService } from './teacher-service.service.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [TeacherServiceController],
  providers: [TeacherServiceService],
})
export class TeacherServiceModule {}
