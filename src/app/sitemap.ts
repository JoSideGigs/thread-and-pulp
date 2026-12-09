import type { MetadataRoute } from "next";
import { collectionPath, originalsCollections } from "@/data/collections";
import { originals } from "@/data/originals";
import { siteUrl } from "@/data/site-content";

// Only published pieces are listed, so previews never leak into the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/originals",
    ...originalsCollections.map((c) => collectionPath(c.slug)),
    ...originals.filter((o) => o.published).map((o) => `/originals/${o.slug}`),
    "/commissions",
  ];
  return paths.map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
  }));
}
