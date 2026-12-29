
import 'reflect-metadata';

import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { StudentEntity } from '../students/entities/student.entity.js';


const currentDirectory = dirname(fileURLToPath(import.meta.url));

// Load only the Auth Service environment variables.
config({
  path: '.env',
});

export default new DataSource({
  type: 'postgres',

  host: process.env.STUDENT_DB_HOST,
  port: Number(process.env.STUDENT_DB_PORT ?? 5432),
  username: process.env.STUDENT_DB_USERNAME,
  password: process.env.STUDENT_DB_PASSWORD,
  database: process.env.STUDENT_DB_NAME,

  entities: [StudentEntity],

  migrations: [
    join(currentDirectory, 'migrations/*{.ts,.js}'),
  ],

  migrationsTableName: 'student_migrations',
  migrationsRun: false,
  synchronize: false,

  logging: false,
});
