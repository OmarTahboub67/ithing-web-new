import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/Contact";
import { routing } from "@/i18n/routing";
import { getPageMetadata } from "@/lib/metadata";

type Props = PageProps<"/[locale]/contact">;

export function generateMetadata({ params }: Props) {
  return getPageMetadata(params, "contact");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <Contact />;
}
