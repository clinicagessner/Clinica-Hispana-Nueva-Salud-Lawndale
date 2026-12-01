import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /*?_rsc= = precargas internas de Next.js: Google gastaba ahí el rastreo y no llegaba a los servicios
        disallow: ["/api/", "/admin/", "/*?_rsc="],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot-Extended",
          "DuckAssistBot",
          "Amazonbot",
          "Bingbot",
          "Applebot",
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
        ],
        allow: "/",
        // /*?_rsc= = precargas internas de Next.js: Google gastaba ahí el rastreo y no llegaba a los servicios
        disallow: ["/api/", "/admin/", "/*?_rsc="],
      },
      {
        userAgent: ["CCBot"],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_CONFIG.baseUrl}/sitemap.xml`,
  };
}
