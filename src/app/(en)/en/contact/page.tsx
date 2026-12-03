import { ContactPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "/contact",
  "Contact Yasser Carpentry | Al Masif, Riyadh",
  "Contact Yasser Carpentry by phone or WhatsApp for made-to-measure work. Find the business in Al Masif, Riyadh."
);

export default function Page() {
  return <ContactPage locale="en" />;
}
