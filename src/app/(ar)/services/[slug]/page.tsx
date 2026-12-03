import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServicePage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";
import { findService, services } from "@/lib/services";
import { business } from "@/lib/site";

const locale = "ar" as const;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(service => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) notFound();
  const copy = service.copy[locale];
  return pageMetadata(locale, "/services/" + service.slug, copy.heading + " | " + business.name[locale], copy.summary, service.image);
}

export default async function Page({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return <ServicePage locale={locale} service={service} />;
}
