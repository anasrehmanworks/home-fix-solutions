import type { MetadataRoute } from "next";
import { cityPagePath, cityPages } from "@/lib/cities";
import { statePagePath, statePages } from "@/lib/states";
import { offers, servicePages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/areas-we-serve",
    "/areas-we-serve/charlotte/garage-door-repair",
    "/careers",
    "/contact",
    "/coupons",
    "/faq",
    "/leave-a-review",
    "/privacy-policy",
    "/results",
    "/reviews",
    "/services",
    "/services/appliance-repair",
    "/terms-and-conditions"
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7
    })),
    ...statePages.map((page) => ({
      url: `${site.url}${statePagePath(page)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...cityPages.map((page) => ({
      url: `${site.url}${cityPagePath(page)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...servicePages.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...offers.map((offer) => ({
      url: `${site.url}/offers/${offer.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75
    }))
  ];
}
