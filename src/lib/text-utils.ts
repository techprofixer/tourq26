/** Small pure helpers shared by client and server code (no server-only imports). */

/** Hostname without a leading `www.`; returns the input unchanged if it isn't a valid URL. */
export function hostname(u: string): string {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}

/** Heuristic: does this string contain HTML tags (vs plain text)? */
export function looksLikeHtml(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

/** Returns a copy of `list` with the item at `from` moved to `to` (no-op when `to` is out of range). */
export function reorder<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
