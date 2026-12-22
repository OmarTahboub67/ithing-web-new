"use client";

import { useLocale } from "next-intl";
import { buttonStyles } from "@/components/ui/button";
import { getPathname, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const LANGUAGE_NAMES = { en: "English", ar: "العربية" } as const;

export function LanguageSwitch() {
  const other = useLocale() === "ar" ? "en" : "ar";
  const pathname = usePathname();

  // A plain link on purpose: `lang`, `dir` and the theme class live on <html>,
  // so a full load lets the server and the theme script set them before paint.
  return (
    <a
      href={getPathname({ href: pathname, locale: other })}
      hrefLang={other}
      lang={other}
      className={cn(
        buttonStyles({ variant: "quiet", size: "compact" }),
        other === "ar" && "font-arabic",
      )}
    >
      {LANGUAGE_NAMES[other]}
    </a>
  );
}
