import { sql } from "drizzle-orm";
import { db } from "../../db";
import { withQueryTimer } from "../../performance/query-timer";

export async function runAnalyticsQuery(sqlQuery: string): Promise<Record<string, unknown>[]> {
  return withQueryTimer(async () => {
    const result = await db.execute(sql.raw(sqlQuery));
    return result as Record<string, unknown>[];
  });
}
