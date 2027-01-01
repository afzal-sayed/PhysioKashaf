import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "practice_fees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" numeric NOT NULL,
  	"details" varchar
  );
  
  ALTER TABLE "practice" ADD COLUMN "notice_text" varchar;
  ALTER TABLE "practice" ADD COLUMN "notice_from" timestamp(3) with time zone;
  ALTER TABLE "practice" ADD COLUMN "notice_until" timestamp(3) with time zone;
  ALTER TABLE "practice" ADD COLUMN "fees_note" varchar;
  ALTER TABLE "practice_fees" ADD CONSTRAINT "practice_fees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."practice"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "practice_fees_order_idx" ON "practice_fees" USING btree ("_order");
  CREATE INDEX "practice_fees_parent_id_idx" ON "practice_fees" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "practice_fees" CASCADE;
  ALTER TABLE "practice" DROP COLUMN "notice_text";
  ALTER TABLE "practice" DROP COLUMN "notice_from";
  ALTER TABLE "practice" DROP COLUMN "notice_until";
  ALTER TABLE "practice" DROP COLUMN "fees_note";`)
}
