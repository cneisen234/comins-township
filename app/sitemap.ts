import type { MetadataRoute } from "next";
import { business } from "@/lib/comins-township";
import { pagesNow } from "@/lib/menus";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    ...(await pagesNow()).map((p) => p.href),
  ];
  return pages.map((page) => ({ url: new URL(page, business.url).href }));
}
