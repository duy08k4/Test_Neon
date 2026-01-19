import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

// This configuration is used by the TypeORM CLI.
// It uses ts-node to execute, so it needs to point to .ts files.
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  url: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Required for Neon
  },
  // Point to the source entity files
  entities: ['src/**/*.entity.ts'],
  // Point to the source migration files
  migrations: ['src/migrations/*.ts'],
  migrationsTableName: 'migrations',
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;