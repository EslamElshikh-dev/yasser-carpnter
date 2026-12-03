import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { locales, sitePath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/contact", ...services.map(service => "/services/" + service.slug)];
  return paths.flatMap(path => locales.map(locale => ({
    url: siteUrl + sitePath(locale, path),
    alternates: {
      languages: {
        "ar-SA": siteUrl + sitePath("ar", path),
        "en-SA": siteUrl + sitePath("en", path),
        "x-default": siteUrl + sitePath("ar", path),
      },
    },
  })));
}
