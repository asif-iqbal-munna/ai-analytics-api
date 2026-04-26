const blockedKeywords = ["drop", "delete", "update", "insert", "alter", "truncate", "grant", "revoke"];

export function assertSelectOnlySql(sqlQuery: string): void {
  const normalized = sqlQuery.trim().toLowerCase();

  if (!normalized.startsWith("select")) {
    throw new Error("Only SELECT queries are allowed");
  }

  for (const keyword of blockedKeywords) {
    if (new RegExp(`\\b${keyword}\\b`, "i").test(normalized)) {
      throw new Error(`Dangerous SQL keyword detected: ${keyword.toUpperCase()}`);
    }
  }
}
