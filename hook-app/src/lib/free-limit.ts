import "server-only";

/**
 * Daily cap per IP, a backstop for visitors who clear their cookies. It is
 * higher than the per-visitor limit because phones on the same mobile carrier
 * often share one IP.
 *
 * Counts live in memory, so they reset on restart and are not shared between
 * server instances. Move them to Supabase before launch.
 */
const IP_DAILY_LIMIT = 10;
const counts = new Map<string, number>();
let day = "";

export function reserveIp(ip: string): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    counts.clear();
    day = today;
  }
  const used = counts.get(ip) ?? 0;
  if (used >= IP_DAILY_LIMIT) return false;
  counts.set(ip, used + 1);
  return true;
}

/** Gives the use back when a generation fails. */
export function releaseIp(ip: string) {
  const used = counts.get(ip);
  if (used) counts.set(ip, used - 1);
}
