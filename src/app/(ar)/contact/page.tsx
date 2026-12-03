import { ContactPage } from "@/components/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar", "/contact",
  "تواصل مع ياسر للنجارة | المصيف، الرياض",
  "اتصل بياسر للنجارة أو أرسل تفاصيل طلبك عبر واتساب. موقع النشاط في حي المصيف، الرياض."
);

export default function Page() {
  return <ContactPage locale="ar" />;
}
