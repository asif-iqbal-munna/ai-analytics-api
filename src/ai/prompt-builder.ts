const DATASET_DESCRIPTION = `
Tables:
- customers(id, name, email, region, created_at, updated_at, metadata)
- products(id, name, sku, price, category_id, created_at)
- categories(id, name, created_at)
- orders(id, customer_id, amount, status, cancel_reason, region, created_at)
- reviews(id, customer_id, product_id, rating, comment, created_at)
`;

export function buildAnalyticsPrompt(userQuery: string): string {
  return `
You are an analytics SQL planner.
Generate one safe PostgreSQL SELECT query for the user's request.

${DATASET_DESCRIPTION}

Rules:
1) Output JSON only.
2) Query must be SELECT-only.
3) Prefer aggregation for analytics.
4) Include an insight summary and chart recommendation.

User request: "${userQuery}"
`;
}
