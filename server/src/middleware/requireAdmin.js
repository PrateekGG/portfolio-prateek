import crypto from "node:crypto";

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Protects admin-only endpoints with ADMIN_SECRET.
 * In local development (when ADMIN_SECRET is unset and not running in production/Vercel),
 * requests are allowed so local inspection continues to work without extra setup.
 */
export function requireAdmin(req, res, next) {
  const secret = process.env.ADMIN_SECRET;
  const isProd = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";

  if (!secret) {
    if (isProd) {
      return res.status(403).json({ message: "Admin access is not configured." });
    }
    return next();
  }

  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.slice(7).trim()
    : "";
  const headerSecret = req.headers["x-admin-secret"];
  const provided = typeof headerSecret === "string" ? headerSecret.trim() : bearer;

  if (!provided || !timingSafeEqualStr(provided, secret)) {
    return res.status(401).json({ message: "Unauthorized." });
  }

  next();
}
