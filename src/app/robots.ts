import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers must be able to read the page-level noindex directives.
    rules: [{ userAgent: "*", allow: "/" }],
  };
}
