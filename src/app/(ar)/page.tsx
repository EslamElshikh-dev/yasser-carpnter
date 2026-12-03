import { HomePage } from "@/components/pages";
import { Reviews } from "@/components/reviews";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("ar");

export default function Page() {
  return <HomePage locale="ar" reviewSection={<Reviews locale="ar" />} />;
}
