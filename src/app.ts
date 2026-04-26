import express from "express";
import pinoHttp from "pino-http";
import { logger } from "./utils/logger";
import { requestTimingMiddleware } from "./middlewares/request-timing.middleware";
import { analyticsRouter } from "./modules/analytics/analytics.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { metrics } from "./performance/metrics";

export function createApp() {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  app.use(
    pinoHttp({
      logger
    })
  );
  app.use(requestTimingMiddleware);

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/metrics", (_req, res) => {
    res.status(200).json(metrics.snapshot());
  });

  app.use("/api/analytics", analyticsRouter);
  app.use(errorMiddleware);

  return app;
}
