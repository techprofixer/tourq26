/**
 * One-off: clears admin-saved copy that still carries the old Mumbai / "senior engineers" wording so the
 * new code defaults (src/lib/content.ts, footer-content.ts, home-content.ts) show through. Fields
 * are only blanked when they match the old wording; anything you've rewritten is left alone.
 *
 *   npx tsx prisma/refresh-copy-defaults.ts           # dry run: prints what would change
 *   npx tsx prisma/refresh-copy-defaults.ts --apply   # writes the changes
 */
import { prisma } from "../src/lib/prisma";

const OLD_COPY = /mumbai|senior (software )?engineers|scale smarter|serving india/i;
const apply = process.argv.includes("--apply");

type Row = Record<string, unknown>;

/** Text columns to blank (set to null) when they match the old wording. */
async function refresh(
  label: string,
  find: () => Promise<Row | null>,
  update: (data: Row) => Promise<unknown>,
  textFields: string[],
  arrayFields: string[] = [],
) {
  const row = await find();
  if (!row) {
    console.log(`${label}: no saved row (defaults already apply)`);
    return;
  }
  const data: Row = {};
  for (const f of textFields) {
    const v = row[f];
    if (typeof v === "string" && OLD_COPY.test(v)) data[f] = null;
  }
  for (const f of arrayFields) {
    const v = row[f];
    if (Array.isArray(v) && v.some((x) => typeof x === "string" && OLD_COPY.test(x))) {
      data[f] = v.filter((x) => !(typeof x === "string" && OLD_COPY.test(x)));
    }
  }
  const changed = Object.keys(data);
  if (changed.length === 0) {
    console.log(`${label}: nothing to change`);
    return;
  }
  console.log(`${label}: ${apply ? "updating" : "would update"} ${changed.join(", ")}`);
  if (apply) await update(data);
}

async function main() {
  await refresh(
    "SiteSettings",
    () => prisma.siteSettings.findUnique({ where: { key: "default" } }),
    (data) => prisma.siteSettings.update({ where: { key: "default" }, data }),
    ["defaultTitle", "defaultDescription", "ogTitle", "ogDescription", "twitterTitle", "twitterDescription"],
    ["keywords"],
  );
  await refresh(
    "Footer",
    () => prisma.footer.findUnique({ where: { key: "default" } }),
    (data) => prisma.footer.update({ where: { key: "default" }, data }),
    ["blurb", "tagline"],
  );
  await refresh(
    "HomePageContent",
    () => prisma.homePageContent.findUnique({ where: { key: "default" } }),
    (data) => prisma.homePageContent.update({ where: { key: "default" }, data }),
    ["heroEyebrow", "heroHeading", "heroSubheading", "servicesIntro"],
  );
  if (!apply) console.log("\nDry run only. Re-run with --apply to write.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
