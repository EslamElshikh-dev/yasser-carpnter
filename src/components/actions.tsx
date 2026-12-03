"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import { ArrowUpRight, Menu, Send, X } from "lucide-react";
import type { FormEvent, ReactNode } from "react";
import { type Locale, whatsAppHref } from "@/lib/site";

type EventName = "phone_click" | "whatsapp_click" | "map_click" | "portfolio_view";

export function MobileMenu({ locale, links }: { locale: Locale; links: { href: string; label: string }[] }) {
  const ar = locale === "ar";
  return (
    <details className="mobile-menu" onKeyDown={event => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label={ar ? "قائمة الموقع" : "Site menu"}>
        <Menu className="menu-open-icon" size={23} strokeWidth={1.5} aria-hidden="true" />
        <X className="menu-close-icon" size={23} strokeWidth={1.5} aria-hidden="true" />
      </summary>
      <nav aria-label={ar ? "قائمة الجوال" : "Mobile navigation"}>
        {links.map(link => (
          <Link key={link.href} href={link.href} prefetch={false} onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>
            {link.label}<ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </details>
  );
}

export function ContactLink({
  href, event, children, className, label, service, external,
}: {
  href: string;
  event: EventName;
  children: ReactNode;
  className?: string;
  label?: string;
  service?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => track(event, service ? { service } : undefined)}
    >
      {children}
    </a>
  );
}

export function QuoteForm({ locale, options, initialService }: {
  locale: Locale;
  options: readonly { slug: string; name: string }[];
  initialService?: string;
}) {
  const ar = locale === "ar";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const slug = String(fields.get("service") ?? "");
    const service = options.find(option => option.slug === slug);
    if (!service) return;
    const district = String(fields.get("district") ?? "").trim();
    const dimensions = String(fields.get("dimensions") ?? "").trim();
    const details = String(fields.get("details") ?? "").trim();
    const message = [
      ar ? "السلام عليكم، أرغب في طلب تقدير من ياسر للنجارة." : "Hello Yasser Carpentry, I would like an estimate.",
      (ar ? "الخدمة المطلوبة — " : "Service — ") + service.name,
      district && (ar ? "الحي — " : "Neighbourhood — ") + district,
      dimensions && (ar ? "المقاسات التقريبية — " : "Approximate dimensions — ") + dimensions,
      details && (ar ? "التفاصيل — " : "Details — ") + details,
    ].filter(Boolean).join("\n");
    track("quote_request", { service: slug, locale });
    window.location.assign(whatsAppHref(message));
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="quote-fields">
        <label className="full-field">
          {ar ? "الخدمة المطلوبة" : "Service"}
          <select name="service" required defaultValue={initialService ?? ""}>
            <option value="" disabled>{ar ? "اختر من خدماتنا" : "Choose a service"}</option>
            {options.map(option => <option key={option.slug} value={option.slug}>{option.name}</option>)}
          </select>
        </label>
        <label>
          {ar ? "الحي في الرياض" : "Neighbourhood in Riyadh"}
          <input name="district" maxLength={80} placeholder={ar ? "مثل حي المصيف" : "e.g. Al Masif"} />
        </label>
        <label>
          {ar ? "المقاسات التقريبية" : "Approximate dimensions"}
          <input name="dimensions" maxLength={100} placeholder={ar ? "العرض × الارتفاع" : "Width × height"} />
        </label>
        <label className="full-field">
          {ar ? "تفاصيل تساعدنا على فهم طلبك" : "Tell us about your project"}
          <textarea name="details" rows={3} maxLength={700} placeholder={ar ? "نوع الأبواب، عدد الأقسام، والخامات التي تفضّلها" : "Door style, storage sections and your preferred finish"} />
        </label>
      </div>
      <button className="button button-primary" type="submit">
        <Send size={17} aria-hidden="true" />
        {ar ? "متابعة الطلب على واتساب" : "Continue on WhatsApp"}
      </button>
      <p className="form-note">
        {ar ? "يفتح واتساب برسالة جاهزة يمكنك مراجعتها وإضافة صور المساحة قبل الإرسال." : "WhatsApp opens a draft you can review and attach photos to before sending."}
      </p>
      <noscript>
        <a href={whatsAppHref()}>{ar ? "افتح واتساب مباشرة" : "Open WhatsApp directly"} <ArrowUpRight size={14} /></a>
      </noscript>
    </form>
  );
}
