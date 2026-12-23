import {
  Code,
  Pencil,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { TalkToExpert } from "@/components/layout/TalkToExpert";
import { PageIntro } from "@/components/ui/page-intro";
import type { StepEntry } from "@/content/process";
import { getSteps } from "@/lib/content";

const ICONS: Record<StepEntry["id"], LucideIcon> = {
  discover: Search,
  design: Pencil,
  build: Code,
  support: ShieldCheck,
};

export async function Process() {
  const [t, steps] = await Promise.all([
    getTranslations("process"),
    getSteps(await getLocale()),
  ]);

  return (
    <section className="band pt-[clamp(36px,5vw,72px)]">
      <div className="wrap">
        <PageIntro title={t("title")} lead={t("lead")} />
        <div className="relative">
          {/* The dashed line that joins the dots. */}
          <div className="absolute inset-x-7 top-[27px] hidden border-t-2 border-dashed border-line min-[801px]:block" />
          <ol className="grid gap-x-5 gap-y-9 min-[461px]:grid-cols-2 min-[801px]:grid-cols-4">
            {steps.map((step) => {
              const Icon = ICONS[step.id];

              return (
                <li key={step.id} className="group relative">
                  <div className="mb-[18px] grid size-14 place-items-center rounded-full border border-line bg-bg text-red group-last:border-red group-last:bg-red group-last:text-white">
                    <Icon aria-hidden strokeWidth={1.6} className="size-[26px]" />
                  </div>
                  <h2 className="mb-1.5 text-xl/(--leading-heading)">
                    {step.title}
                  </h2>
                  <p className="text-muted">{step.summary}</p>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mt-[clamp(36px,5vw,64px)]">
          <TalkToExpert />
        </div>
      </div>
    </section>
  );
}
