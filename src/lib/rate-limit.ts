const attempts = new Map<string, { count: number; ts: number }>();
export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || now - current.ts > windowMs) {
    attempts.set(key, { count: 1, ts: now });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
