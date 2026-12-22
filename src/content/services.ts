import type { Localized } from "./types";

export type ServiceIcon =
  | "compass"
  | "layers"
  | "link"
  | "chart"
  | "cloud"
  | "rocket";

export type ServiceEntry = {
  id: string;
  icon: ServiceIcon;
  title: Localized;
  summary: Localized;
};

export const services: ServiceEntry[] = [
  {
    id: "digital-transformation",
    icon: "compass",
    title: {
      en: "Digital transformation and strategy",
      ar: "التحول الرقمي والاستراتيجية",
    },
    summary: {
      en: "Modernise IT ecosystems and digital platforms with cloud, AI, data analytics, automation and enterprise systems.",
      ar: "نحدّث البيئات التقنية والمنصات الرقمية بالحوسبة السحابية والذكاء الاصطناعي وتحليل البيانات والأتمتة وأنظمة المؤسسات.",
    },
  },
  {
    id: "enterprise-solutions",
    icon: "layers",
    title: {
      en: "Enterprise and smart solutions",
      ar: "حلول المؤسسات والحلول الذكية",
    },
    summary: {
      en: "Intelligent enterprise systems powered by IoT, cloud and analytics for real-time decisions.",
      ar: "أنظمة مؤسسية ذكية تعتمد على إنترنت الأشياء والسحابة والتحليلات لدعم القرار الفوري.",
    },
  },
  {
    id: "integration",
    icon: "link",
    title: {
      en: "Systems and application integration",
      ar: "تكامل الأنظمة والتطبيقات",
    },
    summary: {
      en: "APIs, middleware and microservices that connect your platforms securely.",
      ar: "واجهات برمجية وبرمجيات وسيطة وخدمات مصغّرة تربط منصاتك بأمان.",
    },
  },
  {
    id: "data-and-ai",
    icon: "chart",
    title: {
      en: "Data analytics and AI",
      ar: "تحليل البيانات والذكاء الاصطناعي",
    },
    summary: {
      en: "Data platforms, business intelligence, machine learning and predictive analytics.",
      ar: "منصات بيانات وذكاء أعمال وتعلّم آلي وتحليلات تنبؤية.",
    },
  },
  {
    id: "cloud",
    icon: "cloud",
    title: {
      en: "Cloud and infrastructure",
      ar: "السحابة والبنية التحتية",
    },
    summary: {
      en: "Hybrid and multi-cloud architectures, virtualisation, containers and edge.",
      ar: "بنى سحابية هجينة ومتعددة، وافتراضية، وحاويات، وحوسبة طرفية.",
    },
  },
  {
    id: "enablement",
    icon: "rocket",
    title: {
      en: "Startup and enterprise enablement",
      ar: "تمكين الشركات الناشئة والمؤسسات",
    },
    summary: {
      en: "Build and scale digital products with agile delivery and DevOps automation.",
      ar: "بناء المنتجات الرقمية وتوسيعها بمنهجيات رشيقة وأتمتة DevOps.",
    },
  },
];
