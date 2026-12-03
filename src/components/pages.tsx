import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Clock3, MapPin, MessageCircle, PencilRuler, Phone, Ruler, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { ContactLink, QuoteForm } from "@/components/actions";
import { JsonLd, SitePage, WhatsAppIcon } from "@/components/chrome";
import { businessGraph, serviceGraph } from "@/lib/seo";
import { mapRating } from "@/lib/reviews";
import { business, sitePath, telHref, whatsAppHref, serviceMessage, type Locale } from "@/lib/site";
import { groups, groupNames, services, relatedServices, type Service } from "@/lib/services";

function ServiceCard({ locale, service }: { locale: Locale; service: Service }) {
  const copy = service.copy[locale];
  return (
    <Link className="service-card" href={sitePath(locale, "/services/" + service.slug)} prefetch={false}>
      <div className="service-card-image">
        <Image src={service.image} alt={copy.imageAlt} fill sizes="(max-width: 460px) calc(100vw - 2rem), (max-width: 980px) 46vw, (max-width: 1340px) 30vw, 400px" />
      </div>
      <div className="service-card-text">
        <div>
          <h3>{copy.name}</h3>
          <p>{copy.summary}</p>
        </div>
        <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </div>
    </Link>
  );
}

function Breadcrumbs({ locale, service, name }: { locale: Locale; service?: Service; name?: string }) {
  const ar = locale === "ar";
  return (
    <nav className="breadcrumbs" aria-label={ar ? "مسار التنقل" : "Breadcrumb"}>
      <ol>
        <li><Link href={sitePath(locale)}>{ar ? "الرئيسية" : "Home"}</Link></li>
        {service ? <li><Link href={sitePath(locale, "/services")}>{ar ? "الخدمات" : "Services"}</Link></li> : null}
        <li aria-current="page">{name ?? service?.copy[locale].name}</li>
      </ol>
    </nav>
  );
}

function QuotePanel({ locale, service }: { locale: Locale; service?: Service }) {
  const ar = locale === "ar";
  return (
    <section className="quote-section" id="contact" aria-labelledby="quote-title">
      <div className="container quote-layout" id="quote">
        <div className="quote-copy">
          <p className="eyebrow">{ar ? "ابدأ مشروعك" : "Your next project"}</p>
          <h2 id="quote-title">{ar ? "مساحتك هي البداية." : "It starts with your space."}</h2>
          <p>{ar ? "أرسل المقاسات التقريبية والتصميم الذي تفضّله. نراجع التفاصيل معك ونحدّد الخامات والتقسيم قبل تجهيز عرض السعر." : "Share the approximate measurements and the design you have in mind. We’ll discuss the layout and materials with you before preparing a quote."}</p>
          <div className="quote-phone">
            <ContactLink className="text-link" event="phone_click" href={telHref} service={service?.slug}>
              <Phone size={18} aria-hidden="true" />
              <bdi>{business.displayPhone}</bdi>
            </ContactLink>
          </div>
          <p className="quote-location"><MapPin size={18} aria-hidden="true" />{business.neighborhood[locale]}</p>
        </div>
        <QuoteForm locale={locale} options={services.map(item => ({ slug: item.slug, name: item.copy[locale].name }))} initialService={service?.slug} />
      </div>
    </section>
  );
}

const steps = [
  {
    Icon: MessageCircle,
    name: { ar: "نراجع الفكرة", en: "Discuss the idea" },
    detail: { ar: "صورة للمساحة أو مثال للتصميم يوضح لنا ما تحتاجه.", en: "A photo of the space or a reference helps us understand what you need." },
  },
  {
    Icon: Ruler,
    name: { ar: "نرفع المقاسات", en: "Measure the space" },
    detail: { ar: "نحدد الأبعاد ومواقع المقابس ومساحة فتح الأبواب.", en: "We check the dimensions, outlet positions and door clearance." },
  },
  {
    Icon: PencilRuler,
    name: { ar: "نعتمد التصميم", en: "Agree on the layout" },
    detail: { ar: "نتفق على التقسيم والخامات والتشطيب قبل بدء العمل.", en: "We agree on the arrangement, materials and finish before work begins." },
  },
  {
    Icon: Wrench,
    name: { ar: "ننفّذ ونركّب", en: "Build and fit" },
    detail: { ar: "نصنّع القطع حسب المقاس المعتمد ونركّبها في موقعك.", en: "We make the units to the agreed measurements and fit them on site." },
  },
] as const;

