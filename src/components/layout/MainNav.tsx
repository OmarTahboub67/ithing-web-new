"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { getNavigation } from "@/lib/content";

export type NavEntries = Awaited<ReturnType<typeof getNavigation>>;

/** The menu on wide screens. Dropdowns open on hover, click or keyboard. */
export function MainNav({ entries }: { entries: NavEntries }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  // So that a click does not close what hovering has just opened.
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  const linkStyles = (href: string) =>
    cn(
      "flex items-center gap-1 py-2 font-medium whitespace-nowrap hover:text-ink",
      pathname === href || pathname.startsWith(`${href}/`)
        ? "text-ink"
        : "text-muted",
    );

  return (
    <nav
      ref={nav}
      aria-label={t("main")}
      className="ms-auto hidden gap-4 menu:flex wide:gap-5"
      onBlur={(event) => {
        if (event.relatedTarget && !nav.current?.contains(event.relatedTarget)) {
          setOpen(null);
        }
      }}
    >
      {entries.map((entry) => {
        if (!entry.items) {
          return (
            <Link
              key={entry.slug}
              href={entry.href}
              aria-current={pathname === entry.href ? "page" : undefined}
              className={linkStyles(entry.href)}
            >
              {entry.label}
            </Link>
          );
        }

        const isOpen = open === entry.slug;
        const panelId = `menu-${entry.slug}`;

        return (
          <div
            key={entry.slug}
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              openedByHover.current = true;
              setOpen(entry.slug);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse") return;
              openedByHover.current = false;
              setOpen(null);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Escape" || !isOpen) return;
              setOpen(null);
              event.currentTarget.querySelector("button")?.focus();
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => {
                setOpen(isOpen && !openedByHover.current ? null : entry.slug);
              }}
              className={cn(linkStyles(entry.href), isOpen && "text-ink")}
            >
              {entry.label}
              <ChevronDown
                aria-hidden
                strokeWidth={1.8}
                className={cn(
                  "size-4 transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {/* The top padding bridges the gap, so the pointer can cross it. */}
            <div
              id={panelId}
              hidden={!isOpen}
              className="absolute -start-4 top-full pt-3"
            >
              <ul className="min-w-60 rounded-[20px] border border-line bg-surface p-2 shadow-[0_16px_48px_rgb(0_0_0/.1)]">
                {entry.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setOpen(null)}
                      className="block rounded-xl px-3.5 py-2.5 font-medium whitespace-nowrap hover:bg-card aria-[current=page]:text-red"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
