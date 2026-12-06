/** Limite semplice in memoria: al massimo `max` richieste ogni `windowMs` per chiave (IP). */
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  return function allow(key: string): boolean {
    const now = Date.now();
    if (hits.size > 5000) {
      hits.forEach((value, k) => {
        if (value.reset <= now) hits.delete(k);
      });
    }
    const entry = hits.get(key);
    if (!entry || entry.reset <= now) {
      hits.set(key, { count: 1, reset: now + windowMs });
      return true;
    }
    entry.count += 1;
    return entry.count <= max;
  };
}
