// Small in-memory rate limiter. Good enough for a personal site on Vercel:
// each serverless instance keeps its own window, which still stops casual abuse.
const hits = new Map<string, { n: number; t: number }>();

export function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now - h.t > windowMs) {
    hits.set(key, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > max;
}

export function ipOf(req: Request): string {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
}
