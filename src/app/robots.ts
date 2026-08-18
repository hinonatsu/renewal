import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  const privatePreview = process.env.NEXT_PUBLIC_PRIVATE_PROPOSAL !== "false";
  return {
    rules: privatePreview
      ? [{ userAgent: "*", allow: "/", disallow: "/renewal/" }]
      : [{ userAgent: "*", allow: "/" }],
    sitemap: base ? `${base}/sitemap.xml` : undefined,
  };
}
