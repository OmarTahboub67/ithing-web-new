"use client";

import { useLocale } from "next-intl";
import { buttonStyles } from "@/components/ui/button";
import { getPathname, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const LANGUAGE_NAMES = { en: "English", ar: "العربية" } as const;

/** Opens the same page in the other language. */
export function LanguageSwitch({ className }: { className?: string }) {
  const other = useLocale() === "ar" ? "en" : "ar";
  const pathname = usePathname();

  // A plain link on purpose: `lang`, `dir` and the theme class live on <html>,
  // so a full load lets the server and the theme script set them before paint.
  return (
    <a
      href={getPathname({ href: pathname, locale: other })}
      hrefLang={other}
      lang={other}
      onClick={(event) => {
        // Keep filters and the current section too.
        event.currentTarget.search = window.location.search;
        event.currentTarget.hash = window.location.hash;
      }}
      className={cn(
        buttonStyles({ variant: "quiet", size: "compact" }),
        other === "ar" && "font-arabic",
        className,
      )}
    >
      {LANGUAGE_NAMES[other]}
    </a>
  );
}
