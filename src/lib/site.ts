export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T> = Readonly<Record<Locale, T>>;

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  ?? (productionHost ? "https://" + productionHost : "https://yasser-carpenter-riyadh.vercel.app");

export const business = {
  name: { ar: "ياسر للنجارة", en: "Yasser Carpentry" },
  phone: "+966570308373",
  displayPhone: "057 030 8373",
  whatsapp: "966570308373",
  neighborhood: { ar: "حي المصيف، الرياض", en: "Al Masif, Riyadh" },
  address: {
    ar: "شارع الحسين بن علي، حي المصيف، الرياض 12467",
    en: "Al Hussein Ibn Ali Street, Al Masif, Riyadh 12467",
  },
  hours: { ar: "يوميًا من 8 صباحًا إلى 11:30 مساءً", en: "Daily, 8:00 am to 11:30 pm" },
  placeId: "ChIJz0Mf-dv9Lj4RD-jEuDc5UTI",
  map: "https://www.google.com/maps/place/?q=place_id:ChIJz0Mf-dv9Lj4RD-jEuDc5UTI",
  reviewLink: "https://g.page/r/CQ_oxLg3OVEyEBM/review",
  developer: "https://www.eslam-elshikh.com/",
  image: "/work/yasser-wardrobe.webp",
  imageAlt: {
    ar: "دولاب خشبي بإطار داكن ورفوف بإضاءة مدمجة من أعمال ياسر للنجارة",
    en: "A timber wardrobe with a dark frame and illuminated shelves by Yasser Carpentry",
  },
} as const;

export const telHref = "tel:" + business.phone;

export function sitePath(locale: Locale, path = "/"): string {
  return locale === "ar" ? path : path === "/" ? "/en" : "/en" + path;
}

export function whatsAppHref(message?: string): string {
  const base = "https://wa.me/" + business.whatsapp;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
}

export function serviceMessage(locale: Locale, serviceName: string): string {
  return locale === "ar"
    ? "السلام عليكم، أرغب في الاستفسار عن " + serviceName + " في الرياض."
    : "Hello Yasser Carpentry, I would like to ask about " + serviceName + " in Riyadh.";
}
