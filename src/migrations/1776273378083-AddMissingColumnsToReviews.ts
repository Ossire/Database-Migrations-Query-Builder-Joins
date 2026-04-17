import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddMissingColumnsToReviews1776273378083 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // This adds the missing columns to the existing table
    await queryRunner.query(
      `ALTER TABLE "reviews" ADD COLUMN "rating" integer NOT NULL DEFAULT 5`,
    );
    await queryRunner.query(`ALTER TABLE "reviews" ADD COLUMN "comment" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // This removes them if you ever need to undo the migration
    await queryRunner.query(`ALTER TABLE "reviews" DROP COLUMN "comment"`);
    await queryRunner.query(`ALTER TABLE "reviews" DROP COLUMN "rating"`);
  }
}
