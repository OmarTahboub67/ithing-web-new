import { cn } from "@/lib/cn";

/** Title and lead: side by side from 761px, or always stacked. */
export function SectionHeader({
  title,
  lead,
  stacked = false,
}: {
  title: string;
  lead: string;
  stacked?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid items-end gap-6",
        stacked
          ? "mb-7"
          : "mb-[clamp(32px,4vw,52px)] min-[761px]:grid-cols-2",
      )}
    >
      <h2 className="mb-3 text-title">{title}</h2>
      <p className="max-w-[60ch] text-lead text-muted">{lead}</p>
    </div>
  );
}
