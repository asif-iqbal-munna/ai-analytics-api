type MetricsSnapshot = {
  totalRequests: number;
  avgResponseTimeMs: number;
  slowQueries: number;
};

class MetricsCollector {
  private totalRequests = 0;
  private totalResponseTimeMs = 0;
  private slowQueries = 0;

  public recordResponseTime(durationMs: number): void {
    this.totalRequests += 1;
    this.totalResponseTimeMs += durationMs;
  }

  public recordSlowQuery(): void {
    this.slowQueries += 1;
  }

  public snapshot(): MetricsSnapshot {
    return {
      totalRequests: this.totalRequests,
      avgResponseTimeMs:
        this.totalRequests === 0
          ? 0
          : Number((this.totalResponseTimeMs / this.totalRequests).toFixed(2)),
      slowQueries: this.slowQueries,
    };
  }
}

export const metrics = new MetricsCollector();
