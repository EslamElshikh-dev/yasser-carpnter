import { ServicesPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "/services",
  "خدمات ياسر للنجارة | تفصيل حسب المقاس في الرياض",
  "استعرض خدمات تفصيل الدواليب والخزائن وغرف الملابس وأثاث غرف النوم والديكورات الخشبية حسب المقاس في الرياض."
);

export default function Page() {
  return <ServicesPage locale="ar" />;
}
