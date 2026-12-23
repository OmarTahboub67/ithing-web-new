import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseBrowser } from "@/components/sections/CaseBrowser";
import { LogoPatternDefs } from "@/components/sections/LogoPattern";
import { PageIntro } from "@/components/ui/page-intro";
import { routing } from "@/i18n/routing";
import { getCaseFilters, getCases } from "@/lib/content";
import { getPageMetadata } from "@/lib/metadata";

export function generateMetadata({ params }: PageProps<"/[locale]/case-studies">) {
  return getPageMetadata(params, "caseStudies");
}

export default async function CaseStudiesPage({
  params,
}: PageProps<"/[locale]/case-studies">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [t, { caseStudies }, cases, filters] = await Promise.all([
    getTranslations("caseStudies"),
    getMessages(),
    getCases(locale),
    getCaseFilters(locale),
  ]);

  return (
    <section className="band pt-[clamp(36px,5vw,72px)]">
      <div className="wrap">
        <PageIntro title={t("title")} lead={t("lead")} />
        <LogoPatternDefs />
        <NextIntlClientProvider messages={{ caseStudies }}>
          {/* The filters read the address, which only the browser knows. */}
          <Suspense>
            <CaseBrowser cases={cases} {...filters} />
          </Suspense>
        </NextIntlClientProvider>
        {cases.some((entry) => entry.placeholder) && (
          <p className="mt-6 text-sm/(--leading-body) text-muted">
            {t("placeholderNote")}
          </p>
        )}
      </div>
    </section>
  );
}
