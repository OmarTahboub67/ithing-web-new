import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";

const NAV_ITEMS = ["services", "work", "partners"] as const;
const LINKEDIN_URL =
  "https://www.linkedin.com/company/ithing-smart-business-solutions";

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="band border-t border-line bg-card text-muted">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Logo />
        <nav aria-label={t("nav.footer")} className="flex flex-wrap gap-5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item}
              href={{ pathname: "/", hash: item }}
              className="hover:text-ink"
            >
              {t(`nav.${item}`)}
            </Link>
          ))}
          <a href={LINKEDIN_URL} dir="ltr" className="hover:text-ink">
            {t("footer.linkedin")}
          </a>
        </nav>
        <p>
          {t("footer.copyright", { year: String(new Date().getFullYear()) })}
        </p>
      </div>
    </footer>
  );
}
