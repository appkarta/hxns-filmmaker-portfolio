const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public path with the deploy base path. Absolute URLs pass through. */
export function asset(path: string): string {
  if (!path || /^https?:\/\//.test(path)) return path;
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Seconds → "1:07" */
export function clock(seconds: number): string {
  const s = Math.floor(Math.max(0, seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** "16:9" → 1.7778 (width / height) */
export function ratio(aspect: string): number {
  const [w, h] = aspect.split(":").map(Number);
  return w && h ? w / h : 16 / 9;
}
