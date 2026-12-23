import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Process } from "@/components/sections/Process";
import { routing } from "@/i18n/routing";
import { getPageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/how-we-work">;

export function generateMetadata({ params }: Props) {
  return getPageMetadata(params, "process");
}

export default async function ProcessPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <Process />;
}
