import { ArrowUpRight } from "lucide-react";
import { ReviewCarousel } from "@/components/review-carousel";
import { mapRating, reviews } from "@/lib/reviews";
import { business, type Locale } from "@/lib/site";

export function Reviews({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const rating = mapRating.average.toFixed(1);
  const checkedDate = new Intl.DateTimeFormat(ar ? "ar-SA-u-ca-gregory" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Riyadh",
  }).format(new Date(mapRating.checkedOn));

  return (
    <section className="section review-section" id="reviews" aria-labelledby="reviews-heading">
      <div className="container reviews-layout">
        <div className="reviews-summary">
          <p className="eyebrow">{ar ? "آراء العملاء" : "Customer reviews"}</p>
          <h2 id="reviews-heading">{ar ? "آراء من تعاملوا معنا." : "From our customers."}</h2>
          <div className="reviews-score">
            <p dir="ltr">{rating}<span> / 5</span></p>
            <div>
              <span className="review-stars" aria-hidden="true">★★★★★</span>
              <p>{ar ? `من ${mapRating.count} تقييمًا` : `From ${mapRating.count} reviews`}</p>
            </div>
          </div>
          <a className="text-link reviews-source" href={business.map} target="_blank" rel="noopener noreferrer">
            {ar ? "كل التقييمات على خرائط Google" : "All reviews on Google Maps"}<ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="reviews-date">{ar ? "آخر مراجعة للبيانات في " : "Rating checked on "}<time dateTime={mapRating.checkedOn}>{checkedDate}</time></p>
        </div>
        <div className="reviews-content">
          <ReviewCarousel locale={locale} reviews={reviews} />
          <p className="reviews-note">{ar ? "مقتطفات من مراجعات العملاء المنشورة على خرائط Google." : "Selected Google Maps review excerpts translated from Arabic."}</p>
        </div>
      </div>
    </section>
  );
}
