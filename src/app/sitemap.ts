import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { solutions } from "@/content/solutions";

export const dynamic = "force-static";

/** Empty until a production domain is configured, so no made-up addresses are published. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ["/", "/solutions/", "/work/", "/work/baagupadu/", "/work/ai-workspace/", "/research/", "/writing/", "/about/", "/contact/", ...solutions.map((s) => `/solutions/${s.slug}/`)];
  return paths.map((p) => ({ url: siteUrl + p }));
}
