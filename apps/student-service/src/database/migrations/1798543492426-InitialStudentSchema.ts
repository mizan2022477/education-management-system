import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialStudentSchema1798543492426 implements MigrationInterface {
    name = 'InitialStudentSchema1798543492426'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "nestjs_students" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "user_id" uuid NOT NULL, "name" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "subject" character varying(100), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_ac59a314f487caa5551fa22f1cf" UNIQUE ("user_id"), CONSTRAINT "PK_6c8fed5f01fe3cf8e8ff4ed51d6" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "nestjs_students"`);
    }

}
