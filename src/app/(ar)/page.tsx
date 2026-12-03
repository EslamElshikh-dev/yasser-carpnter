import { HomePage } from "@/components/pages";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("ar");

export default function Page() {
  return <HomePage locale="ar" />;
}
