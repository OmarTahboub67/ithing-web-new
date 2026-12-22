import type { Localized } from "./types";

export type StepEntry = {
  id: "discover" | "design" | "build" | "support";
  title: Localized;
  summary: Localized;
};

export const steps: StepEntry[] = [
  {
    id: "discover",
    title: { en: "Discover", ar: "الاكتشاف" },
    summary: {
      en: "We map your goals, systems and constraints.",
      ar: "نفهم أهدافك وأنظمتك وقيودك.",
    },
  },
  {
    id: "design",
    title: { en: "Design", ar: "التصميم" },
    summary: {
      en: "Architecture, user flows and a clear delivery plan.",
      ar: "البنية التقنية ورحلة المستخدم وخطة تنفيذ واضحة.",
    },
  },
  {
    id: "build",
    title: { en: "Build", ar: "التطوير" },
    summary: {
      en: "Agile sprints with demos you can see every two weeks.",
      ar: "دورات عمل رشيقة مع عروض كل أسبوعين.",
    },
  },
  {
    id: "support",
    title: { en: "Support", ar: "الدعم" },
    summary: {
      en: "Launch, monitoring and continuous improvement.",
      ar: "الإطلاق والمراقبة والتحسين المستمر.",
    },
  },
];
