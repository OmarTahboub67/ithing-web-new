"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

// The `dark` class on <html> is the source of truth; React only reads it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const isDarkNow = () => document.documentElement.classList.contains("dark");

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to this page.
  }
}

function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
  const next: Theme = isDarkNow() ? "light" : "dark";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reducedMotion) {
    applyTheme(next);
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );

  document
    .startViewTransition(() => applyTheme(next))
    .ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "cubic-bezier(.4,0,.2,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // The browser skipped the transition; the theme has still changed.
    });
}

const iconStyles =
  "absolute inset-0 m-auto size-[18px] [transition:rotate_.5s_cubic-bezier(.3,1.5,.5,1),scale_.5s_cubic-bezier(.3,1.5,.5,1),opacity_.3s]";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => false);

  return (
    <Button
      variant="quiet"
      size="compact"
      aria-label={t(isDark ? "toLight" : "toDark")}
      onClick={toggleTheme}
      className={cn("group relative w-10 overflow-hidden px-0", className)}
    >
      <Moon
        aria-hidden
        strokeWidth={1.8}
        className={cn(
          iconStyles,
          "group-hover:rotate-20 dark:scale-40 dark:rotate-120 dark:opacity-0 dark:group-hover:rotate-120",
        )}
      />
      <Sun
        aria-hidden
        strokeWidth={1.8}
        className={cn(
          iconStyles,
          "scale-40 -rotate-120 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100 dark:group-hover:rotate-20",
        )}
      />
    </Button>
  );
}
