import { loadEnvConfig } from "@next/env";
import { migrate } from "drizzle-orm/libsql/migrator";

async function main() {
  loadEnvConfig(process.cwd());
  const { db } = await import("../src/db/client");

  await migrate(db, { migrationsFolder: "drizzle" });
  console.log("Database migrations completed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
