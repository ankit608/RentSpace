import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRentSpaceSchema1782324960673 implements MigrationInterface {
    name = 'CreateRentSpaceSchema1782324960673'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "Tenant" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "password" character varying NOT NULL, "name" character varying NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_5f0b488fe50445b5a0117e73519" UNIQUE ("email"), CONSTRAINT "UQ_8644cf4262aa38efefb32340872" UNIQUE ("password"), CONSTRAINT "PK_9ba54ddd56ce80e5b2d7523b6be" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."Property_type_enum" AS ENUM('apartment', 'house', 'villa', 'office', 'shop', 'other')`);
        await queryRunner.query(`CREATE TABLE "Property" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "address" character varying NOT NULL, "city" character varying NOT NULL, "state" character varying NOT NULL, "Independent" boolean NOT NULL DEFAULT false, "type" "public"."Property_type_enum" NOT NULL DEFAULT 'other', "OwnerId" uuid NOT NULL, CONSTRAINT "PK_305072e2ac86da5c9992ff33113" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "contract" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "StartDate" TIMESTAMP WITH TIME ZONE NOT NULL, "EndDate" TIMESTAMP WITH TIME ZONE NOT NULL, "RentAmount" numeric(12,2) NOT NULL, "DepositAmount" numeric(12,2) NOT NULL, "LeaseTerm" integer NOT NULL, "RentAgreementPDF" character varying, "Status" character varying NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "TenantId" uuid NOT NULL, "PropertyId" uuid NOT NULL, CONSTRAINT "PK_17c3a89f58a2997276084e706e8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."Room_size_enum" AS ENUM('1bhk', '2bhk', '3bhk', 'studio', 'penthouse', 'other')`);
        await queryRunner.query(`CREATE TYPE "public"."Room_type_enum" AS ENUM('single', 'double', 'triple', 'quad', 'queen', 'king', 'other')`);
        await queryRunner.query(`CREATE TYPE "public"."Room_status_enum" AS ENUM('available', 'booked', 'occupied', 'reserved', 'maintenance', 'other')`);
        await queryRunner.query(`CREATE TABLE "Room" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "Name" character varying NOT NULL, "RentAmount" numeric(12,2) NOT NULL, "Description" character varying NOT NULL, "Floor" integer NOT NULL, "RoomNumber" integer NOT NULL, "Size" "public"."Room_size_enum" NOT NULL DEFAULT 'other', "Type" "public"."Room_type_enum" NOT NULL DEFAULT 'other', "status" "public"."Room_status_enum" NOT NULL DEFAULT 'available', "Occupancy" boolean NOT NULL DEFAULT false, "MaxOccupancy" integer NOT NULL DEFAULT '1', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "PropertyId" uuid NOT NULL, CONSTRAINT "PK_867d589be92524f89375e2e086d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."Order_paymentmethod_enum" AS ENUM('credit_card', 'debit_card', 'paypal', 'stripe', 'upi')`);
        await queryRunner.query(`CREATE TABLE "Order" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "OrderDate" TIMESTAMP WITH TIME ZONE NOT NULL, "StartDate" TIMESTAMP WITH TIME ZONE NOT NULL, "EndDate" TIMESTAMP WITH TIME ZONE NOT NULL, "RentAmount" numeric(12,2) NOT NULL, "DepositAmount" numeric(12,2) NOT NULL, "Status" character varying NOT NULL, "PaymentMethod" "public"."Order_paymentmethod_enum" NOT NULL, "PaymentStatus" character varying NOT NULL, "PaymentDate" TIMESTAMP WITH TIME ZONE, "PaymentAmount" numeric(12,2) NOT NULL, "PaymentReference" character varying NOT NULL, "TenantId" uuid NOT NULL, "PropertyId" uuid NOT NULL, "RoomId" uuid NOT NULL, CONSTRAINT "PK_3d5a3861d8f9a6db372b2b317b7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."Payment_method_enum" AS ENUM('credit_card', 'debit_card', 'paypal', 'stripe', 'upi')`);
        await queryRunner.query(`CREATE TABLE "Payment" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "amount" numeric(12,2) NOT NULL, "method" "public"."Payment_method_enum" NOT NULL, "status" character varying NOT NULL, "reference" character varying, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "OrderId" uuid NOT NULL, "TenantId" uuid NOT NULL, "PropertyId" uuid NOT NULL, "RoomId" uuid NOT NULL, CONSTRAINT "PK_07e9fb9a8751923eb876d57a575" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "Property" ADD CONSTRAINT "FK_8454c7bc84023f2652083688f02" FOREIGN KEY ("OwnerId") REFERENCES "Tenant"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "contract" ADD CONSTRAINT "FK_7ad5696c3ddc5ab59e6570055b1" FOREIGN KEY ("TenantId") REFERENCES "Tenant"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "contract" ADD CONSTRAINT "FK_7bdb0d8f4fbe8dce4a4b20f3367" FOREIGN KEY ("PropertyId") REFERENCES "Property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Room" ADD CONSTRAINT "FK_fa73f7e9aa53ecaab8dfc4e4b6a" FOREIGN KEY ("PropertyId") REFERENCES "Property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Order" ADD CONSTRAINT "FK_fa23608a5488c1c72337c19d377" FOREIGN KEY ("TenantId") REFERENCES "Tenant"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Order" ADD CONSTRAINT "FK_a60b594d38f542872bbc12e2640" FOREIGN KEY ("PropertyId") REFERENCES "Property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Order" ADD CONSTRAINT "FK_05021b5d8e778439f7efc15f5a9" FOREIGN KEY ("RoomId") REFERENCES "Room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Payment" ADD CONSTRAINT "FK_44953b2fd44bf94199f3c458612" FOREIGN KEY ("OrderId") REFERENCES "Order"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Payment" ADD CONSTRAINT "FK_80d5fc8daa9eefaeb9d6281acd0" FOREIGN KEY ("TenantId") REFERENCES "Tenant"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Payment" ADD CONSTRAINT "FK_53272d2ebb76dbd550580ab0638" FOREIGN KEY ("PropertyId") REFERENCES "Property"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Payment" ADD CONSTRAINT "FK_9e62755c8bfb5ef59b10b147de4" FOREIGN KEY ("RoomId") REFERENCES "Room"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Payment" DROP CONSTRAINT "FK_9e62755c8bfb5ef59b10b147de4"`);
        await queryRunner.query(`ALTER TABLE "Payment" DROP CONSTRAINT "FK_53272d2ebb76dbd550580ab0638"`);
        await queryRunner.query(`ALTER TABLE "Payment" DROP CONSTRAINT "FK_80d5fc8daa9eefaeb9d6281acd0"`);
        await queryRunner.query(`ALTER TABLE "Payment" DROP CONSTRAINT "FK_44953b2fd44bf94199f3c458612"`);
        await queryRunner.query(`ALTER TABLE "Order" DROP CONSTRAINT "FK_05021b5d8e778439f7efc15f5a9"`);
        await queryRunner.query(`ALTER TABLE "Order" DROP CONSTRAINT "FK_a60b594d38f542872bbc12e2640"`);
        await queryRunner.query(`ALTER TABLE "Order" DROP CONSTRAINT "FK_fa23608a5488c1c72337c19d377"`);
        await queryRunner.query(`ALTER TABLE "Room" DROP CONSTRAINT "FK_fa73f7e9aa53ecaab8dfc4e4b6a"`);
        await queryRunner.query(`ALTER TABLE "contract" DROP CONSTRAINT "FK_7bdb0d8f4fbe8dce4a4b20f3367"`);
        await queryRunner.query(`ALTER TABLE "contract" DROP CONSTRAINT "FK_7ad5696c3ddc5ab59e6570055b1"`);
        await queryRunner.query(`ALTER TABLE "Property" DROP CONSTRAINT "FK_8454c7bc84023f2652083688f02"`);
        await queryRunner.query(`DROP TABLE "Payment"`);
        await queryRunner.query(`DROP TYPE "public"."Payment_method_enum"`);
        await queryRunner.query(`DROP TABLE "Order"`);
        await queryRunner.query(`DROP TYPE "public"."Order_paymentmethod_enum"`);
        await queryRunner.query(`DROP TABLE "Room"`);
        await queryRunner.query(`DROP TYPE "public"."Room_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."Room_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."Room_size_enum"`);
        await queryRunner.query(`DROP TABLE "contract"`);
        await queryRunner.query(`DROP TABLE "Property"`);
        await queryRunner.query(`DROP TYPE "public"."Property_type_enum"`);
        await queryRunner.query(`DROP TABLE "Tenant"`);
    }

}
