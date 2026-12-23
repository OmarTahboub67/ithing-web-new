import { cn } from "@/lib/cn";
import type { getCases } from "@/lib/content";
import { LogoPattern } from "./LogoPattern";

export type CaseStudy = Awaited<ReturnType<typeof getCases>>[number];

/** Needs LogoPatternDefs once on the page. */
export function CaseCard({
  entry,
  headingLevel: Heading = "h3",
}: {
  entry: CaseStudy;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-[22px] border bg-card",
        entry.placeholder ? "border-dashed border-dash" : "border-line",
      )}
    >
      <div className="relative aspect-16/10 bg-pic">
        <LogoPattern />
        <span className="absolute start-4 bottom-3.5 rounded-full bg-surface px-3 py-1 text-[13px] font-semibold whitespace-nowrap">
          {entry.industryName}
        </span>
      </div>
      <div className="p-[22px]">
        <strong className="mb-1.5 block text-[30px] leading-[1.1] font-bold text-red">
          {entry.result}
        </strong>
        <Heading className="mb-1.5 text-[19px]">{entry.title}</Heading>
        <p className="text-[15px] text-muted">{entry.summary}</p>
      </div>
    </article>
  );
}
