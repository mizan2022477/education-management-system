import { Module } from '@nestjs/common';
import { TeacherServiceController } from './teacher-service.controller.js';
import { TeacherServiceService } from './teacher-service.service.js';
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

        host: configService.get<string>('TEACHER_DB_HOST'),
        port: configService.get<number>('TEACHER_DB_PORT', 5432),

        username: configService.get<string>('TEACHER_DB_USERNAME'),
        password: configService.get<string>('TEACHER_DB_PASSWORD'),
        database: configService.get<string>('TEACHER_DB_NAME'),

        autoLoadEntities: true,
        synchronize: false,
        retryAttempts: 5,
        retryDelay: 3000,
        logging: false,
      }),
    }),

  ],
  controllers: [TeacherServiceController],
  providers: [TeacherServiceService],
})
export class TeacherServiceModule {}
