import "server-only";

interface Bucket {
  count: number;
  resetAt: number;
}

const globalForLimiter = globalThis as unknown as { sumaRateBuckets?: Map<string, Bucket> };
const buckets = (globalForLimiter.sumaRateBuckets ??= new Map<string, Bucket>());

/**
 * Small in-memory fixed-window limiter for auth endpoints. It slows down
 * password guessing on a single instance; hosted deployments can add a
 * platform-level firewall or WAF rule for stricter limits.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (buckets.size > 5_000) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(bucketKey);
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  existing.count += 1;
  if (existing.count > limit) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clearRateLimit(key: string): void {
  buckets.delete(key);
}

/** Identify a caller for rate limiting. Works behind Vercel/Cloudflare proxies. */
export function clientKey(request: Request, action: string, username = ""): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "local";
  return `${action}:${ip}:${username}`;
}
