import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEmailAndUpdatedAtToUsers1776274054263 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Adds email (UNIQUE, NOT NULL) and updated_at
    // We use a DEFAULT here so it doesn't crash on your existing dummy data
    await queryRunner.query(
      `ALTER TABLE "users" ADD "email" varchar UNIQUE NOT NULL DEFAULT 'no-reply@test.com'`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "updated_at"`);
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "email"`);
  }
}
