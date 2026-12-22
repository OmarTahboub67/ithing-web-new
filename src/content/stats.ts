import type { Localized } from "./types";

export type StatEntry = {
  id: string;
  value: number;
  /** Shows a red "+" after the number. */
  plus: boolean;
  label: Localized;
};

// To be confirmed before launch.
export const stats: StatEntry[] = [
  {
    id: "clients",
    value: 100,
    plus: true,
    label: { en: "Clients served", ar: "عميل" },
  },
  {
    id: "projects",
    value: 100,
    plus: true,
    label: { en: "Projects delivered", ar: "مشروع منجز" },
  },
  {
    id: "years",
    value: 10,
    plus: true,
    label: { en: "Years in the region", ar: "سنوات في المنطقة" },
  },
  {
    id: "offices",
    value: 2,
    plus: false,
    label: {
      en: "Offices, Jordan and UAE",
      ar: "مكتبان في الأردن والإمارات",
    },
  },
];
