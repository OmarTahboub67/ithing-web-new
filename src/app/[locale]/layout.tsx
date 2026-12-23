import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { InlineScript } from "@/components/ui/inline-script";
import { getDirection, routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    icons: "/brand/logo-mark.png",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [t, { nav, theme, expert, contactForm }] = await Promise.all([
    getTranslations("nav"),
    getMessages(),
  ]);

  return (
    // The theme script may add `dark` before React hydrates.
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="flex min-h-dvh flex-col">
        {/* Only the messages that client components use. */}
        <NextIntlClientProvider messages={{ nav, theme, expert, contactForm }}>
          <a
            href="#main"
            className="sr-only z-20 rounded-full bg-surface px-5 py-2 font-medium focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
          >
            {t("skip")}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
