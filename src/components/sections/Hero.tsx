import { useTranslations } from "next-intl";
import { Arrow } from "@/components/ui/arrow";
import { buttonStyles } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { HeroMap } from "./HeroMap";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="band pt-[clamp(32px,5vw,72px)]">
      <div className="wrap grid items-center gap-[clamp(28px,5vw,72px)] nav:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <div className="mb-[18px] inline-flex items-center gap-2 font-semibold text-red">
            <span className="size-2 shrink-0 rotate-45 bg-red" />
            {t("kicker")}
          </div>
          <h1 className="mb-5 text-hero tracking-[-.01em] rtl:tracking-normal">
            {t("title")}
          </h1>
          <p className="mb-7 max-w-[60ch] text-lead text-muted">{t("lead")}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={{ pathname: "/", hash: "contact" }}
              className={buttonStyles()}
            >
              {t("bookConsultation")}
              <Arrow />
            </Link>
            <Link
              href={{ pathname: "/", hash: "services" }}
              className={buttonStyles({ variant: "secondary" })}
            >
              {t("exploreServices")}
            </Link>
          </div>
        </div>
        <HeroMap />
      </div>
    </section>
  );
}
