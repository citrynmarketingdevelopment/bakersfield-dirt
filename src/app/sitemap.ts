import type { MetadataRoute } from "next";
import { navigation } from "@/lib/company";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.map(({ href }) => ({ url: new URL(href, siteOrigin).href }));
}
