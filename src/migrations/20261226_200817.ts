import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "clinics_day" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_clinics_day",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "clinics_day" ADD CONSTRAINT "clinics_day_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."clinics"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "clinics_day_order_idx" ON "clinics_day" USING btree ("order");
  CREATE INDEX "clinics_day_parent_idx" ON "clinics_day" USING btree ("parent_id");
  ALTER TABLE "clinics" DROP COLUMN "day";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "clinics_day" CASCADE;
  ALTER TABLE "clinics" ADD COLUMN "day" "enum_clinics_day" NOT NULL;`)
}
