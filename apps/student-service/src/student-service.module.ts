import { Module } from '@nestjs/common';
import { StudentServiceController } from './student-service.controller.js';
import { StudentServiceService } from './student-service.service.js';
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

        host: configService.get<string>('STUDENT_DB_HOST'),
        port: configService.get<number>('STUDENT_DB_PORT', 5432),

        username: configService.get<string>('STUDENT_DB_USERNAME'),
        password: configService.get<string>('STUDENT_DB_PASSWORD'),
        database: configService.get<string>('STUDENT_DB_NAME'),

        autoLoadEntities: true,
        synchronize: false,
        retryAttempts: 5,
        retryDelay: 3000,
        logging: false,
      }),
    }),

  ],
  controllers: [StudentServiceController],
  providers: [StudentServiceService],
})
export class StudentServiceModule {}
