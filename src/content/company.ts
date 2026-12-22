import type { Localized } from "./types";

export type OfficeEntry = {
  id: string;
  name: Localized;
  address: Localized;
  phone: string;
  timeZone: string;
};

export const offices: OfficeEntry[] = [
  {
    id: "amman",
    name: { en: "Amman, Jordan", ar: "عمّان، الأردن" },
    address: {
      en: "Anshasi Square, 28 Alhusari St",
      ar: "ساحة العنشاصي، 28 شارع الحصري",
    },
    phone: "+962 77 777 5484",
    timeZone: "Asia/Amman",
  },
  {
    id: "dubai",
    name: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    // The street address is still to come.
    address: { en: "Regional office", ar: "المكتب الإقليمي" },
    phone: "+971 50 197 0754",
    timeZone: "Asia/Dubai",
  },
];

export const contactChannels = {
  email: "info@ithingsolutions.com",
  whatsapp: "+962 77 777 5484",
};
