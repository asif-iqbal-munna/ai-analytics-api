import { performance } from "node:perf_hooks";
import { NextFunction, Request, Response } from "express";
import { metrics } from "../performance/metrics";
import { logger } from "../utils/logger";

export function requestTimingMiddleware(req: Request, res: Response, next: NextFunction): void {
  const startedAt = performance.now();

  res.on("finish", () => {
    const duration = Math.round(performance.now() - startedAt);
    metrics.recordResponseTime(duration);
    logger.info(
      {
        method: req.method,
        path: req.originalUrl,
        statusCode: res.statusCode,
        responseTimeMs: duration
      },
      "[PERF] Request completed"
    );
  });

  next();
}
