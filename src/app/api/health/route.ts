import { sql } from "drizzle-orm";
import { db } from "@/db/client";
import { json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks = {
    tursoDatabaseUrl: Boolean(process.env.TURSO_DATABASE_URL),
    tursoAuthToken: Boolean(process.env.TURSO_AUTH_TOKEN),
    adminEmail: Boolean(process.env.ADMIN_EMAIL),
    adminPasswordConfigured: Boolean(process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH),
    authSecret: Boolean(process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 32),
    database: false,
    migrations: false
  };

  try {
    await db.run(sql`select 1`);
    checks.database = true;

    await db.run(sql`select 1 from admin_users limit 1`);
    checks.migrations = true;
  } catch {
    // Keep this public response safe; deployment logs contain the real DB error.
  }

  return json({
    data: {
      status: Object.values(checks).every(Boolean) ? "ok" : "needs_attention",
      checks
    }
  });
}
