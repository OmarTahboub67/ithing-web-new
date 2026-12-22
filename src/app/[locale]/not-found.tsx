import { useTranslations } from "next-intl";
import { buttonStyles } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="band">
      <div className="wrap">
        <h1 className="mb-7 text-title">{t("title")}</h1>
        <Link href="/" className={buttonStyles()}>
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
