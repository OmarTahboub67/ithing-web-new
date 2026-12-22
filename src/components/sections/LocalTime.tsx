"use client";

import { useLocale } from "next-intl";
import { useSyncExternalStore } from "react";

const TIME_LOCALES = { en: "en-GB", ar: "ar-JO" } as const;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 10_000);
  return () => clearInterval(timer);
}

/** The current time in an office. Empty until hydration: pages are prerendered. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const locale = useLocale();
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat(TIME_LOCALES[locale], {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(new Date()),
    () => "",
  );

  return <small className="text-sm/(--leading-heading) font-medium text-muted">{time}</small>;
}
