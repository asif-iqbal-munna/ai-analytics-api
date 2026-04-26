import crypto from "node:crypto";
import { generateAnalyticsPlan } from "../../ai/openai.service";
import { redis } from "../../config/redis";
import { assertSelectOnlySql } from "../../utils/sql-security";
import { runAnalyticsQuery } from "./analytics.repository";

type AnalyticsResult = {
  data: Record<string, unknown>[];
  chart: { type: "bar" | "line" | "pie"; x: string; y: string };
  insight: string;
  cached: boolean;
};

const CACHE_TTL_SECONDS = 300;

function buildCacheKey(query: string): string {
  const hash = crypto.createHash("sha256").update(query).digest("hex");
  return `analytics:query:${hash}`;
}

export async function queryAnalytics(query: string): Promise<AnalyticsResult> {
  const cacheKey = buildCacheKey(query);
  const cached = await redis.get(cacheKey);

  if (cached) {
    const parsed = JSON.parse(cached) as Omit<AnalyticsResult, "cached">;
    return { ...parsed, cached: true };
  }

  const aiResult = await generateAnalyticsPlan(query);
  assertSelectOnlySql(aiResult.sql);
  const data = await runAnalyticsQuery(aiResult.sql);

  const payload: Omit<AnalyticsResult, "cached"> = {
    data,
    chart: aiResult.chart,
    insight: aiResult.insight
  };

  await redis.set(cacheKey, JSON.stringify(payload), "EX", CACHE_TTL_SECONDS);

  return { ...payload, cached: false };
}
