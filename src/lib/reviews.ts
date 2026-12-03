import type { Localized } from "@/lib/site";

export type Review = {
  author: string;
  excerpt: Localized<string>;
  stars: number;
};

// A hand-checked snapshot of the public Maps listing, with short attributed excerpts.
export const mapRating = {
  average: 5,
  count: 16,
  checkedOn: "2026-12-03",
} as const;

export const reviews: readonly Review[] = [
  {
    author: "محمد عبدالله",
    excerpt: {
      ar: "شغل ممتاز جداً و مرتب و سريعين بالتعامل",
      en: "Excellent, tidy work and a quick response.",
    },
    stars: 5,
  },
  {
    author: "sara ahmad",
    excerpt: {
      ar: "متعاون معنا بالصور والموديلات وانجاز العمل بسرعه واتقان",
      en: "Helped us with reference photos and designs and finished the work quickly and skilfully.",
    },
    stars: 5,
  },
  {
    author: "Naif 2007",
    excerpt: {
      ar: "دقة المقاسات ودقة المواعيد 10/10",
      en: "Accurate measurements and punctuality, 10/10.",
    },
    stars: 5,
  },
];
