import { makeHubPage } from "@/components/cms/EntityHubPage";

const hub = makeHubPage({
  kind: "LOCATION",
  title: "Locations",
  metaTitle: "Software Development Locations & Delivery Regions",
  description:
    "Where Torq Studio delivers software development, mobile, web and AI solutions for startups, enterprises and growing businesses.",
  eyebrow: "LOCATIONS",
});

export const generateMetadata = hub.generateMetadata;
export default hub.Page;
