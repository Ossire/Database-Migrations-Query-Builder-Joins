import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'thesingularity',
  database: 'book_review_db',
  synchronize: false,
  logging: true,
  entities: [],
  migrations: ['src/migrations/*.ts'],
});
