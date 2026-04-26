import "dotenv/config";
import { sql } from "drizzle-orm";
import { db } from "./index";

async function resetDatabase(): Promise<void> {
  console.log("Dropping tables, enum type, and drizzle schema...");

  await db.execute(sql`
    DROP TABLE IF EXISTS reviews, orders, products, categories, customers CASCADE;
  `);

  await db.execute(sql`
    DROP TYPE IF EXISTS "public"."order_status" CASCADE;
  `);

  await db.execute(sql`
    DROP SCHEMA IF EXISTS drizzle CASCADE;
  `);

  console.log("Database reset completed");
}

resetDatabase().catch((error: unknown) => {
  console.error("Database reset failed:", error);
  process.exit(1);
});
