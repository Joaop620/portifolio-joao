import type { MetadataRoute } from "next";
import { projects } from "@/data/profile";
import { SITE } from "@/lib";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    ...projects.filter((p) => p.case).map((p) => ({ url: `${SITE}/projetos/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
