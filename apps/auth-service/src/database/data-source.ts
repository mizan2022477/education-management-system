
import 'reflect-metadata';

import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { UserEntity } from '../users/entities/user.entity.js';


const currentDirectory = dirname(fileURLToPath(import.meta.url));

// Load only the Auth Service environment variables.
config({
  path: '.env',
});

export default new DataSource({
  type: 'postgres',

  host: process.env.AUTH_DB_HOST,
  port: Number(process.env.AUTH_DB_PORT ?? 5432),
  username: process.env.AUTH_DB_USERNAME,
  password: process.env.AUTH_DB_PASSWORD,
  database: process.env.AUTH_DB_NAME,

  entities: [UserEntity],

  migrations: [
    join(currentDirectory, 'migrations/*{.ts,.js}'),
  ],

  migrationsTableName: 'auth_migrations',
  migrationsRun: false,
  synchronize: false,

  logging: false,
});
