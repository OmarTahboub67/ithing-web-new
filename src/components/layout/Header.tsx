import { useTranslations } from "next-intl";
import { buttonStyles } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = ["services", "process", "work", "partners", "contact"] as const;

export function Header() {
  const t = useTranslations("nav");

  return (
    <header className="gutter sticky top-0 z-10 border-b border-line bg-bg/92 backdrop-blur-sm">
      <div className="wrap flex min-h-[68px] items-center gap-3 nav:gap-4 wide:gap-6">
        <Logo showArabicName />
        <nav
          aria-label={t("main")}
          className="ms-auto hidden gap-4 nav:flex wide:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item}
              href={{ pathname: "/", hash: item }}
              className="font-medium whitespace-nowrap text-muted hover:text-ink"
            >
              {t(item)}
            </Link>
          ))}
        </nav>
        <ThemeToggle className="ms-auto nav:ms-0" />
        <LanguageSwitch />
        <Link
          href={{ pathname: "/", hash: "contact" }}
          className={cn(buttonStyles({ size: "compact" }), "hidden xs:inline-flex")}
        >
          {t("bookCall")}
        </Link>
      </div>
    </header>
  );
}
