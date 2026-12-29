
import 'reflect-metadata';

import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TeacherEntity } from '../teachers/entities/teacher.entity.js';


const currentDirectory = dirname(fileURLToPath(import.meta.url));

// Load only the Auth Service environment variables.
config({
  path: '.env',
});

export default new DataSource({
  type: 'postgres',

  host: process.env.TEACHER_DB_HOST,
  port: Number(process.env.TEACHER_DB_PORT ?? 5432),
  username: process.env.TEACHER_DB_USERNAME,
  password: process.env.TEACHER_DB_PASSWORD,
  database: process.env.TEACHER_DB_NAME,

  entities: [TeacherEntity],

  migrations: [
    join(currentDirectory, 'migrations/*{.ts,.js}'),
  ],

  migrationsTableName: 'teacher_migrations',
  migrationsRun: false,
  synchronize: false,

  logging: false,
});
