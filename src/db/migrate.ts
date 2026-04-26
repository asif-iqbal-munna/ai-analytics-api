import { migrate } from "drizzle-orm/postgres-js/migrator";
import { db } from "./index";
import { logger } from "../utils/logger";

async function runMigrations(): Promise<void> {
  await migrate(db, { migrationsFolder: "drizzle" });
  logger.info("Migrations completed");
}

runMigrations().catch((error: unknown) => {
  logger.error({ error }, "Migration failed");
  process.exit(1);
});
