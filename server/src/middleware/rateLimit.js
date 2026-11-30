/**
 * Creates a lightweight in-memory per-IP rate limiter middleware.
 * Suitable for single-instance or best-effort serverless spam protection.
 */
export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 5 } = {}) {
  const hits = new Map();

  return function rateLimiter(req, res, next) {
    const now = Date.now();
    const key = req.ip || "unknown";

    // Prune expired entries occasionally to bound memory usage
    if (hits.size > 500) {
      for (const [k, entry] of hits) {
        if (entry.resetAt <= now) hits.delete(k);
      }
    }

    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= max) {
      const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.set("Retry-After", String(retryAfterSec));
      return res.status(429).json({
        message: "Too many messages sent. Please try again later.",
      });
    }

    entry.count += 1;
    next();
  };
}
