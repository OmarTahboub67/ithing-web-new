import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TalkToExpert } from "@/components/layout/TalkToExpert";
import { PageIntro } from "@/components/ui/page-intro";
import { routing } from "@/i18n/routing";
import { getNavigation } from "@/lib/content";

// Stands in for every menu item without a page of its own yet. A real page at
// src/app/[locale]/<section>/<slug>/page.tsx replaces it automatically.

type Props = PageProps<"/[locale]/[section]/[slug]">;

async function findPage({ params }: Pick<Props, "params">) {
  const { locale, section, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const entry = (await getNavigation(locale)).find(
    (candidate) => candidate.slug === section,
  );
  const item = entry?.items?.find((candidate) => candidate.slug === slug);

  return entry && item ? { locale, entry, item } : null;
}

// Built on the first visit, then kept. Listing them here would clash with a
// real page at the same address.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await findPage(props);
  if (!page) return {};

  // Not for search engines until there is real content.
  return {
    title: `${page.item.label} | iThing`,
    robots: { index: false },
  };
}

export default async function PendingPage(props: Props) {
  const page = await findPage(props);
  if (!page) notFound();
  setRequestLocale(page.locale);
  const t = await getTranslations("pending");

  return (
    <section className="band">
      <div className="wrap">
        <PageIntro
          section={page.entry.label}
          title={page.item.label}
          lead={t("text")}
        />
        <TalkToExpert />
      </div>
    </section>
  );
}
