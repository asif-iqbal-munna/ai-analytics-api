# AI Analytics API Boilerplate

Production-ready Node.js backend boilerplate for an AI-powered analytics system, built with Express, TypeScript, PostgreSQL, Drizzle ORM, Redis cache, Zod validation, and pino logging.

## Architecture

The project follows a clean modular architecture:

- `src/config`: environment and external service configuration
- `src/db`: Drizzle database connection, schema, migrations, seed
- `src/modules/analytics`: controller, service, repository, routes
- `src/ai`: prompt builder and OpenAI integration placeholder
- `src/performance`: query timer and API metrics collector
- `src/middlewares`: request timing and centralized error handling
- `src/utils`: logger and SQL security guards

Request flow for analytics:

1. `POST /api/analytics/query` receives user prompt
2. Zod validates input payload
3. Service checks Redis cache (5 min TTL)
4. AI layer generates structured analytics plan (`sql`, `chart`, `insight`)
5. SQL is validated as SELECT-only and checked for dangerous keywords
6. Repository executes raw SQL through Drizzle, wrapped by query timer
7. Response returns data + chart config + insight summary

## Project Structure

```text
src/
├── config/
├── db/
│   ├── schema/
│   ├── index.ts
├── modules/
│   ├── analytics/
│   │   ├── analytics.controller.ts
│   │   ├── analytics.service.ts
│   │   ├── analytics.repository.ts
│   │   ├── analytics.routes.ts
├── middlewares/
├── utils/
├── ai/
│   ├── openai.service.ts
│   ├── prompt-builder.ts
├── performance/
│   ├── metrics.ts
│   ├── query-timer.ts
├── app.ts
├── server.ts
```

## Performance Strategy

- Request timing middleware tracks response duration for each API call
- Query timer wraps DB operations and logs execution latency
- Slow query counter increments when query execution exceeds 500ms
- `GET /metrics` exposes:
  - total request count
  - average response time
  - slow query count

Expected logs:

- `[PERF] Query executed in 120ms`
- `[PERF] Slow query detected: 820ms`

## AI Flow

`src/ai/prompt-builder.ts` creates schema-aware prompts describing available tables and constraints.  
`src/ai/openai.service.ts` is a placeholder that returns structured JSON:

```json
{
  "sql": "SELECT ...",
  "chart": { "type": "bar", "x": "region", "y": "revenue" },
  "insight": "Revenue is concentrated in top-performing regions."
}
```

Replace placeholder logic with real OpenAI SDK integration using `OPENAI_API_KEY`.

## API Endpoint

### `POST /api/analytics/query`

Request:

```json
{
  "query": "Show revenue by region last 30 days"
}
```

Response:

```json
{
  "data": [],
  "chart": { "type": "bar", "x": "region", "y": "revenue" },
  "insight": "Revenue is concentrated in top-performing regions over the last 30 days.",
  "cached": false
}
```

## Security Controls

- Only SQL statements starting with `SELECT` are allowed
- Statements containing blocked keywords are rejected:
  - `DROP`, `DELETE`, `UPDATE`, `INSERT`, `ALTER`, `TRUNCATE`, `GRANT`, `REVOKE`

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies:
   - `npm install`
3. Generate and run migrations:
   - `npm run migrate`
4. Seed basic data:
   - `npm run seed`
5. Start development server:
   - `npm run dev`

## Scripts

- `npm run dev`: run with hot reload
- `npm run build`: compile TypeScript
- `npm run start`: run compiled server
- `npm run migrate`: generate and apply Drizzle migrations
- `npm run seed`: seed initial data

