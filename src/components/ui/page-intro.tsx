/** The title at the top of a page other than the homepage. */
export function PageIntro({
  section,
  title,
  lead,
}: {
  section?: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="mb-[clamp(28px,4vw,48px)]">
      {section && <p className="mb-2 font-medium text-muted">{section}</p>}
      <h1 className="mb-4 max-w-[20ch] text-[clamp(36px,4.8vw,60px)] tracking-[-.01em] rtl:tracking-normal">
        {title}
      </h1>
      <p className="max-w-[60ch] text-lead text-muted">{lead}</p>
    </div>
  );
}
