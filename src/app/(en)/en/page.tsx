import { HomePage } from "@/components/pages";
import { Reviews } from "@/components/reviews";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" reviewSection={<Reviews locale="en" />} />;
}
