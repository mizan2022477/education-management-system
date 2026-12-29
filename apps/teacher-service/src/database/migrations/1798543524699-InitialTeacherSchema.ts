import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialTeacherSchema1798543524699 implements MigrationInterface {
    name = 'InitialTeacherSchema1798543524699'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "nestjs_teachers" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "user_id" uuid NOT NULL, "name" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "subject" character varying(100) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_7d4051d141f10e05316d4cc5b1c" UNIQUE ("user_id"), CONSTRAINT "PK_b62397854f0beb291f5a09b2ac3" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "nestjs_teachers"`);
    }

}
