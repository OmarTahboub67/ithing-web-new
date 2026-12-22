import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const ARABIC_NAME = "أبعاد لتطوير حلول الأعمال الذكية";

export function Logo({ showArabicName = false }: { showArabicName?: boolean }) {
  const t = useTranslations("nav");

  return (
    <Link
      href="/"
      aria-label={t("home")}
      className="flex shrink-0 items-center gap-2.5 text-ink"
    >
      {/* Eager, so the hidden variant is ready when the theme switches. */}
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={36}
        height={36}
        loading="eager"
        className="dark:hidden"
      />
      <Image
        src="/brand/logo-mark-dark.png"
        alt=""
        width={36}
        height={36}
        loading="eager"
        className="hidden dark:block"
      />
      <span
        dir="ltr"
        className="font-wordmark text-2xl font-semibold tracking-[.01em]"
      >
        iThing<span className="ms-[.25em] text-red">!</span>
      </span>
      {showArabicName && (
        <span
          lang="ar"
          className="hidden border-s border-line ps-2.5 font-arabic text-[15px] font-medium whitespace-nowrap text-muted wide:inline"
        >
          {ARABIC_NAME}
        </span>
      )}
    </Link>
  );
}
