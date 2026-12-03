import { ServicesPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "/services",
  "Carpentry Services in Riyadh | Yasser Carpentry",
  "Explore custom wardrobes, cabinets, dressing rooms, bedroom furniture and fitted wooden interiors in Riyadh."
);

export default function Page() {
  return <ServicesPage locale="en" />;
}
