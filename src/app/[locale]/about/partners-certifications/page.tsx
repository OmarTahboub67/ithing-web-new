import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Partners } from "@/components/sections/Partners";
import { routing } from "@/i18n/routing";
import { getPageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/about/partners-certifications">;

export function generateMetadata({ params }: Props) {
  return getPageMetadata(params, "partners");
}

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <Partners />;
}
