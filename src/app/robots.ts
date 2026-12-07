import type { MetadataRoute } from "next";
import { abs, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/admin/"] }],
    sitemap: abs("/sitemap.xml"),
    host: site.url,
  };
}
