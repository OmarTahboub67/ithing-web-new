import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { getProjects } from "@/lib/content";
import { ProjectDeck } from "./ProjectDeck";

export async function Projects() {
  const [t, { projectDeck }, projects] = await Promise.all([
    getTranslations("projectDeck"),
    getMessages(),
    getProjects(await getLocale()),
  ]);

  return (
    <section className="band overflow-hidden pt-0">
      <div className="wrap">
        <h2 className="mb-4 text-title">{t("label")}</h2>
        <NextIntlClientProvider messages={{ projectDeck }}>
          <ProjectDeck projects={projects} />
        </NextIntlClientProvider>
      </div>
    </section>
  );
}
