import type { MetadataRoute } from "next";
import { homeUrl } from "./site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: homeUrl }];
}
