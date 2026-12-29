import { Module } from '@nestjs/common';
import { StaffServiceController } from './staff-service.controller.js';
import { StaffServiceService } from './staff-service.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',

        host: configService.get<string>('STAFF_DB_HOST'),
        port: configService.get<number>('STAFF_DB_PORT', 5432),

        username: configService.get<string>('STAFF_DB_USERNAME'),
        password: configService.get<string>('STAFF_DB_PASSWORD'),
        database: configService.get<string>('STAFF_DB_NAME'),

        autoLoadEntities: true,
        synchronize: false,
        retryAttempts: 5,
        retryDelay: 3000,
        logging: false,
      }),
    }),

  ],
  controllers: [StaffServiceController],
  providers: [StaffServiceService],
})
export class StaffServiceModule {}