const inspirations = [
  { slug: "dressing-rooms", title: { ar: "غرفة ملابس بتخزين مفتوح", en: "Dressing room with open storage" } },
  { slug: "tv-wall-units", title: { ar: "خلفية شاشة بخشب دافئ", en: "Warm timber media wall" } },
  { slug: "coffee-corners", title: { ar: "ركن قهوة بتخزين مدمج", en: "Coffee corner with built-in storage" } },
] as const;

export function HomePage({ locale, reviewSection }: { locale: Locale; reviewSection: ReactNode }) {
  const ar = locale === "ar";
  const featured = services.slice(0, 3);
  return (
    <SitePage locale={locale} pagePath="/">
      <JsonLd value={businessGraph(locale)} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-frame">
          <div className="hero-content">
            <p className="eyebrow">{ar ? "خزائن وأثاث حسب المقاس في الرياض" : "Bespoke wardrobes & furniture · Riyadh"}</p>
            <h1 id="hero-title">{ar ? <>دواليب وخزائن<span>تُفصّل على مقاسك.</span></> : <>Made for your space.<span>Crafted for your home.</span></>}</h1>
            <p className="hero-description">{ar ? "تقسيم يناسب احتياجك، وخشب ينسجم مع بيتك. نصمّم ونفصّل دواليب الملابس والخزائن وغرف الملابس، من رفع المقاسات إلى التركيب." : "Thoughtful storage, a considered finish and a place for everything. We design, make and fit wardrobes, cabinets and dressing rooms around your home."}</p>
            <div className="buttons">
              <a className="button button-primary" href="#quote">{ar ? "اطلب عرض سعر" : "Request a quote"}<ArrowUpRight size={18} aria-hidden="true" /></a>
              <Link className="text-link hero-services" href={sitePath(locale, "/services")} prefetch={false}>{ar ? "اكتشف خدماتنا" : "Explore services"}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <a className="hero-rating" href="#reviews">
              <span className="hero-stars" aria-hidden="true">★★★★★</span>
              <bdi>{mapRating.average.toFixed(1)}</bdi>
              <span>{ar ? `${mapRating.count} تقييمًا على Google` : `${mapRating.count} reviews on Google`}</span>
            </a>
          </div>
          <figure className="hero-media">
            <div className="hero-image">
              <Image src={business.image} alt={business.imageAlt[locale]} fill preload sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 1380px) 50vw, 650px" />
            </div>
            <figcaption>
              <strong>{ar ? "دولاب ملابس بإضاءة مدمجة" : "Fitted wardrobe with integrated lighting"}</strong>
              <span>{ar ? "من تنفيذ ياسر للنجارة" : "Fitted by Yasser Carpentry"}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{ar ? "خدماتنا" : "Our services"}</p>
              <h2 id="services-title">{ar ? "تفصيل يخدم مساحتك." : "Thoughtfully made for every room."}</h2>
              <p>{ar ? "من دولاب واحد إلى غرفة ملابس متكاملة، اختر ما يحتاجه منزلك واطّلع على خيارات التنفيذ." : "From one cabinet to a complete dressing room, explore the layouts and fitting options for your home."}</p>
            </div>
            <Link className="text-link" href={sitePath(locale, "/services")} prefetch={false}>{ar ? "جميع الخدمات" : "All services"}<ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
          <div className="cards-grid">
            {featured.map(service => <ServiceCard key={service.slug} locale={locale} service={service} />)}
          </div>
          <div className="service-shortcuts">
            {services.slice(3).map(service => (
              <Link key={service.slug} href={sitePath(locale, "/services/" + service.slug)} prefetch={false}>{service.copy[locale].name}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{ar ? "نماذج التصميم" : "Design inspiration"}</p>
              <h2 id="gallery-title">{ar ? "اختر التفاصيل التي تشبه بيتك." : "Find the details that feel like home."}</h2>
              <p>{ar ? "نماذج للخامات والتقسيم والإضاءة، نطوّرها معك لتناسب مقاسات المكان وطريقة استخدامه." : "Ideas for finishes, layouts and lighting that we can develop to suit your room and everyday needs."}</p>
            </div>
            <ContactLink className="text-link" href={business.map} event="portfolio_view" external>
              {ar ? "صور النشاط على خرائط جوجل" : "Business photos on Google Maps"}<ArrowUpRight size={19} aria-hidden="true" />
            </ContactLink>
          </div>
          <div className="gallery-grid">
            {inspirations.map((item, index) => {
              const service = services.find(entry => entry.slug === item.slug);
              if (!service) return null;
              return (
                <Link key={item.slug} href={sitePath(locale, "/services/" + item.slug)} className="gallery-card" prefetch={false}>
                  <div className="gallery-image"><Image src={service.image} alt={service.copy[locale].imageAlt} fill sizes={index === 0 ? "(max-width: 760px) calc(100vw - 2rem), (max-width: 1380px) 55vw, 710px" : "(max-width: 760px) 45vw, (max-width: 1380px) 40vw, 510px"} /></div>
                  <span>{item.title[locale]} <ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {reviewSection}

      <section className="section" id="process" aria-labelledby="process-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">{ar ? "خطوات التنفيذ" : "Our process"}</p><h2 id="process-title">{ar ? "تفاصيل واضحة، من البداية." : "Considered from the first step."}</h2></div></div>
          <ol className="steps-grid">
            {steps.map(({ Icon, name, detail }) => (
              <li key={name.en}>
                <Icon size={25} aria-hidden="true" />
                <h3>{name[locale]}</h3>
                <p>{detail[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <QuotePanel locale={locale} />
    </SitePage>
  );
}

export function ServicesPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <SitePage locale={locale} pagePath="/services">
      <section className="interior-heading">
        <div className="container">
          <Breadcrumbs locale={locale} name={ar ? "الخدمات" : "Services"} />
          <h1>{ar ? "خدمات النجارة حسب المقاس في الرياض" : "Made-to-measure carpentry services in Riyadh"}</h1>
          <p>{ar ? "دواليب وخزائن وغرف نوم وديكورات خشبية. نختار التقسيم والخامات معك، وننفّذ القطع حسب مقاسات منزلك." : "Wardrobes, fitted cabinets, bedrooms and timber interiors. Explore the layouts, materials and details we can tailor to your home."}</p>
          <nav className="category-nav" aria-label={ar ? "أقسام الخدمات" : "Service categories"}>
            {groups.map(group => <a key={group} href={"#" + group}>{groupNames[group][locale]}</a>)}
          </nav>
        </div>
      </section>
      {groups.map(group => (
        <section key={group} className="section service-category" id={group} aria-labelledby={group + "-title"}>
          <div className="container">
            <div className="section-heading"><div><h2 id={group + "-title"}>{groupNames[group][locale]}</h2></div></div>
            <div className="cards-grid">
              {services.filter(service => service.group === group).map(service => <ServiceCard key={service.slug} locale={locale} service={service} />)}
            </div>
          </div>
        </section>
      ))}
      <QuotePanel locale={locale} />
    </SitePage>
  );
}

export function ServicePage({ locale, service }: { locale: Locale; service: Service }) {
  const ar = locale === "ar";
  const copy = service.copy[locale];
  const message = serviceMessage(locale, copy.name);
  return (
    <SitePage locale={locale} pagePath={"/services/" + service.slug}>
      <JsonLd value={serviceGraph(locale, service)} />
      <section className="detail-hero">
        <div className="container">
          <Breadcrumbs locale={locale} service={service} />
          <div className="detail-grid">
            <div className="detail-copy">
              <p className="place-label"><MapPin size={17} aria-hidden="true" />{business.neighborhood[locale]}</p>
              <h1>{copy.heading}</h1>
              <p>{copy.summary}</p>
              <div className="buttons">
                <a className="button button-primary" href="#quote">{ar ? "اطلب عرض سعر" : "Request a quote"}<ArrowUpRight size={19} aria-hidden="true" /></a>
                <ContactLink className="button button-outline" href={whatsAppHref(message)} event="whatsapp_click" service={service.slug} external>
                  <WhatsAppIcon size={20} />{ar ? "اسأل عن الخدمة" : "Ask about this service"}
                </ContactLink>
              </div>
            </div>
            <div className="detail-media">
              <Image src={service.image} alt={copy.imageAlt} fill preload sizes="(max-width: 720px) calc(100vw - 2rem), (max-width: 1340px) 44vw, 565px" />
            </div>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="scope-heading">
        <div className="container detail-body">
          <div>
            <h2 id="scope-heading">{ar ? "كيف ننفّذ الخدمة" : "How we approach the work"}</h2>
            <p className="body-copy">{copy.detail}</p>
          </div>
          <div className="scope-list">
            <h3>{ar ? "ما يمكن تنفيذه" : "What we can make"}</h3>
            <ul>
              {copy.scope.map(item => <li key={item}><Check size={19} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="section faq-section" aria-labelledby="faq-heading">
        <div className="container detail-body">
          <h2 id="faq-heading">{ar ? "أسئلة قبل طلب الخدمة" : "Questions before you book"}</h2>
          <div className="faq-list">
            {copy.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="related-heading">
        <div className="container">
          <div className="section-heading">
            <div><h2 id="related-heading">{ar ? "خدمات مرتبطة بمشروعك" : "Related services"}</h2></div>
            <Link className="text-link" href={sitePath(locale, "/services")}>{ar ? "كل الخدمات" : "All services"}<ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
          <div className="cards-grid">
            {relatedServices(service).map(item => <ServiceCard key={item.slug} locale={locale} service={item} />)}
          </div>
        </div>
      </section>
      <QuotePanel locale={locale} service={service} />
    </SitePage>
  );
}

const mapEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.8433526215094!2d46.681851699999996!3d24.7665595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2efddbf91f43cf%3A0x32513937b8c4e80f!2z2YrYp9iz2LEg2YTZhNmG2KzYp9ix2Yc!5e0!3m2!1sar!2ssa!4v1781979997842!5m2!1sar!2ssa";

export function ContactPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  return (
    <SitePage locale={locale} pagePath="/contact">
      <section className="interior-heading">
        <div className="container">
          <Breadcrumbs locale={locale} name={ar ? "تواصل معنا" : "Contact"} />
          <h1>{ar ? "تواصل مع ياسر للنجارة في الرياض" : "Contact Yasser Carpentry in Riyadh"}</h1>
          <p>{ar ? "للاستفسار عن تفصيل الدواليب والخزائن أو للتنسيق لرفع المقاسات." : "Ask about fitted wardrobes, bespoke storage or arranging a measurement visit."}</p>
        </div>
      </section>
      <section className="section container contact-page-grid" aria-labelledby="address-title">
        <div className="address-card">
          <h2 id="address-title">{ar ? "حي المصيف، الرياض" : "Al Masif, Riyadh"}</h2>
          <p><MapPin size={20} aria-hidden="true" />{business.address[locale]}</p>
          <p><Clock3 size={20} aria-hidden="true" />{business.hours[locale]}</p>
          <div className="buttons">
            <ContactLink className="button button-primary" href={telHref} event="phone_click">
              <Phone size={17} aria-hidden="true" /><bdi>{business.displayPhone}</bdi>
            </ContactLink>
            <ContactLink className="button button-outline" href={business.map} event="map_click" external>
              {ar ? "الموقع على الخريطة" : "View on Google Maps"} <ArrowUpRight size={18} aria-hidden="true" />
            </ContactLink>
          </div>
        </div>
        <iframe className="map-frame" src={mapEmbed} title={ar ? "موقع ياسر للنجارة على خرائط جوجل" : "Yasser Carpentry location on Google Maps"} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </section>
      <QuotePanel locale={locale} />
    </SitePage>
  );
}
