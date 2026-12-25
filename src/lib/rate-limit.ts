import "server-only";

declare global {
  var __rateLimitBuckets: Map<string, number[]> | undefined;
}

const buckets = (global.__rateLimitBuckets ??= new Map<string, number[]>());

/**
 * Sliding-window, in-memory limiter. State lives per server instance, so on
 * multi-instance / serverless hosts it is best-effort, not a hard guarantee.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    return {
      ok: false,
      retryAfterSeconds: Math.ceil((hits[0] + windowMs - now) / 1000),
    };
  }

  hits.push(now);
  buckets.set(key, hits);

  if (buckets.size > 10_000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }

  return { ok: true, retryAfterSeconds: 0 };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
