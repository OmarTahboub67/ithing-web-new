import { getLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/cn";
import { getPartners } from "@/lib/content";

type Partner = Awaited<ReturnType<typeof getPartners>>[number];

export async function Partners() {
  const [t, partners] = await Promise.all([
    getTranslations("partners"),
    getPartners(await getLocale()),
  ]);

  return (
    <section id="partners" className="band overflow-hidden bg-card px-0">
      <div className="gutter">
        <div className="wrap">
          <SectionHeader title={t("title")} lead={t("lead")} />
        </div>
      </div>
      {/* Focusable, so keyboard users can pause it, or scroll it when static. */}
      <div
        role="group"
        aria-label={t("label")}
        tabIndex={0}
        className="group flex overflow-hidden mask-x-from-92% mask-x-to-100% focus-visible:-outline-offset-2 motion-reduce:overflow-x-auto motion-reduce:mask-none"
      >
        <Track partners={partners} />
        {/* The copy that makes the loop seamless. */}
        <Track partners={partners} copy />
      </div>
      {partners.some((partner) => partner.placeholder) && (
        <div className="gutter">
          <p className="wrap mt-4 text-sm/(--leading-body) text-muted">
            {t("placeholderNote")}
          </p>
        </div>
      )}
    </section>
  );
}

function Track({
  partners,
  copy = false,
}: {
  partners: Partner[];
  copy?: boolean;
}) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={cn(
        "flex flex-none animate-ribbon gap-5 py-2 pe-5 group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:px-[max(5vw,16px)] rtl:animate-ribbon-rtl",
        copy && "motion-reduce:hidden",
      )}
    >
      {partners.map((partner) => (
        <li
          key={partner.id}
          className="flex min-h-[132px] min-w-[380px] flex-none items-center gap-5 rounded-card border border-line bg-surface py-7 ps-7 pe-9"
        >
          <span
            aria-hidden="true"
            className="grid size-[72px] flex-none place-items-center rounded-[18px] bg-card text-xl/(--leading-body) font-semibold text-muted"
          >
            {partner.initials}
          </span>
          <span>
            <strong className="block text-[19px] leading-[1.3] font-semibold">
              {partner.name}
            </strong>
            <span className="text-[15px] text-muted">{partner.sector}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
