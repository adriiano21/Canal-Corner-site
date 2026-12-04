import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_clinics_pitch_format" AS ENUM('5-a-side', '7-a-side', '11-a-side');
  ALTER TABLE "clinics" ADD COLUMN "pitch_format" "enum_clinics_pitch_format";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clinics" DROP COLUMN "pitch_format";
  DROP TYPE "public"."enum_clinics_pitch_format";`)
}
