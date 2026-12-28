import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/projects", "/blogs", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
