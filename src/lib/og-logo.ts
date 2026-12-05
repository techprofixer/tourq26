import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";

let cached: string | undefined;

/** The white-text Torq Studio logo as a data URI, for use inside next/og image cards (dark backgrounds). */
export async function ogLogoDataUri(): Promise<string> {
  if (!cached) {
    const file = await readFile(path.join(process.cwd(), "public/images/brand/torq-logo-dark.png"));
    cached = `data:image/png;base64,${file.toString("base64")}`;
  }
  return cached;
}
