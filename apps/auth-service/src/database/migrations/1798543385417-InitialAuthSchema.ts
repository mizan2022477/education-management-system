import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialAuthSchema1798543385417 implements MigrationInterface {
    name = 'InitialAuthSchema1798543385417'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "nestjs_users" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "name" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "password_hash" character varying(255) NOT NULL, "role" character varying(20) NOT NULL, "is_active" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_846ae4a929c1ff9fa5e3f411210" UNIQUE ("email"), CONSTRAINT "PK_7184acb3c39f8dec162d31f68a5" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "nestjs_users"`);
    }

}
