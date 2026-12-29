import { Module } from '@nestjs/common';
import { StaffServiceController } from './staff-service.controller.js';
import { StaffServiceService } from './staff-service.service.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
  controllers: [StaffServiceController],
  providers: [StaffServiceService],
})
export class StaffServiceModule {}
