"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import type { NavEntries } from "./MainNav";
import { TalkToExpert } from "./TalkToExpert";

const rowStyles =
  "flex min-h-14 w-full items-center justify-between text-lg font-medium";

/** The menu on phones and tablets: a panel under the header. */
export function MobileMenu({ entries }: { entries: NavEntries }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  return (
    <div
      className="menu:hidden"
      onKeyDown={(event) => {
        // Escape in the contact dialog closes only the dialog.
        if (event.key !== "Escape" || !isOpen) return;
        if (event.target instanceof Element && event.target.closest("dialog")) {
          return;
        }
        close();
        trigger.current?.focus();
      }}
    >
      <Button
        ref={trigger}
        variant="quiet"
        size="compact"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={t(isOpen ? "closeMenu" : "openMenu")}
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 px-0"
      >
        {isOpen ? (
          <X aria-hidden strokeWidth={1.8} className="size-5" />
        ) : (
          <Menu aria-hidden strokeWidth={1.8} className="size-5" />
        )}
      </Button>
      <nav
        id="mobile-menu"
        aria-label={t("main")}
        hidden={!isOpen}
        className="gutter absolute inset-x-0 top-full max-h-[calc(100dvh-69px)] overflow-y-auto overscroll-contain border-b border-line bg-bg pt-2 pb-6"
      >
        <ul>
          {entries.map((entry) => (
            <li key={entry.slug} className="border-b border-line">
              {entry.items ? (
                <details name="mobile-menu" className="group">
                  <summary
                    className={`${rowStyles} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                  >
                    {entry.label}
                    <ChevronDown
                      aria-hidden
                      strokeWidth={1.8}
                      className="size-5 text-muted transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <ul className="pb-3">
                    {entry.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                          className="flex min-h-11 items-center ps-4 text-muted aria-[current=page]:text-red"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  href={entry.href}
                  onClick={close}
                  aria-current={pathname === entry.href ? "page" : undefined}
                  className={`${rowStyles} aria-[current=page]:text-red`}
                >
                  {entry.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <TalkToExpert />
          <LanguageSwitch className="min-h-[46px] xs:hidden" />
        </div>
      </nav>
    </div>
  );
}
