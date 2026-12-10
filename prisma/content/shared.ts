import { readdirSync } from "node:fs";
import { join } from "node:path";

/** Imports the default export of every .ts file in a content directory, sorted by filename. */
export async function loadDir<T>(dir: string): Promise<T[]> {
  const files = readdirSync(dir).filter((f) => f.endsWith(".ts")).sort();
  const out: T[] = [];
  for (const f of files) out.push((await import(join(dir, f))).default as T);
  return out;
}
