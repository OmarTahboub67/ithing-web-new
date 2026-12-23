import type { IndustryId, ServiceLineId } from "./taxonomy";
import type { Localized } from "./types";

export type CaseEntry = {
  id: string;
  /** Not a real project yet: dashed border, and a note under the cards. */
  placeholder: boolean;
  industry: IndustryId;
  service: ServiceLineId;
  result: Localized;
  title: Localized;
  summary: Localized;
};

const result = { en: "Result metric", ar: "مؤشر النتيجة" };
const summary = {
  en: "One line on the challenge and what was built.",
  ar: "سطر واحد عن التحدي وما تم بناؤه.",
};

// Replace with real projects and results, once each client has approved them.
export const cases: CaseEntry[] = [
  {
    id: "government",
    placeholder: true,
    industry: "government",
    service: "digital-transformation",
    result,
    title: { en: "Integration platform", ar: "منصة تكامل" },
    summary,
  },
  {
    id: "financial-services",
    placeholder: true,
    industry: "banking-finance",
    service: "data-ai",
    result,
    title: { en: "Data and BI platform", ar: "منصة بيانات وذكاء أعمال" },
    summary,
  },
  {
    id: "retail",
    placeholder: true,
    industry: "retail",
    service: "cloud-infrastructure",
    result,
    title: { en: "Cloud migration", ar: "الانتقال إلى السحابة" },
    summary,
  },
];
