import { HomePage } from "@/components/pages";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
