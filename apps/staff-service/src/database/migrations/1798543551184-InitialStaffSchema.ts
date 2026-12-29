import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialStaffSchema1798543551184 implements MigrationInterface {
    name = 'InitialStaffSchema1798543551184'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "nestjs_staff" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "user_id" uuid NOT NULL, "name" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_7818478b9422508c6edf5e81e62" UNIQUE ("user_id"), CONSTRAINT "PK_411f65f8eadc0293fac198f1ef9" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "nestjs_staff"`);
    }

}
