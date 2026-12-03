import Image from "next/image";
import Link from "next/link";
import { Clock3, Globe2, MapPin, Phone, type LucideProps } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { business, sitePath, telHref, whatsAppHref, type Locale } from "@/lib/site";
import { ContactLink } from "@/components/actions";
import type { ReactNode } from "react";

export function WhatsAppIcon({ size = 21, ...props }: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.58 14.85L2 22l5.28-1.38A9.96 9.96 0 1 0 12.04 2Zm0 18.23c-1.46 0-2.88-.39-4.11-1.12l-.3-.17-3.13.82.84-3.05-.2-.31a8.26 8.26 0 1 1 6.9 3.83Zm4.53-6.17c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.16.24-.63.81-.78.97-.14.17-.29.19-.54.07-.25-.13-1.04-.39-1.97-1.22-.73-.65-1.22-1.44-1.37-1.69-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.55-1.36-.75-1.86-.2-.48-.41-.42-.55-.43h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.9 2.42 1.02 2.59c.12.16 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.22-.17-.47-.3Z"/>
    </svg>
  );
}

function Brand({ locale, inverse = false }: { locale: Locale; inverse?: boolean }) {
  return (
    <Link className={"brand" + (inverse ? " brand-inverse" : "")} href={sitePath(locale)} aria-label={business.name[locale]} prefetch={false}>
      <Image src="/brand.webp" alt="" width={47} height={47} className="brand-mark" />
      <span>
        <strong>{business.name[locale]}</strong>
        <small>{locale === "ar" ? "نجارة وتفصيل حسب المقاس" : "Made-to-measure joinery"}</small>
      </span>
    </Link>
  );
}

export function Header({ locale, pagePath }: { locale: Locale; pagePath: string }) {
  const ar = locale === "ar";
  const other = ar ? "en" : "ar";
  const nav = [
    { path: "/", label: ar ? "الرئيسية" : "Home" },
    { path: "/services", label: ar ? "الخدمات" : "Services" },
    { path: "/#gallery", label: ar ? "أعمالنا" : "Our work" },
    { path: "/contact", label: ar ? "تواصل معنا" : "Contact" },
  ];
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand locale={locale} />
        <nav className="primary-nav" aria-label={ar ? "القائمة الرئيسية" : "Main navigation"}>
          {nav.map(item => (
            <Link
              key={item.path}
              href={item.path === "/#gallery" ? sitePath(locale) + "#gallery" : sitePath(locale, item.path)}
              prefetch={false}
              aria-current={(item.path === "/services" && pagePath.startsWith("/services")) || item.path === pagePath ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="lang-link" href={sitePath(other, pagePath)} hrefLang={other === "ar" ? "ar-SA" : "en-SA"} lang={other} aria-label={ar ? "English" : "العربية"} prefetch={false}>
            <Globe2 size={17} aria-hidden="true" />
            <span>{ar ? "EN" : "عربي"}</span>
          </Link>
          <ContactLink href={telHref} event="phone_click" className="button header-call" label={ar ? "اتصل بياسر للنجارة" : "Call Yasser Carpentry"}>
            <Phone size={17} aria-hidden="true" />
            <span>{ar ? "اتصل الآن" : "Call now"}</span>
          </ContactLink>
        </div>
      </div>
    </header>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand locale={locale} inverse />
          <p>{ar ? "دواليب وخزائن وأثاث خشبي يُفصّل على مقاس مساحتك وينفّذ داخل الرياض." : "Wardrobes, cabinets and fitted furniture made for your space in Riyadh."}</p>
        </div>
        <div>
          <h2>{ar ? "الخدمات" : "Services"}</h2>
          <ul>
            <li><Link href={sitePath(locale, "/services/wardrobes")}>{ar ? "تفصيل دواليب" : "Custom wardrobes"}</Link></li>
            <li><Link href={sitePath(locale, "/services/custom-cabinets")}>{ar ? "تفصيل خزائن" : "Wooden cabinets"}</Link></li>
            <li><Link href={sitePath(locale, "/services/dressing-rooms")}>{ar ? "غرف الملابس" : "Dressing rooms"}</Link></li>
            <li><Link href={sitePath(locale, "/services")}>{ar ? "جميع الخدمات" : "All services"}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{ar ? "تواصل معنا" : "Contact"}</h2>
          <ul className="footer-contact">
            <li><ContactLink event="phone_click" href={telHref}><Phone size={16} aria-hidden="true" /><bdi>{business.displayPhone}</bdi></ContactLink></li>
            <li><ContactLink event="map_click" href={business.map} external><MapPin size={17} aria-hidden="true" />{business.neighborhood[locale]}</ContactLink></li>
            <li><Clock3 size={17} aria-hidden="true" />{business.hours[locale]}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {business.name[locale]}</span>
        <a href={business.developer} target="_blank" rel="noopener noreferrer">
          <span className="credit-mark" aria-hidden="true">ES</span>
          {ar ? "تصميم وتطوير المهندس إسلام الشيخ" : "Designed and built by Eng. Eslam Elshikh"}
        </a>
      </div>
    </footer>
  );
}

export function SitePage({ children, locale, pagePath }: { children: ReactNode; locale: Locale; pagePath: string }) {
  const ar = locale === "ar";
  return (
    <>
      <a className="skip-link" href="#main">{ar ? "انتقل إلى المحتوى" : "Skip to content"}</a>
      <Header locale={locale} pagePath={pagePath} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <aside className="quick-contact" aria-label={ar ? "تواصل سريع" : "Quick contact"}>
        <ContactLink href={telHref} event="phone_click" className="quick-phone" label={ar ? "اتصل هاتفيًا" : "Call Yasser Carpentry"}>
          <Phone size={21} aria-hidden="true" />
        </ContactLink>
        <ContactLink href={whatsAppHref()} event="whatsapp_click" className="quick-wa" label={ar ? "تواصل عبر واتساب" : "Contact on WhatsApp"} external>
          <WhatsAppIcon size={25} />
        </ContactLink>
      </aside>
      <Analytics />
    </>
  );
}

export function JsonLd({ value }: { value: object }) {
  const json = JSON.stringify(value).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
