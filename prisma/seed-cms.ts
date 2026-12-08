import { servicePages, serviceContentToBlocks } from "../src/data/services-content";
import { prisma } from "../src/lib/prisma";
import { seedCmsEntities } from "../src/lib/cms/entities";
import { createPage, getPageByPathAnyStatus, updatePage } from "../src/lib/cms/pages";

async function main() {
  console.log("Seeding CMS entities…");
  const counts = await seedCmsEntities();
  console.log(counts);

  console.log("Migrating legacy service pages into CMS…");
  for (const legacy of servicePages) {
    const path = `/services/${legacy.slug}`;
    const existing = await getPageByPathAnyStatus(path);
    const blocks = serviceContentToBlocks(legacy);
    const service = await prisma.service.findUnique({ where: { slug: legacy.slug } });

    if (existing) {
      await updatePage(existing.id, {
        title: legacy.title,
        blocks,
        excerpt: legacy.description,
        seo: {
          metaTitle: legacy.title,
          metaDescription: legacy.description,
          focusKeyword: legacy.title.toLowerCase(),
        },
        status: "PUBLISHED",
      });
      if (service && !service.pageId) {
        await prisma.service.update({
          where: { id: service.id },
          data: { pageId: existing.id },
        });
      }
      console.log(`  updated ${path}`);
    } else {
      const page = await createPage({
        title: legacy.title,
        slug: legacy.slug,
        type: "SERVICE",
        status: "PUBLISHED",
        path,
        excerpt: legacy.description,
        blocks,
        primaryEntityKind: "SERVICE",
        primaryEntityId: service?.id ?? null,
        seo: {
          metaTitle: legacy.title,
          metaDescription: legacy.description,
          focusKeyword: legacy.title.toLowerCase(),
          breadcrumbLabel: legacy.title,
        },
        brief: {
          targetKeyword: legacy.title.toLowerCase(),
          searchIntent: "COMMERCIAL",
          buyerStage: "CONSIDERATION",
        },
      });
      if (service) {
        await prisma.service.update({
          where: { id: service.id },
          data: { pageId: page.id },
        });
      }
      console.log(`  created ${path}`);
    }
  }

  console.log("CMS seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
