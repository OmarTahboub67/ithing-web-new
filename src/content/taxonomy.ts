import type { Localized } from "./types";

// The service and industry lists behind the menu and the case study filters.
// The ids are also the page addresses, e.g. /services/cybersecurity.

export const serviceLines = {
  "digital-transformation": {
    en: "Digital Transformation",
    ar: "التحول الرقمي",
  },
  "cloud-infrastructure": {
    en: "Cloud & Infrastructure",
    ar: "السحابة والبنية التحتية",
  },
  cybersecurity: { en: "Cybersecurity", ar: "الأمن السيبراني" },
  "data-ai": { en: "Data & AI", ar: "البيانات والذكاء الاصطناعي" },
  "software-development": {
    en: "Software Development",
    ar: "تطوير البرمجيات",
  },
  "managed-it": {
    en: "Managed IT Services",
    ar: "خدمات تقنية المعلومات المُدارة",
  },
} satisfies Record<string, Localized>;

export const industries = {
  government: { en: "Government", ar: "القطاع الحكومي" },
  "banking-finance": { en: "Banking & Finance", ar: "البنوك والمالية" },
  healthcare: { en: "Healthcare", ar: "الرعاية الصحية" },
  telecom: { en: "Telecom", ar: "الاتصالات" },
  education: { en: "Education", ar: "التعليم" },
  retail: { en: "Retail", ar: "التجزئة" },
} satisfies Record<string, Localized>;

export type ServiceLineId = keyof typeof serviceLines;
export type IndustryId = keyof typeof industries;
