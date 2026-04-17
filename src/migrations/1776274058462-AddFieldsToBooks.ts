import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFieldsToBooks1776274058462 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Adds author (NOT NULL) and published_year (nullable)
    await queryRunner.query(
      `ALTER TABLE "books" ADD "author" varchar NOT NULL DEFAULT 'Unknown Author'`,
    );
    await queryRunner.query(`ALTER TABLE "books" ADD "published_year" integer`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "books" DROP COLUMN "published_year"`);
    await queryRunner.query(`ALTER TABLE "books" DROP COLUMN "author"`);
  }
}
