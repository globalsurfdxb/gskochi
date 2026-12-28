const WINDOW_MS = 10 * 60 * 1000;
const seen = new Map<string, number[]>();

/**
 * Counts attempts in this server's memory. This suits one running server. If the site runs on several
 * servers or on serverless functions, replace the Map with a shared store such as Redis.
 */
export function allowRequest(key: string, limit = Number(process.env.RATE_LIMIT_MAX) || 5, now = Date.now()) {
  for (const [name, times] of seen) if ((times.at(-1) ?? 0) <= now - WINDOW_MS) seen.delete(name);
  const recent = (seen.get(key) ?? []).filter((time) => time > now - WINDOW_MS);
  if (recent.length >= limit) return false;
  seen.set(key, [...recent, now]);
  return true;
}

/** The visitor address added by our own proxy. Earlier entries can be faked by the visitor. */
export function clientAddress(headers: Headers) {
  const chain = (headers.get("x-forwarded-for") ?? "").split(",").map((part) => part.trim());
  const proxies = Math.max(1, Number(process.env.TRUSTED_PROXY_COUNT) || 1);
  return chain[Math.max(0, chain.length - proxies)] || "unknown";
}
