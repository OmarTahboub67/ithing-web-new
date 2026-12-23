import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

type PageNamespace =
  | "services"
  | "process"
  | "caseStudies"
  | "partners"
  | "contact";

/** Title and description from a page's own heading and lead. */
export async function getPageMetadata(
  params: Promise<{ locale: string }>,
  namespace: PageNamespace,
): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace });

  return { title: `${t("title")} | iThing`, description: t("lead") };
}
