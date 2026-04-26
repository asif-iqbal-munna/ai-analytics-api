import { buildAnalyticsPrompt } from "./prompt-builder";

export type AiAnalyticsResponse = {
  sql: string;
  chart: {
    type: "bar" | "line" | "pie";
    x: string;
    y: string;
  };
  insight: string;
};

export async function generateAnalyticsPlan(query: string): Promise<AiAnalyticsResponse> {
  const _prompt = buildAnalyticsPrompt(query);

  return {
    sql: `
      SELECT
        region,
        SUM(amount)::numeric(12,2) AS revenue
      FROM orders
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY region
      ORDER BY revenue DESC
    `,
    chart: { type: "bar", x: "region", y: "revenue" },
    insight: "Revenue is concentrated in top-performing regions over the last 30 days."
  };
}
