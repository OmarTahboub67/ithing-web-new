import type { Localized } from "./types";

export type PartnerEntry = {
  id: string;
  /** A sample name, not a confirmed partner: shows a note under the ribbon. */
  placeholder: boolean;
  name: Localized;
  sector: Localized;
};

const banking = { en: "Banking", ar: "مصرفي" };
const telecom = { en: "Telecom", ar: "اتصالات" };

// SAMPLE NAMES for layout only. Do not launch with these: replace them with
// confirmed partners who have approved the use of their name and logo.
export const partners: PartnerEntry[] = [
  {
    id: "modee",
    placeholder: true,
    name: {
      en: "Ministry of Digital Economy and Entrepreneurship",
      ar: "وزارة الاقتصاد الرقمي والريادة",
    },
    sector: { en: "Government", ar: "حكومي" },
  },
  {
    id: "arab-bank",
    placeholder: true,
    name: { en: "Arab Bank", ar: "البنك العربي" },
    sector: banking,
  },
  {
    id: "housing-bank",
    placeholder: true,
    name: { en: "Housing Bank", ar: "بنك الإسكان" },
    sector: banking,
  },
  {
    id: "cairo-amman-bank",
    placeholder: true,
    name: { en: "Cairo Amman Bank", ar: "بنك القاهرة عمّان" },
    sector: banking,
  },
  {
    id: "jordan-kuwait-bank",
    placeholder: true,
    name: { en: "Jordan Kuwait Bank", ar: "البنك الأردني الكويتي" },
    sector: banking,
  },
  {
    id: "orange-jordan",
    placeholder: true,
    name: { en: "Orange Jordan", ar: "أورنج الأردن" },
    sector: telecom,
  },
  {
    id: "zain-jordan",
    placeholder: true,
    name: { en: "Zain Jordan", ar: "زين الأردن" },
    sector: telecom,
  },
  {
    id: "umniah",
    placeholder: true,
    name: { en: "Umniah", ar: "أمنية" },
    sector: telecom,
  },
  {
    id: "royal-jordanian",
    placeholder: true,
    name: { en: "Royal Jordanian", ar: "الملكية الأردنية" },
    sector: { en: "Aviation", ar: "طيران" },
  },
  {
    id: "aqaba-development",
    placeholder: true,
    name: { en: "Aqaba Development Corporation", ar: "شركة تطوير العقبة" },
    sector: { en: "Development", ar: "تطوير" },
  },
  {
    id: "emirates-nbd",
    placeholder: true,
    name: { en: "Emirates NBD", ar: "الإمارات دبي الوطني" },
    sector: { en: "Banking, UAE", ar: "مصرفي، الإمارات" },
  },
  {
    id: "du",
    placeholder: true,
    name: { en: "du", ar: "دو" },
    sector: { en: "Telecom, UAE", ar: "اتصالات، الإمارات" },
  },
];
