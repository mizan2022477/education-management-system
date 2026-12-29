
import 'reflect-metadata';

import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { StaffEntity } from '../staff/entities/staff.entity.js';


const currentDirectory = dirname(fileURLToPath(import.meta.url));

// Load only the STAFF Service environment variables.
config({
  path: '.env',
});

export default new DataSource({
  type: 'postgres',

  host: process.env.STAFF_DB_HOST,
  port: Number(process.env.STAFF_DB_PORT ?? 5432),
  username: process.env.STAFF_DB_USERNAME,
  password: process.env.STAFF_DB_PASSWORD,
  database: process.env.STAFF_DB_NAME,

  entities: [StaffEntity],

  migrations: [
    join(currentDirectory, 'migrations/*{.ts,.js}'),
  ],

  migrationsTableName: 'staff_migrations',
  migrationsRun: false,
  synchronize: false,

  logging: false,
});
