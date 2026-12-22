import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";
import { getCases } from "@/lib/content";
import { LogoPattern, LogoPatternDefs } from "./LogoPattern";

export async function SelectedWork() {
  const [t, cases] = await Promise.all([
    getTranslations("work"),
    getCases(await getLocale()),
  ]);

  return (
    <section id="work" className="band">
      <div className="wrap">
        <SectionHeader title={t("title")} lead={t("lead")} />
        <LogoPatternDefs />
        <div className="grid gap-5 nav:grid-cols-3">
          {cases.map((entry) => (
            <article
              key={entry.id}
              className={cn(
                "overflow-hidden rounded-[22px] border bg-card",
                entry.placeholder ? "border-dashed border-dash" : "border-line",
              )}
            >
              <div className="relative aspect-16/10 bg-pic">
                <LogoPattern />
                <span className="absolute start-4 bottom-3.5 rounded-full bg-surface px-3 py-1 text-[13px] font-semibold whitespace-nowrap">
                  {entry.industry}
                </span>
              </div>
              <div className="p-[22px]">
                <strong className="mb-1.5 block text-[30px] leading-[1.1] font-bold text-red">
                  {entry.result}
                </strong>
                <h3 className="mb-1.5 text-[19px]">{entry.title}</h3>
                <p className="text-[15px] text-muted">{entry.summary}</p>
              </div>
            </article>
          ))}
        </div>
        {cases.some((entry) => entry.placeholder) && (
          <p className="mt-4 text-sm/(--leading-body) text-muted">
            {t("placeholderNote")}
          </p>
        )}
      </div>
    </section>
  );
}
