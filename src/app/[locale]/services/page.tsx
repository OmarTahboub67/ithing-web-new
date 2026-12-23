import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Services } from "@/components/sections/Services";
import { routing } from "@/i18n/routing";
import { getPageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/services">;

export function generateMetadata({ params }: Props) {
  return getPageMetadata(params, "services");
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <Services />;
}
