import { sql } from "drizzle-orm";
import { db } from "./index";
import { logger } from "../utils/logger";

async function runSeed(): Promise<void> {
  await db.execute(sql`
    insert into categories (name) values ('Electronics'), ('Home'), ('Sports')
    on conflict (name) do nothing
  `);

  logger.info("Seed completed");
}

runSeed().catch((error: unknown) => {
  logger.error({ error }, "Seed failed");
  process.exit(1);
});
