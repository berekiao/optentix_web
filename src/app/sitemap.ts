import type { MetadataRoute } from "next";
import { projects, services } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/realisations",
    "/contact",
    ...services.map((s) => `/services/${s.slug}`),
    ...projects.map((p) => `/realisations/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
