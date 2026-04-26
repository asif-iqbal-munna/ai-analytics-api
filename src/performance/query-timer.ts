import { performance } from "node:perf_hooks";
import { logger } from "../utils/logger";
import { metrics } from "./metrics";

export async function withQueryTimer<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const startedAt = performance.now();
  const result = await operation();
  const duration = Math.round(performance.now() - startedAt);

  logger.info(`[PERF] Query executed in ${duration}ms`);

  if (duration > 500) {
    metrics.recordSlowQuery();
    logger.warn(`[PERF] Slow query detected: ${duration}ms`);
  }

  return result;
}
