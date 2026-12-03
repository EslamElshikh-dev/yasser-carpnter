"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import type { Review } from "@/lib/reviews";
import type { Locale } from "@/lib/site";

const rotationDelay = 8000;

function scrollToReview(track: HTMLDivElement, index: number, direction: number) {
  track.scrollTo({ left: direction * index * track.clientWidth });
}

export function ReviewCarousel({ locale, reviews }: { locale: Locale; reviews: readonly Review[] }) {
  const ar = locale === "ar";
  const direction = ar ? -1 : 1;
  const track = useRef<HTMLDivElement>(null);
  const rotationControl = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [rotating, setRotating] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.intersectionRatio >= 0.55);
    }, { threshold: 0.55 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  const autoAdvance = rotating && motionAllowed && isVisible && !hovered;

  useEffect(() => {
    if (!autoAdvance || reviews.length < 2) return;

    const timer = window.setInterval(() => {
      if (track.current && !document.hidden) {
        scrollToReview(track.current, (active + 1) % reviews.length, direction);
      }
    }, rotationDelay);

    return () => window.clearInterval(timer);
  }, [active, autoAdvance, direction, reviews.length]);

  function select(index: number) {
    setRotating(false);
    if (!track.current) return;
    const target = (index + reviews.length) % reviews.length;
    scrollToReview(track.current, target, direction);
  }

  function stopOnFocus(event: FocusEvent<HTMLElement>) {
    if (event.target !== rotationControl.current || event.target.matches(":focus-visible")) {
      setRotating(false);
    }
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    const offsets = { ArrowRight: direction, ArrowLeft: -direction };
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(active + offsets[event.key]);
    }
  }

  const Previous = ar ? ChevronRight : ChevronLeft;
  const Next = ar ? ChevronLeft : ChevronRight;
  const rotationLabel = rotating
    ? (ar ? "أوقف التنقّل التلقائي" : "Pause automatic review rotation")
    : (ar ? "شغّل التنقّل التلقائي" : "Start automatic review rotation");

  return (
    <div
      className="review-carousel"
      role="group"
      aria-roledescription={ar ? "عرض متتابع" : "carousel"}
      aria-label={ar ? "مقتطفات من مراجعات Google Maps" : "Excerpts from Google Maps reviews"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={stopOnFocus}
    >
      <div className="review-controls">
        <button className="review-button review-rotation" type="button" ref={rotationControl} aria-label={rotationLabel} title={rotationLabel} onClick={() => setRotating(!rotating)}>
          {rotating ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
        <div className="review-indicators" aria-hidden="true">
          {reviews.map((review, index) => <span className={index === active ? "is-active" : undefined} key={review.author} />)}
        </div>
        <div className="review-arrows">
          <button className="review-button" type="button" aria-label={ar ? "التقييم السابق" : "Previous review"} onClick={() => select(active - 1)}><Previous size={20} aria-hidden="true" /></button>
          <button className="review-button" type="button" aria-label={ar ? "التقييم التالي" : "Next review"} onClick={() => select(active + 1)}><Next size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div
        className="review-track"
        ref={track}
        tabIndex={0}
        aria-label={ar ? "اسحب أو استخدم الأسهم لقراءة المراجعات" : "Swipe or use the arrow keys to read the reviews"}
        onKeyDown={handleKeys}
        onPointerDown={() => setRotating(false)}
        onScroll={event => {
          const { clientWidth, scrollLeft } = event.currentTarget;
          if (clientWidth) setActive(Math.min(reviews.length - 1, Math.round(Math.abs(scrollLeft) / clientWidth)));
        }}
      >
        {reviews.map((review, index) => (
          <figure key={review.author} className="review-card" aria-hidden={index !== active}>
            <Quote className="review-quote-icon" size={78} strokeWidth={1} aria-hidden="true" />
            <span className="review-stars" role="img" aria-label={ar ? `${review.stars} من 5 نجوم` : `${review.stars} out of 5 stars`}>
              {"★".repeat(review.stars)}
            </span>
            <blockquote>{review.excerpt[locale]}</blockquote>
            <figcaption><bdi>{review.author}</bdi></figcaption>
          </figure>
        ))}
      </div>
      <span className="screen-reader-text" aria-live={autoAdvance ? "off" : "polite"}>
        {ar ? `تقييم ${active + 1} من ${reviews.length}` : `Review ${active + 1} of ${reviews.length}`}
      </span>
    </div>
  );
}
