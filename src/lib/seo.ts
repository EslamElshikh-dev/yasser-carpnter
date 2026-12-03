import type { Metadata } from "next";
import { business, sitePath, siteUrl, type Locale } from "@/lib/site";
import { services, type Service } from "@/lib/services";

const businessId = siteUrl + "/#business";
const developerId = business.developer + "#person";

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image: string = business.image,
): Metadata {
  const here = sitePath(locale, path);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: business.name[locale],
    creator: locale === "ar" ? "المهندس إسلام الشيخ" : "Eng. Eslam Elshikh",
    manifest: "/manifest.webmanifest",
    alternates: {
      canonical: siteUrl + here,
      languages: {
        "ar-SA": siteUrl + sitePath("ar", path),
        "en-SA": siteUrl + sitePath("en", path),
        "x-default": siteUrl + sitePath("ar", path),
      },
    },
    openGraph: {
      type: "website",
      url: siteUrl + here,
      siteName: business.name[locale],
      locale: locale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: [locale === "ar" ? "en_SA" : "ar_SA"],
      title,
      description,
      images: [{ url: image, alt: business.name[locale] }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: "/icon.png", apple: "/icon.png" },
  };
}

export function homeMetadata(locale: Locale): Metadata {
  return locale === "ar"
    ? pageMetadata("ar", "/", "ياسر للنجارة بالرياض | تفصيل دواليب وخزائن وغرف ملابس", "تفصيل دواليب ملابس وخزائن وغرف ملابس حسب المقاس في الرياض. استعرض أعمال ياسر للنجارة في حي المصيف واطلب تقديرًا عبر واتساب.", "/work/wardrobes-detail.webp")
    : pageMetadata("en", "/", "Yasser Carpentry Riyadh | Custom Wardrobes & Cabinets", "Made-to-measure wardrobes, cabinets and dressing rooms by Yasser Carpentry in Al Masif, Riyadh. See the work and request an estimate.", "/work/wardrobes-detail.webp");
}

export function businessGraph(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": businessId,
        name: business.name.ar,
        alternateName: business.name.en,
        url: siteUrl,
        telephone: business.phone,
        logo: siteUrl + "/brand.webp",
        image: siteUrl + business.image,
        address: {
          "@type": "PostalAddress",
          streetAddress: "الحسين بن علي، حي المصيف",
          addressLocality: "الرياض",
          addressRegion: "الرياض",
          postalCode: "12467",
          addressCountry: "SA",
        },
        geo: { "@type": "GeoCoordinates", latitude: 24.7665595, longitude: 46.6818517 },
        areaServed: { "@type": "City", name: "Riyadh" },
        hasMap: business.map,
        sameAs: [business.map],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "23:30",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "ar" ? "خدمات النجارة والتفصيل" : "Carpentry and fitted furniture services",
          itemListElement: services.map(service => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": siteUrl + sitePath("ar", "/services/" + service.slug) + "#service",
              name: service.copy[locale].name,
              url: siteUrl + sitePath(locale, "/services/" + service.slug),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        url: siteUrl,
        name: business.name.ar,
        inLanguage: ["ar-SA", "en-SA"],
        publisher: { "@id": businessId },
        creator: { "@id": developerId },
      },
      { "@type": "Person", "@id": developerId, name: "المهندس إسلام الشيخ", url: business.developer },
    ],
  };
}

export function serviceGraph(locale: Locale, service: Service) {
  const path = "/services/" + service.slug;
  const url = siteUrl + sitePath(locale, path);
  const copy = service.copy[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": siteUrl + sitePath("ar", path) + "#service",
        name: copy.name,
        serviceType: copy.name,
        description: copy.summary,
        url,
        image: siteUrl + service.image,
        provider: { "@type": "HomeAndConstructionBusiness", "@id": businessId, name: business.name.ar, telephone: business.phone, url: siteUrl },
        areaServed: { "@type": "City", name: "Riyadh" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: siteUrl + sitePath(locale) },
          { "@type": "ListItem", position: 2, name: locale === "ar" ? "الخدمات" : "Services", item: siteUrl + sitePath(locale, "/services") },
          { "@type": "ListItem", position: 3, name: copy.name, item: url },
        ],
      },
    ],
  };
}
