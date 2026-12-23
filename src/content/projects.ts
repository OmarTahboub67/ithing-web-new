import type { Localized } from "./types";

export type ProjectEntry = {
  id: string;
  /** "product" is iThing's own; "project" was built for a client. */
  kind: "product" | "project";
  /** A blank card for trying out the deck. Remove before launch. */
  placeholder?: boolean;
  name: Localized;
  description: Localized;
  /** Leave out when there is no public site. */
  url?: string;
  /** Without one, the card shows a blank picture area. */
  screenshot?: { src: string; alt: Localized };
};

// To add a card to the deck:
// 1. Save the screenshot in public/projects/. Landscape 16:9, about 1900px
//    wide, works best; other shapes are cropped from the bottom.
// 2. Copy an entry below and change it. The first entry is the front card.
// Only add work that may be shown publicly, and check screenshots for real
// people's names and data.
const samples = [2, 3, 4].map(
  (number): ProjectEntry => ({
    id: `sample-${number}`,
    kind: "project",
    placeholder: true,
    name: { en: `Project ${number}`, ar: `المشروع ${number}` },
    description: {
      en: "A short description of the project goes here: what it does, and who it is for.",
      ar: "هنا وصف قصير للمشروع: ما الذي يقدّمه، ولمن.",
    },
  }),
);

export const projects: ProjectEntry[] = [
  {
    id: "eyanaseeb",
    kind: "product",
    name: { en: "eYanaseeb", ar: "eYanaseeb" },
    description: {
      en: "The Jordanian Charity Lottery online: a website and mobile app where people choose their numbers, buy tickets and check the draw results.",
      ar: "اليانصيب الخيري الأردني عبر الإنترنت: موقع وتطبيق لاختيار الأرقام وشراء البطاقات ومعرفة نتائج السحوبات.",
    },
    url: "https://www.eyanaseeb.com/",
    screenshot: {
      src: "/projects/eyanaseeb-home.png",
      alt: {
        en: "The eYanaseeb homepage, in Arabic, showing the lottery app on two phones",
        ar: "الصفحة الرئيسية لموقع eYanaseeb، ويظهر فيها تطبيق اليانصيب على هاتفين",
      },
    },
  },
  // Delete this line and `samples` above once there are real projects.
  ...samples,
];
