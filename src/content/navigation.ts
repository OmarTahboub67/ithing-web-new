import { industries, serviceLines } from "./taxonomy";
import type { Localized } from "./types";

export type NavEntry = {
  /** The page address, or the first part of it when there are items. */
  slug: string;
  label: Localized;
  items?: { slug: string; label: Localized }[];
};

const toItems = (list: Record<string, Localized>) =>
  Object.entries(list).map(([slug, label]) => ({ slug, label }));

// The main menu. Every item has an address, /<slug>/<item slug>, which shows a
// "being prepared" page until a real one exists. To build the real page, add
// src/app/[locale]/<slug>/<item slug>/page.tsx: it takes over automatically.
export const navigation: NavEntry[] = [
  {
    slug: "services",
    label: { en: "Services", ar: "الخدمات" },
    items: toItems(serviceLines),
  },
  {
    slug: "industries",
    label: { en: "Industries", ar: "القطاعات" },
    items: toItems(industries),
  },
  {
    slug: "case-studies",
    label: { en: "Case Studies", ar: "قصص النجاح" },
  },
  {
    slug: "insights",
    label: { en: "Insights", ar: "المدونة" },
    items: [
      { slug: "articles", label: { en: "Articles", ar: "المقالات" } },
      {
        slug: "news-events",
        label: { en: "News & Events", ar: "الأخبار والفعاليات" },
      },
      { slug: "guides", label: { en: "Guides", ar: "الأدلة" } },
    ],
  },
  {
    slug: "about",
    label: { en: "About", ar: "من نحن" },
    items: [
      { slug: "company", label: { en: "Our Company", ar: "شركتنا" } },
      { slug: "leadership", label: { en: "Leadership", ar: "الإدارة" } },
      {
        slug: "partners-certifications",
        label: {
          en: "Partners & Certifications",
          ar: "الشركاء والشهادات",
        },
      },
      { slug: "careers", label: { en: "Careers", ar: "الوظائف" } },
    ],
  },
];
